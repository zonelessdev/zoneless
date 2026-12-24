/**
 * @fileOverview Methods for Prices
 *
 *
 * @module Price
 */

import type { ClientSession } from 'mongoose';
import { Database, IsDuplicateKey } from './Database';
import { EventService } from './EventService';
import { GenerateId } from '../utils/IdGenerator';
import {
  Price as PriceType,
  PriceCustomUnitAmount,
  PriceTier,
  QueryOperators,
  RecurringInterval,
} from '@zoneless/shared-types';
import { MergeMetadata, ValidateUpdate } from './Util';
import { ExtractChangedFields } from './Event';
import { FeeSponsorModule } from './FeeSponsor';
import {
  GetSettlement,
  IsSimulatedSettlement,
  type Settlement,
} from './chains/Settlement';
import { ExternalWalletModule } from './ExternalWallet';
import type { ProductModule } from './Product';
import {
  CreatePriceSchema,
  CreatePriceInput,
  UpdatePriceSchema,
  UpdatePriceInput,
  ListPricesFiltersInput,
  WholeUnitAmount,
} from '@zoneless/shared-schemas';
import { ListHelper, ListOptions, ListResult } from '../utils/ListHelper';
import { Now } from '../utils/Timestamp';
import { GetAppConfig } from './AppConfig';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { RecurringIntervalToHours } from '../utils/RecurringInterval';
import { OwnedByPlatform } from './PlatformAccess';

function ResolveUnitAmount(
  unitAmount?: number,
  unitAmountDecimal?: string
): { unitAmount: number; unitAmountDecimal: string } {
  const amount =
    unitAmount ??
    (unitAmountDecimal === undefined
      ? null
      : WholeUnitAmount(unitAmountDecimal));
  if (amount === null) {
    throw AppError.From(
      ERRORS.INVALID_REQUEST,
      'unit_amount: Either `unit_amount` or a positive whole `unit_amount_decimal` is required'
    );
  }
  return {
    unitAmount: amount,
    unitAmountDecimal: unitAmountDecimal ?? amount.toString(),
  };
}

function NormalizeCustomUnitAmount(
  custom?: CreatePriceInput['custom_unit_amount']
): PriceCustomUnitAmount | null {
  if (!custom) return null;
  return {
    enabled: custom.enabled ?? true,
    maximum: custom.maximum ?? null,
    minimum: custom.minimum ?? null,
    preset: custom.preset ?? null,
  };
}

function NormalizeTiers(tiers?: CreatePriceInput['tiers']): PriceTier[] | null {
  if (!tiers) return null;
  return tiers.map((tier) => ({
    flat_amount: tier.flat_amount ?? null,
    ...(tier.flat_amount_decimal !== undefined && {
      flat_amount_decimal: tier.flat_amount_decimal,
    }),
    ...(tier.unit_amount !== undefined && { unit_amount: tier.unit_amount }),
    ...(tier.unit_amount_decimal !== undefined && {
      unit_amount_decimal: tier.unit_amount_decimal,
    }),
    up_to: tier.up_to,
  }));
}

function NormalizeCurrencyOptions(
  options?: CreatePriceInput['currency_options']
): PriceType['currency_options'] {
  if (!options) return null;
  return Object.fromEntries(
    Object.entries(options).map(([currency, option]) => [
      currency,
      {
        ...(option.custom_unit_amount !== undefined && {
          custom_unit_amount: NormalizeCustomUnitAmount(
            option.custom_unit_amount
          ),
        }),
        ...(option.tax_behavior !== undefined && {
          tax_behavior: option.tax_behavior,
        }),
        ...(option.tiers !== undefined && {
          tiers: NormalizeTiers(option.tiers),
        }),
        ...(option.unit_amount !== undefined && {
          unit_amount: option.unit_amount,
        }),
        ...(option.unit_amount_decimal !== undefined && {
          unit_amount_decimal: option.unit_amount_decimal,
        }),
      },
    ])
  );
}

export class PriceModule {
  private readonly db: Database;
  private readonly eventService: EventService | null;
  private readonly listHelper: ListHelper<PriceType>;
  private readonly productModule: ProductModule;

  constructor(
    db: Database,
    eventService: EventService | undefined,
    productModule: ProductModule
  ) {
    this.db = db;
    this.eventService = eventService || null;
    this.listHelper = new ListHelper<PriceType>(db, {
      collection: 'Prices',
      orderByField: 'created',
      orderDirection: 'desc',
      urlPath: '/v1/prices',
      accountField: 'platform_account',
    });
    this.productModule = productModule;
  }

  /**
   * Create a new price.
   *
   * @param platformAccountId - The platform account ID
   * @param input - The input data for the price
   * @returns The created price
   */
  async CreatePrice(
    platformAccountId: string,
    input: CreatePriceInput,
    skipProductCheck = false
  ): Promise<PriceType> {
    const validatedInput = ValidateUpdate(CreatePriceSchema, input);
    const Holders = () =>
      this.LookupKeyHolders(platformAccountId, validatedInput);
    const formerHolders = await Holders();

    const price = this.PriceObject(platformAccountId, {
      ...validatedInput,
      product: await this.ResolveProduct(
        platformAccountId,
        validatedInput,
        skipProductCheck
      ),
    });

    if (
      price.type === 'recurring' &&
      price.recurring &&
      price.unit_amount !== null &&
      (IsSimulatedSettlement() || process.env.NODE_ENV !== 'test')
    ) {
      const settlement = GetSettlement();
      const amount = price.unit_amount;
      const periodHours = this.PeriodToHours(
        price.recurring.interval,
        price.recurring.interval_count
      );
      const destinationAddress = await this.GetPlatformWalletPublicKey(
        price.platform_account
      );
      const pullerAddress = settlement.GetPlanOwnerPublicKey();
      await this.AssertPlanIsPaidFor(platformAccountId, settlement);
      price.subscription_plan_pda = await settlement.CreateSubscriptionPlan(
        price.id,
        periodHours,
        amount,
        destinationAddress,
        pullerAddress
      );
    }

    await this.WriteTakingLookupKey(formerHolders, Holders, (...session) =>
      this.db.Set('Prices', price.id, price, ...session)
    );

    if (this.eventService) {
      await this.eventService.Emit(
        'price.created',
        price.platform_account,
        price
      );
    }
    return price;
  }

  /** This instance pays the network to create the plan of a recurring price. */
  private async AssertPlanIsPaidFor(
    platformAccountId: string,
    settlement: Settlement
  ): Promise<void> {
    const reserved = await new FeeSponsorModule(this.db, settlement).Reserve(
      platformAccountId,
      await settlement.SubscriptionPlanCost(),
      settlement.GetPlanOwnerPublicKey()
    );
    if (!reserved) {
      throw AppError.From(
        ERRORS.RATE_LIMITED,
        'No recurring price can be created now. Each has a network cost, and either the limit for the day has been reached or the wallet that pays it is out of SOL.'
      );
    }
  }

  /**
   * The ID of the product a new price belongs to: the one it names, or one
   * created from its `product_data`.
   */
  private async ResolveProduct(
    platformAccountId: string,
    input: CreatePriceInput,
    skipProductCheck: boolean
  ): Promise<string> {
    if (input.product_data) {
      const product = await this.productModule.CreateProduct(
        platformAccountId,
        input.product_data
      );
      return product.id;
    }
    if (!input.product) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'product id or product_data is required'
      );
    }
    // A price created with its product names one that is not saved yet.
    if (skipProductCheck) return input.product;

    const product = await this.productModule.GetOwnedProduct(
      input.product,
      platformAccountId
    );
    return product.id;
  }

  /**
   * The other prices of the platform that have the lookup key a price asks
   * for. A key belongs to one price: the request is refused unless it asks
   * for the key to be transferred from the price that has it.
   */
  private async LookupKeyHolders(
    platformAccountId: string,
    input: Pick<UpdatePriceInput, 'lookup_key' | 'transfer_lookup_key'>,
    priceId?: string
  ): Promise<PriceType[]> {
    if (!input.lookup_key) return [];

    const prices = await this.db.Query<PriceType>({
      collection: 'Prices',
      method: 'READ',
      parameters: [
        {
          key: 'lookup_key',
          operator: QueryOperators['=='],
          value: input.lookup_key,
        },
        {
          key: 'platform_account',
          operator: QueryOperators['=='],
          value: platformAccountId,
        },
      ],
    });
    const holders = prices.filter((price) => price.id !== priceId);
    if (holders.length > 0 && !input.transfer_lookup_key) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        `lookup_key: The price ${holders[0].id} already has this lookup key. Give a key no price has, or set transfer_lookup_key to move it to this price.`
      );
    }
    return holders;
  }

  /**
   * Writes a price, takes its lookup key from the prices that had it, and
   * announces the change to them.
   */
  private async WriteTakingLookupKey(
    formerHolders: PriceType[],
    Holders: () => Promise<PriceType[]>,
    Write: (...session: [ClientSession?]) => Promise<unknown>
  ): Promise<void> {
    const taken = await this.TakeLookupKey(formerHolders, Holders, Write);

    if (this.eventService) {
      for (const holder of taken) {
        await this.eventService.Emit(
          'price.updated',
          holder.platform_account,
          { ...holder, lookup_key: null },
          { previousAttributes: { lookup_key: holder.lookup_key } }
        );
      }
    }
  }

  /**
   * Writes a price and, in one transaction, takes its lookup key from
   * `formerHolders`. If another request gave the key to a price since they
   * were read, the index on the key refuses the write, and they are read
   * again: the request is refused as the check refuses it, or takes the key
   * from that price too. Returns the prices the key was taken from.
   */
  private async TakeLookupKey(
    formerHolders: PriceType[],
    Holders: () => Promise<PriceType[]>,
    Write: (...session: [ClientSession?]) => Promise<unknown>,
    tries = 3
  ): Promise<PriceType[]> {
    try {
      if (formerHolders.length === 0) {
        await Write();
      } else {
        await this.db.RunTransaction(async (session) => {
          for (const holder of formerHolders) {
            await this.db.Update<PriceType>(
              'Prices',
              holder.id,
              { lookup_key: null },
              session
            );
          }
          await Write(session);
        });
      }
      return formerHolders;
    } catch (error) {
      if (!IsDuplicateKey(error) || tries === 1) {
        throw error;
      }
      return this.TakeLookupKey(await Holders(), Holders, Write, tries - 1);
    }
  }

  /**
   * Gets the platform's wallet public key from ExternalWallet.
   * Used for building batch payout transactions.
   *
   * @param platformAccountId - The platform account ID
   * @returns The platform's wallet public key
   */
  private async GetPlatformWalletPublicKey(
    platformAccountId: string
  ): Promise<string> {
    const externalWalletModule = new ExternalWalletModule(this.db);
    const wallets = await externalWalletModule.GetExternalWalletsByAccount(
      platformAccountId
    );
    const platformWallet =
      wallets.find((w) => w.default_for_currency) || wallets[0];
    if (!platformWallet) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Platform wallet not found. Please set up your wallet first.'
      );
    }
    return platformWallet.wallet_address;
  }

  PeriodToHours(period: RecurringInterval, intervalCount = 1): number {
    return RecurringIntervalToHours(period, intervalCount);
  }

  /**
   * Get a price by its ID.
   *
   * @param id - The price ID
   * @returns The Price if found, null otherwise
   */
  async GetPrice(id: string): Promise<PriceType | null> {
    return this.db.Get<PriceType>('Prices', id);
  }

  /**
   * A price that is the platform's. One that is missing, or another's, is
   * refused as not found.
   */
  async GetOwnedPrice(
    id: string,
    platformAccountId: string
  ): Promise<PriceType> {
    return OwnedByPlatform(
      await this.GetPrice(id),
      platformAccountId,
      ERRORS.PRICE_NOT_FOUND,
      id
    );
  }

  /**
   * Batch-load prices by id, scoped to a single platform account.
   * Used by the expansion engine to avoid N+1 lookups.
   */
  async BatchGet(
    ids: string[],
    platformAccount: string
  ): Promise<Map<string, PriceType>> {
    if (ids.length === 0) return new Map();
    const prices = await this.db.Query<PriceType>({
      collection: 'Prices',
      method: 'READ',
      parameters: [
        { key: 'id', operator: QueryOperators['in'], value: ids },
        {
          key: 'platform_account',
          operator: QueryOperators['=='],
          value: platformAccount,
        },
      ],
    });
    return new Map(prices.map((price) => [price.id, price]));
  }

  /**
   * Update a price.
   * Emits an 'price.updated' event if EventService is configured.
   *
   * @param id - The Price ID
   * @param input - The fields to update
   * @returns The updated Price
   */
  async UpdatePrice(id: string, input: UpdatePriceInput): Promise<PriceType> {
    const validatedUpdate = ValidateUpdate(UpdatePriceSchema, input);

    // The previous state, for the event and to merge metadata into
    const previousPrice = await this.GetPrice(id);
    const { currency_options, metadata, transfer_lookup_key, ...rest } =
      validatedUpdate;
    const Holders = async () =>
      previousPrice
        ? this.LookupKeyHolders(
            previousPrice.platform_account,
            { lookup_key: rest.lookup_key, transfer_lookup_key },
            id
          )
        : [];
    const formerHolders = await Holders();
    const updatePayload = {
      ...rest,
      ...(currency_options !== undefined && {
        currency_options: NormalizeCurrencyOptions(currency_options),
      }),
      ...(metadata !== undefined && {
        metadata: MergeMetadata(previousPrice?.metadata, metadata),
      }),
    };

    await this.WriteTakingLookupKey(formerHolders, Holders, (...session) =>
      this.db.Update<PriceType>('Prices', id, updatePayload, ...session)
    );

    const price = await this.GetPrice(id);
    if (!price) {
      throw AppError.From(ERRORS.PRICE_NOT_FOUND);
    }

    // Emit price.updated event
    if (this.eventService && previousPrice) {
      const previousAttributes = ExtractChangedFields(
        previousPrice as unknown as Record<string, unknown>,
        updatePayload as Record<string, unknown>
      );

      await this.eventService.Emit(
        'price.updated',
        price.platform_account,
        price,
        {
          previousAttributes,
        }
      );
    }

    return price;
  }

  /**
   * List prices
   */
  async ListPrices(
    options: ListOptions & ListPricesFiltersInput
  ): Promise<ListResult<PriceType>> {
    const {
      active,
      currency,
      product,
      type,
      lookup_keys,
      recurring,
      ...listOptions
    } = options;

    // Build filters
    const filters: Record<string, unknown> = {};
    if (active !== undefined) filters.active = active;
    if (currency !== undefined) filters.currency = currency;
    if (product !== undefined) filters.product = product;
    if (type !== undefined) filters.type = type;
    if (lookup_keys?.length) {
      filters.lookup_key = {
        operator: QueryOperators['in'],
        value: lookup_keys,
      };
    }
    if (recurring !== undefined) {
      if (recurring.interval) {
        filters['recurring.interval'] = recurring.interval;
      }
      if (recurring.meter) {
        filters['recurring.meter'] = recurring.meter;
      }
      if (recurring.usage_type) {
        filters['recurring.usage_type'] = recurring.usage_type;
      }
    }

    return this.listHelper.List({
      ...listOptions,
      filters: { ...listOptions.filters, ...filters },
    });
  }

  PriceObject(
    platformAccountId: string,
    input: CreatePriceInput & { product: string }
  ): PriceType {
    const { unitAmount, unitAmountDecimal } = ResolveUnitAmount(
      input.unit_amount,
      input.unit_amount_decimal
    );
    const price: PriceType = {
      id: GenerateId('price_z'),
      active: true,
      currency: 'usdc',
      metadata: input.metadata ?? {},
      nickname: input.nickname ?? null,
      product: input.product,
      tax_behavior: input.tax_behavior ?? 'unspecified',
      unit_amount: unitAmount,
      object: 'price',
      billing_scheme: input.billing_scheme ?? 'per_unit',
      currency_options: NormalizeCurrencyOptions(input.currency_options),
      created: Now(),
      custom_unit_amount: NormalizeCustomUnitAmount(input.custom_unit_amount),
      livemode: GetAppConfig().livemode,
      lookup_key: input.lookup_key ?? null,
      tiers: NormalizeTiers(input.tiers),
      tiers_mode: input.tiers_mode ?? null,
      transform_quantity: input.transform_quantity ?? null,
      unit_amount_decimal: unitAmountDecimal,
      platform_account: platformAccountId,
      subscription_plan_pda: null,
      recurring: null,
      type: 'one_time',
    };

    if (input.recurring) {
      price.recurring = {
        interval: input.recurring.interval,
        interval_count: input.recurring.interval_count ?? 1,
        trial_period_days: input.recurring.trial_period_days ?? null,
        usage_type: input.recurring.usage_type ?? 'licensed',
        meter: input.recurring.meter ?? null,
      };
      price.type = 'recurring';
    } else {
      price.recurring = null;
      price.type = 'one_time';
    }
    return price;
  }
}
