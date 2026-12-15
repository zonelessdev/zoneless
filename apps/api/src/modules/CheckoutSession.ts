/**
 * @fileOverview Methods for Checkout Sessions
 *
 *
 * @module CheckoutSession
 */

import { Database } from './Database';
import { Present } from '../utils/Present';
import { EventService } from './EventService';
import { GenerateId, GenerateUrlSlug } from '../utils/IdGenerator';
import {
  CheckoutSession as CheckoutSessionType,
  CheckoutSessionCustomField,
  CheckoutSessionLineItem,
  Price as PriceType,
} from '@zoneless/shared-types';
import { ExpandableId, MergeMetadata, ValidateUpdate } from './Util';
import type { PriceModule } from './Price';
import type { ProductModule } from './Product';
import type { CustomerModule } from './Customer';
import type { PaymentIntentModule } from './PaymentIntent';
import {
  CheckoutDiscountModule,
  DiscountedTerms,
  TakesDiscount,
} from './CheckoutDiscount';
import {
  CreateCheckoutSessionSchema,
  CreateCheckoutSessionFromPaymentLinkSchema,
  CreateCheckoutSessionInput,
  UpdateCheckoutSessionSchema,
  UpdateCheckoutSessionInput,
  ListCheckoutSessionsFiltersInput,
  CreatePriceInput,
  CreatePaymentIntentInput,
} from '@zoneless/shared-schemas';
import { ListHelper, ListOptions, ListResult } from '../utils/ListHelper';
import { Now } from '../utils/Timestamp';
import { NormalizeStoredAfterCompletion } from '../utils/AfterCompletion';
import { AssertRecurringQuantity } from '../utils/RecurringQuantity';
import { GetAppConfig } from './AppConfig';
import { AppError } from '../utils/AppError';
import { PriceAmount } from '../utils/PriceAmount';
import { ERRORS } from '../utils/Errors';
import { OwnedByPlatform } from './PlatformAccess';

const DEFAULT_EXPIRY_SECONDS = 24 * 60 * 60; // Sessions expire after 24 hours by default

type LineItemInput = NonNullable<
  CreateCheckoutSessionInput['line_items']
>[number];
type UpdateLineItemInput = NonNullable<
  UpdateCheckoutSessionInput['line_items']
>[number];
type PriceDataInput = NonNullable<LineItemInput['price_data']>;
type ShippingOptionInput = NonNullable<
  CreateCheckoutSessionInput['shipping_options']
>[number];
type PaymentIntentDataInput = NonNullable<
  CreateCheckoutSessionInput['payment_intent_data']
>;

type CollectedAddressInput = {
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
};

/** Normalize a submitted address; returns null when no meaningful fields were sent. */
function NormalizeCollectedAddress(
  address?: CollectedAddressInput
): NonNullable<CheckoutSessionType['customer_details']>['address'] | null {
  if (!address) return null;
  const city = address.city?.trim() || null;
  const country = address.country?.trim()?.toUpperCase() || null;
  const line1 = address.line1?.trim() || null;
  const line2 = address.line2?.trim() || null;
  const postalCode = address.postal_code?.trim() || null;
  const state = address.state?.trim() || null;
  if (!city && !country && !line1 && !line2 && !postalCode && !state) {
    return null;
  }
  return {
    city,
    country,
    line1,
    line2,
    postal_code: postalCode,
    state,
  };
}

export class CheckoutSessionModule {
  private readonly db: Database;
  private readonly eventService: EventService | null;
  private readonly listHelper: ListHelper<CheckoutSessionType>;
  private readonly priceModule: PriceModule;
  private readonly productModule: ProductModule;
  private readonly customerModule: CustomerModule;
  private readonly paymentIntentModule: PaymentIntentModule;
  private readonly discountModule: CheckoutDiscountModule;

  constructor(
    db: Database,
    eventService: EventService | undefined,
    priceModule: PriceModule,
    productModule: ProductModule,
    customerModule: CustomerModule,
    paymentIntentModule: PaymentIntentModule,
    discountModule: CheckoutDiscountModule
  ) {
    this.db = db;
    this.eventService = eventService || null;
    this.listHelper = new ListHelper<CheckoutSessionType>(db, {
      collection: 'CheckoutSessions',
      orderByField: 'created',
      orderDirection: 'desc',
      urlPath: '/v1/checkout/sessions',
      accountField: 'platform_account',
    });
    this.priceModule = priceModule;
    this.productModule = productModule;
    this.customerModule = customerModule;
    this.paymentIntentModule = paymentIntentModule;
    this.discountModule = discountModule;
  }

  /**
   * Create a new checkout session.
   *
   * For `payment` mode, creates a linked PaymentIntent (emitting
   * `payment_intent.created`) and stores its id on the session, unless there
   * is nothing to pay. No
   * `checkout.session.*` event is emitted on creation —
   * `checkout.session.completed` / async payment events come from the
   * payment flow; `checkout.session.expired` from ExpireCheckoutSession.
   *
   * @param platformAccountId - The platform account ID
   * @param input - The input data for the checkout session
   * @returns The created checkout session
   */
  async CreateCheckoutSession(
    platformAccountId: string,
    input: CreateCheckoutSessionInput,
    options?: { payment_link?: string }
  ): Promise<CheckoutSessionType> {
    const validatedInput = ValidateUpdate(
      options?.payment_link
        ? CreateCheckoutSessionFromPaymentLinkSchema
        : CreateCheckoutSessionSchema,
      input
    );

    let customerEmail = validatedInput.customer_email;
    if (validatedInput.customer) {
      const customer = await this.customerModule.GetOwnedCustomer(
        validatedInput.customer,
        platformAccountId
      );
      customerEmail = customerEmail ?? customer.email ?? undefined;
    }

    const lineItems = await Promise.all(
      (validatedInput.line_items ?? []).map((item) =>
        this.BuildLineItem(platformAccountId, item)
      )
    );
    AssertRecurringQuantity(lineItems);

    const session = this.CheckoutSessionObject(
      platformAccountId,
      {
        ...(validatedInput as CreateCheckoutSessionInput),
        ...(customerEmail ? { customer_email: customerEmail } : {}),
      },
      lineItems,
      options?.payment_link ?? null
    );

    if (session.mode === 'payment') {
      await this.GiveDiscount(session, validatedInput);
    }

    if (session.mode === 'payment' && session.amount_total !== 0) {
      const paymentIntent = await this.paymentIntentModule.CreatePaymentIntent(
        platformAccountId,
        this.BuildPaymentIntentCreateInput(session, validatedInput)
      );
      session.payment_intent = paymentIntent.id;
    }

    await this.db.Set('CheckoutSessions', session.id, session);

    return session;
  }

  /** Gives a session that is being created the discount it was asked for. */
  private async GiveDiscount(
    session: CheckoutSessionType,
    input: CreateCheckoutSessionInput
  ): Promise<void> {
    const given = await this.discountModule.FromRequest(input.discounts, {
      platformAccountId: session.platform_account,
      customer: ExpandableId(session.customer),
      currency: session.currency,
      lineItems: session.line_items?.data ?? [],
    });
    if (given && input.allow_promotion_codes !== undefined) {
      throw AppError.OfParameter(
        'allow_promotion_codes',
        ERRORS.INVALID_REQUEST,
        'Give either discounts or allow_promotion_codes, and not both.'
      );
    }
    if (given) {
      Object.assign(session, DiscountedTerms(session, given));
    }

    const transferred = input.payment_intent_data?.transfer_data?.amount ?? 0;
    if (transferred > (session.amount_total ?? 0)) {
      throw AppError.OfParameter(
        'payment_intent_data[transfer_data][amount]',
        ERRORS.INVALID_REQUEST,
        'The amount to transfer cannot be more than the total of the Checkout Session.'
      );
    }
  }

  CheckoutSessionObject(
    platformAccountId: string,
    input: CreateCheckoutSessionInput,
    lineItems: CheckoutSessionLineItem[],
    paymentLink: string | null = null
  ): CheckoutSessionType {
    const id = GenerateId('cs_z', 24);
    const livemode = GetAppConfig().livemode;
    const urlSlug = GenerateUrlSlug(livemode);
    const uiMode = input.ui_mode ?? 'hosted_page';
    const isEmbedded = uiMode === 'embedded_page' || uiMode === 'elements';
    const totals = this.ComputeTotals(lineItems);
    const isSetupMode = input.mode === 'setup';

    const session: CheckoutSessionType = {
      id,
      object: 'checkout.session',
      adaptive_pricing: input.adaptive_pricing
        ? { enabled: input.adaptive_pricing.enabled ?? false }
        : null,
      after_completion: input.after_completion
        ? NormalizeStoredAfterCompletion(input.after_completion)
        : null,
      after_expiration: input.after_expiration
        ? {
            recovery: input.after_expiration.recovery
              ? {
                  allow_promotion_codes:
                    input.after_expiration.recovery.allow_promotion_codes ??
                    false,
                  enabled: input.after_expiration.recovery.enabled,
                  expires_at: null,
                  url: null,
                }
              : null,
          }
        : null,
      allow_promotion_codes: input.allow_promotion_codes ?? null,
      amount_subtotal: isSetupMode ? null : totals.amount_subtotal,
      amount_total: isSetupMode ? null : totals.amount_total,
      automatic_tax: {
        enabled: input.automatic_tax?.enabled ?? false,
        liability: input.automatic_tax?.liability
          ? {
              account: input.automatic_tax.liability.account ?? null,
              type: input.automatic_tax.liability.type,
            }
          : null,
        provider: input.automatic_tax?.enabled ? 'zoneless' : null,
        status: null,
      },
      billing_address_collection: input.billing_address_collection ?? null,
      branding_settings: input.branding_settings
        ? {
            background_color: input.branding_settings.background_color ?? '',
            border_style: input.branding_settings.border_style ?? 'rounded',
            button_color: input.branding_settings.button_color ?? '',
            display_name: input.branding_settings.display_name ?? '',
            font_family: input.branding_settings.font_family ?? '',
            icon: this.ToBrandingImage(input.branding_settings.icon),
            logo: this.ToBrandingImage(input.branding_settings.logo),
          }
        : null,
      cancel_url: input.cancel_url ?? null,
      client_reference_id: input.client_reference_id ?? null,
      client_secret: isEmbedded ? GenerateId(`${id}_secret`, 26) : null,
      collected_information: null,
      consent: null,
      consent_collection: input.consent_collection
        ? {
            payment_method_reuse_agreement:
              input.consent_collection.payment_method_reuse_agreement ?? null,
            promotions: input.consent_collection.promotions ?? null,
            terms_of_service: input.consent_collection.terms_of_service ?? null,
          }
        : null,
      created: Now(),
      currency: input.currency ?? lineItems[0]?.currency ?? null,
      currency_conversion: null,
      custom_fields: this.ToCustomFields(input.custom_fields),
      custom_text: {
        after_submit: input.custom_text?.after_submit ?? null,
        shipping_address: input.custom_text?.shipping_address ?? null,
        submit: input.custom_text?.submit ?? null,
        terms_of_service_acceptance:
          input.custom_text?.terms_of_service_acceptance ?? null,
      },
      customer: input.customer ?? null,
      customer_account: input.customer_account ?? null,
      customer_creation: isSetupMode
        ? null
        : input.customer_creation ?? 'if_required',
      customer_details: input.customer_email
        ? {
            address: null,
            business_name: null,
            email: input.customer_email,
            individual_name: null,
            name: null,
            phone: null,
            tax_exempt: 'none',
            tax_ids: null,
          }
        : null,
      customer_email: input.customer_email ?? null,
      discounts:
        input.discounts?.map((discount) => ({
          coupon: discount.coupon ?? null,
          promotion_code: discount.promotion_code ?? null,
        })) ?? null,
      excluded_payment_method_types:
        input.excluded_payment_method_types ?? null,
      expires_at: input.expires_at ?? Now() + DEFAULT_EXPIRY_SECONDS,
      integration_identifier: input.integration_identifier ?? null,
      invoice: null,
      invoice_creation: input.invoice_creation
        ? {
            enabled: input.invoice_creation.enabled,
            invoice_data: {
              account_tax_ids:
                input.invoice_creation.invoice_data?.account_tax_ids ?? null,
              custom_fields:
                input.invoice_creation.invoice_data?.custom_fields ?? null,
              description:
                input.invoice_creation.invoice_data?.description ?? null,
              footer: input.invoice_creation.invoice_data?.footer ?? null,
              issuer: input.invoice_creation.invoice_data?.issuer
                ? {
                    account:
                      input.invoice_creation.invoice_data.issuer.account ??
                      null,
                    type: input.invoice_creation.invoice_data.issuer.type,
                  }
                : null,
              metadata: input.invoice_creation.invoice_data?.metadata ?? null,
              rendering_options: input.invoice_creation.invoice_data
                ?.rendering_options
                ? {
                    amount_tax_display:
                      input.invoice_creation.invoice_data.rendering_options
                        .amount_tax_display ?? null,
                    template:
                      input.invoice_creation.invoice_data.rendering_options
                        .template ?? null,
                  }
                : null,
            },
          }
        : null,
      line_items: {
        object: 'list',
        data: lineItems,
        has_more: false,
        url: `/v1/checkout/sessions/${id}/line_items`,
      },
      livemode,
      locale: input.locale ?? null,
      managed_payments: input.managed_payments
        ? { enabled: input.managed_payments.enabled ?? false }
        : null,
      metadata: input.metadata ?? {},
      mode: input.mode,
      name_collection: input.name_collection
        ? {
            business: input.name_collection.business
              ? {
                  enabled: input.name_collection.business.enabled,
                  optional: input.name_collection.business.optional ?? false,
                }
              : null,
            individual: input.name_collection.individual
              ? {
                  enabled: input.name_collection.individual.enabled,
                  optional: input.name_collection.individual.optional ?? false,
                }
              : null,
          }
        : null,
      optional_items: input.optional_items ?? null,
      origin_context: input.origin_context ?? null,
      payment_intent: null,
      payment_link: paymentLink,
      payment_method_collection: input.payment_method_collection ?? 'always',
      payment_method_configuration_details: null,
      payment_method_options: input.payment_method_options ?? {},
      payment_method_types: input.payment_method_types ?? ['crypto'],
      payment_status: isSetupMode ? 'no_payment_required' : 'unpaid',
      permissions: input.permissions
        ? {
            update_shipping_details:
              input.permissions.update_shipping_details ?? null,
          }
        : null,
      phone_number_collection: {
        enabled: input.phone_number_collection?.enabled ?? false,
      },
      presentment_details: null,
      recovered_from: null,
      redirect_on_completion: isEmbedded
        ? input.redirect_on_completion ?? 'always'
        : null,
      return_url: input.return_url ?? null,
      saved_payment_method_options: input.saved_payment_method_options
        ? {
            allow_redisplay_filters:
              input.saved_payment_method_options.allow_redisplay_filters ??
              null,
            payment_method_remove:
              input.saved_payment_method_options.payment_method_remove ?? null,
            payment_method_save:
              input.saved_payment_method_options.payment_method_save ?? null,
          }
        : null,
      setup_intent: null,
      shipping_address_collection: input.shipping_address_collection ?? null,
      shipping_cost: null,
      shipping_options: this.ToShippingOptions(input.shipping_options),
      status: 'open',
      submit_type: input.submit_type ?? null,
      subscription: null,
      success_url: input.success_url ?? null,
      tax_id_collection: input.tax_id_collection
        ? {
            enabled: input.tax_id_collection.enabled,
            required: input.tax_id_collection.required ?? 'never',
          }
        : null,
      total_details: isSetupMode
        ? null
        : {
            amount_discount: 0,
            amount_shipping: 0,
            amount_tax: 0,
            breakdown: null,
          },
      ui_mode: uiMode,
      url:
        uiMode === 'hosted_page'
          ? `${GetAppConfig().checkoutUrl}/c/${urlSlug}`
          : null,
      url_slug: urlSlug,
      wallet_options: input.wallet_options
        ? {
            link: input.wallet_options.link
              ? { display: input.wallet_options.link.display ?? 'auto' }
              : null,
          }
        : null,
      platform_account: platformAccountId,
    };
    return session;
  }

  /**
   * Get a checkout session by its ID.
   *
   * @param id - The checkout session ID
   * @returns The CheckoutSession if found, null otherwise
   */
  async GetCheckoutSession(id: string): Promise<CheckoutSessionType | null> {
    return this.db.Get<CheckoutSessionType>('CheckoutSessions', id);
  }

  /**
   * A Checkout Session that is the platform's. One that is missing, or another's, is
   * refused as not found.
   */
  async GetOwnedCheckoutSession(
    id: string,
    platformAccountId: string
  ): Promise<CheckoutSessionType> {
    return OwnedByPlatform(
      await this.GetCheckoutSession(id),
      platformAccountId,
      ERRORS.CHECKOUT_SESSION_NOT_FOUND,
      id
    );
  }

  /**
   * Look up a checkout session by its opaque public URL slug.
   */
  async GetCheckoutSessionByUrlSlug(
    urlSlug: string
  ): Promise<CheckoutSessionType | null> {
    const sessions = await this.db.FindCustom<CheckoutSessionType>(
      'CheckoutSessions',
      'url_slug',
      '==',
      urlSlug
    );
    return sessions?.[0] ?? null;
  }

  /**
   * Update a checkout session. Only sessions with an `open` status can be
   * updated. Line items are replaced as a whole: retain by `id`, update by
   * `id` + fields, add with `price`/`price_data`, and remove by omission.
   *
   * @param id - The checkout session ID
   * @param input - The fields to update
   * @returns The updated CheckoutSession
   */
  async UpdateCheckoutSession(
    id: string,
    input: UpdateCheckoutSessionInput
  ): Promise<CheckoutSessionType> {
    const validatedUpdate = ValidateUpdate(UpdateCheckoutSessionSchema, input);

    const previousSession = await this.GetCheckoutSession(id);
    if (!previousSession) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    if (previousSession.status !== 'open') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Only Checkout Sessions with an `open` status can be updated'
      );
    }

    const updatePayload: Partial<CheckoutSessionType> = {};

    if (validatedUpdate.metadata !== undefined) {
      updatePayload.metadata = MergeMetadata(
        previousSession.metadata,
        validatedUpdate.metadata
      );
    }

    if (validatedUpdate.shipping_options !== undefined) {
      updatePayload.shipping_options = this.ToShippingOptions(
        validatedUpdate.shipping_options ?? []
      );
    }

    if (validatedUpdate.collected_information !== undefined) {
      updatePayload.collected_information = {
        business_name:
          previousSession.collected_information?.business_name ?? null,
        individual_name:
          previousSession.collected_information?.individual_name ?? null,
        shipping_details: validatedUpdate.collected_information.shipping_details
          ? {
              address: {
                city:
                  validatedUpdate.collected_information.shipping_details.address
                    .city ?? null,
                country:
                  validatedUpdate.collected_information.shipping_details.address
                    .country,
                line1:
                  validatedUpdate.collected_information.shipping_details.address
                    .line1,
                line2:
                  validatedUpdate.collected_information.shipping_details.address
                    .line2 ?? null,
                postal_code:
                  validatedUpdate.collected_information.shipping_details.address
                    .postal_code ?? null,
                state:
                  validatedUpdate.collected_information.shipping_details.address
                    .state ?? null,
              },
              name: validatedUpdate.collected_information.shipping_details.name,
            }
          : previousSession.collected_information?.shipping_details ?? null,
      };
    }

    if (validatedUpdate.line_items !== undefined) {
      const lineItems = await this.BuildUpdatedLineItems(
        previousSession,
        validatedUpdate.line_items
      );
      AssertRecurringQuantity(lineItems);
      const totals = this.ComputeTotals(lineItems);
      Object.assign(
        updatePayload,
        TakesDiscount(previousSession)
          ? await this.discountModule.AfterChange(previousSession, lineItems)
          : {
              line_items: {
                ...previousSession.line_items,
                object: 'list',
                data: lineItems,
                has_more: false,
                url: `/v1/checkout/sessions/${id}/line_items`,
              },
              ...totals,
            }
      );
      await this.SyncPaymentIntent(
        previousSession,
        Present(updatePayload.amount_total, 'The total of the session')
      );
    }

    await this.db.Update<CheckoutSessionType>(
      'CheckoutSessions',
      id,
      updatePayload
    );

    if (updatePayload.line_items && TakesDiscount(previousSession)) {
      await this.discountModule.Withdraw(id);
    }

    const session = await this.GetCheckoutSession(id);
    if (!session) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    return session;
  }

  /**
   * Keeps the linked PaymentIntent at the total of its session, as Stripe
   * does. It has no amount of zero: while there is nothing to pay it stays
   * as it was, and completing the session cancels it.
   */
  async SyncPaymentIntent(
    previousSession: CheckoutSessionType,
    amount: number
  ): Promise<void> {
    if (
      previousSession.mode !== 'payment' ||
      amount === 0 ||
      amount === previousSession.amount_total
    ) {
      return;
    }
    const paymentIntentId = ExpandableId(previousSession.payment_intent);
    if (paymentIntentId) {
      await this.paymentIntentModule.UpdatePaymentIntent(paymentIntentId, {
        amount,
      });
    } else if (previousSession.amount_total === 0) {
      // What its PaymentIntent was to be made with is not kept.
      throw AppError.OfParameter(
        'line_items',
        ERRORS.INVALID_REQUEST,
        'A Checkout Session that was created with nothing to pay cannot be given a price. Create another.'
      );
    }
  }

  /**
   * Expire a checkout session. Only sessions with an `open` status can be
   * expired. Cancels any linked PaymentIntent (emitting
   * `payment_intent.canceled`) and emits `checkout.session.expired` if
   * EventService is configured.
   *
   * @param id - The checkout session ID
   * @returns The expired CheckoutSession
   */
  async ExpireCheckoutSession(id: string): Promise<CheckoutSessionType> {
    const previousSession = await this.GetCheckoutSession(id);
    if (!previousSession) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    if (previousSession.status !== 'open') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Only Checkout Sessions with an `open` status can be expired'
      );
    }

    const paymentIntentId = ExpandableId(previousSession.payment_intent);
    if (paymentIntentId) {
      await this.paymentIntentModule.CancelPaymentIntent(paymentIntentId, {
        cancellation_reason: 'abandoned',
      });
    }

    // The session url is only present while the session is active.
    await this.db.Update<CheckoutSessionType>('CheckoutSessions', id, {
      status: 'expired',
      url: null,
    });

    const session = await this.GetCheckoutSession(id);
    if (!session) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    if (this.eventService) {
      await this.eventService.Emit(
        'checkout.session.expired',
        session.platform_account,
        session
      );
    }

    return session;
  }

  /**
   * Complete a checkout session after a verified payment. Only sessions with
   * an `open` status can be completed. Records the on-chain payment details
   * and emits a 'checkout.session.completed' event if EventService is
   * configured.
   *
   * @param id - The checkout session ID
   * @param paymentDetails - The verified on-chain payment details, or null
   * when there was nothing to pay
   * @returns The completed CheckoutSession
   */
  async CompleteCheckoutSession(
    id: string,
    paymentDetails: {
      transaction_signature: string;
      payer_wallet: string | null;
    } | null,
    options?: {
      subscription?: string | null;
      invoice?: string | null;
    }
  ): Promise<CheckoutSessionType> {
    const previousSession = await this.GetCheckoutSession(id);
    if (!previousSession) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    if (previousSession.status !== 'open') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Only Checkout Sessions with an `open` status can be completed'
      );
    }

    // The session url is only present while the session is active. Only an
    // open session is completed, in one step, so that of two requests that
    // both read it as open one completes it.
    const completed = await this.db.FindOneAndUpdateByFilter(
      'CheckoutSessions',
      { id, status: 'open' },
      {
        $set: {
          status: 'complete',
          payment_status: paymentDetails ? 'paid' : 'no_payment_required',
          url: null,
          payment_details: paymentDetails,
          // Nothing was paid with it, and it has been cancelled.
          ...(!paymentDetails && { payment_intent: null }),
          ...(options?.subscription !== undefined
            ? { subscription: options.subscription }
            : {}),
          ...(options?.invoice !== undefined
            ? { invoice: options.invoice }
            : {}),
        },
      }
    );
    if (!completed) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Only Checkout Sessions with an `open` status can be completed'
      );
    }

    const session = await this.GetCheckoutSession(id);
    if (!session) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    if (this.eventService) {
      await this.eventService.Emit(
        'checkout.session.completed',
        session.platform_account,
        session
      );
    }

    return session;
  }

  /**
   * Record customer details collected on the hosted checkout page before
   * payment. Persists email, name, phone, address, tax IDs, custom field
   * values, and terms consent onto the open session.
   *
   * @param id - The checkout session ID
   * @param details - Customer details submitted from the payment page
   */
  async SetCollectedCustomerDetails(
    id: string,
    details: {
      email?: string;
      name?: string;
      business_name?: string;
      phone?: string;
      address?: {
        line1?: string;
        line2?: string;
        city?: string;
        state?: string;
        postal_code?: string;
        country?: string;
      };
      shipping_address?: {
        name?: string;
        line1?: string;
        line2?: string;
        city?: string;
        state?: string;
        postal_code?: string;
        country?: string;
      };
      tax_id?: string;
      custom_fields?: { key: string; value: string }[];
      terms_of_service_accepted?: boolean;
    }
  ): Promise<void> {
    const session = await this.GetCheckoutSession(id);
    if (!session || session.status !== 'open') return;

    const email = details.email?.trim() || undefined;
    const individualName = details.name?.trim() || undefined;
    const businessName = details.business_name?.trim() || undefined;
    const phone = details.phone?.trim() || undefined;
    const taxId = details.tax_id?.trim() || undefined;
    const billingAddress =
      NormalizeCollectedAddress(details.address) ??
      session.customer_details?.address ??
      null;
    const shippingAddress = NormalizeCollectedAddress(details.shipping_address);
    const shippingName =
      details.shipping_address?.name?.trim() ||
      individualName ||
      businessName ||
      '';

    const taxIds = taxId
      ? [{ type: 'unknown' as const, value: taxId }]
      : session.customer_details?.tax_ids ?? null;

    const customFields =
      details.custom_fields && details.custom_fields.length > 0
        ? session.custom_fields.map((field) => {
            const submitted = details.custom_fields?.find(
              (entry) => entry.key === field.key
            );
            if (!submitted) return field;
            const value = submitted.value;
            if (field.type === 'dropdown' && field.dropdown) {
              return {
                ...field,
                dropdown: { ...field.dropdown, value },
              };
            }
            if (field.type === 'numeric' && field.numeric) {
              return {
                ...field,
                numeric: { ...field.numeric, value },
              };
            }
            if (field.type === 'text' && field.text) {
              return {
                ...field,
                text: { ...field.text, value },
              };
            }
            // Newly created text fields may only have type/label until first save.
            if (field.type === 'text') {
              return {
                ...field,
                text: {
                  default_value: null,
                  maximum_length: null,
                  minimum_length: null,
                  value,
                },
              };
            }
            return field;
          })
        : undefined;

    const updatePayload: Partial<CheckoutSessionType> = {
      customer_details: {
        address: billingAddress,
        business_name:
          businessName ?? session.customer_details?.business_name ?? null,
        email: email ?? session.customer_details?.email ?? null,
        individual_name:
          individualName ?? session.customer_details?.individual_name ?? null,
        name:
          individualName ??
          businessName ??
          session.customer_details?.name ??
          null,
        phone: phone ?? session.customer_details?.phone ?? null,
        tax_exempt: session.customer_details?.tax_exempt ?? 'none',
        tax_ids: taxIds,
      },
      collected_information: {
        business_name:
          businessName ?? session.collected_information?.business_name ?? null,
        individual_name:
          individualName ??
          session.collected_information?.individual_name ??
          null,
        shipping_details:
          session.shipping_address_collection && shippingAddress
            ? {
                address: shippingAddress,
                name: shippingName,
              }
            : session.collected_information?.shipping_details ?? null,
      },
    };

    if (email) {
      updatePayload.customer_email = email;
    }

    if (customFields) {
      updatePayload.custom_fields = customFields;
    }

    if (details.terms_of_service_accepted) {
      updatePayload.consent = {
        promotions: session.consent?.promotions ?? null,
        terms_of_service: 'accepted',
      };
    }

    await this.db.Update<CheckoutSessionType>(
      'CheckoutSessions',
      id,
      updatePayload
    );
  }

  /**
   * Find the checkout session that recorded a given payment transaction
   * signature. Used to prevent the same on-chain payment from completing
   * more than one session.
   *
   * @param signature - The Solana transaction signature
   * @returns The CheckoutSession if one recorded this signature, null otherwise
   */
  async GetCheckoutSessionByTransactionSignature(
    signature: string
  ): Promise<CheckoutSessionType | null> {
    const sessions = await this.db.FindCustom<CheckoutSessionType>(
      'CheckoutSessions',
      'payment_details.transaction_signature',
      '==',
      signature
    );
    return sessions?.[0] ?? null;
  }

  /**
   * List checkout sessions
   */
  async ListCheckoutSessions(
    options: ListOptions & ListCheckoutSessionsFiltersInput
  ): Promise<ListResult<CheckoutSessionType>> {
    const {
      customer,
      customer_account,
      customer_details,
      payment_intent,
      payment_link,
      status,
      subscription,
      ...listOptions
    } = options;

    // Build filters
    const filters: Record<string, unknown> = {};
    if (customer !== undefined) filters.customer = customer;
    if (customer_account !== undefined)
      filters.customer_account = customer_account;
    if (customer_details?.email !== undefined)
      filters['customer_details.email'] = customer_details.email;
    if (payment_intent !== undefined) filters.payment_intent = payment_intent;
    if (payment_link !== undefined) filters.payment_link = payment_link;
    if (status !== undefined) filters.status = status;
    if (subscription !== undefined) filters.subscription = subscription;

    return this.listHelper.List({
      ...listOptions,
      filters: { ...listOptions.filters, ...filters },
    });
  }

  /**
   * List the line items of a checkout session with cursor-based pagination.
   * Line items are embedded on the session, so pagination is done in memory.
   *
   * @param session - The checkout session
   * @param options - Pagination options
   * @returns Paginated list of line items
   */
  ListLineItems(
    session: CheckoutSessionType,
    options: { limit?: number; startingAfter?: string; endingBefore?: string }
  ): ListResult<CheckoutSessionLineItem> {
    const { limit = 10, startingAfter, endingBefore } = options;
    const effectiveLimit = Math.min(limit, 100);
    const items = session.line_items?.data ?? [];

    let start = 0;
    let end = items.length;
    if (startingAfter) {
      const index = items.findIndex((item) => item.id === startingAfter);
      if (index === -1) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          'Invalid starting_after ID'
        );
      }
      start = index + 1;
    }
    if (endingBefore) {
      const index = items.findIndex((item) => item.id === endingBefore);
      if (index === -1) {
        throw AppError.From(ERRORS.INVALID_REQUEST, 'Invalid ending_before ID');
      }
      end = index;
    }

    const page = items.slice(start, end).slice(0, effectiveLimit);
    const hasMore = start + page.length < end;

    return {
      object: 'list',
      data: page,
      has_more: hasMore,
      url: `/v1/checkout/sessions/${session.id}/line_items`,
    };
  }

  /**
   * Builds a line item from create/update input, resolving `price` to an
   * existing Price or creating one from `price_data`.
   */
  private async BuildLineItem(
    platformAccountId: string,
    input: LineItemInput,
    id: string = GenerateId('li_z')
  ): Promise<CheckoutSessionLineItem> {
    const price = await this.ResolvePrice(platformAccountId, input);
    const description = await this.GetProductName(price);

    return this.LineItemObject(
      id,
      price,
      input.quantity ?? 1,
      input.metadata ?? {},
      description
    );
  }

  private LineItemObject(
    id: string,
    price: PriceType,
    quantity: number,
    metadata: Record<string, string>,
    description: string | null
  ): CheckoutSessionLineItem {
    const amount = PriceAmount(price, quantity);
    return {
      id,
      object: 'item',
      amount_discount: 0,
      amount_subtotal: amount,
      amount_tax: 0,
      amount_total: amount,
      currency: price.currency,
      description,
      discounts: null,
      metadata,
      price,
      quantity,
      taxes: null,
    };
  }

  /**
   * Applies update semantics for line items: entries with an `id` retain or
   * update the existing line item, entries without one are added, and
   * existing line items omitted from the input are removed.
   */
  private async BuildUpdatedLineItems(
    session: CheckoutSessionType,
    inputItems: UpdateLineItemInput[]
  ): Promise<CheckoutSessionLineItem[]> {
    const existingById = new Map(
      (session.line_items?.data ?? []).map((item) => [item.id, item])
    );

    return Promise.all(
      inputItems.map(async (input) => {
        if (!input.id) {
          return this.BuildLineItem(session.platform_account, input);
        }

        const existing = existingById.get(input.id);
        if (!existing) {
          throw AppError.From(
            ERRORS.INVALID_REQUEST,
            `No such line item on this Checkout Session: '${input.id}'`
          );
        }

        if (input.price || input.price_data) {
          return this.BuildLineItem(
            session.platform_account,
            { ...input, quantity: input.quantity ?? existing.quantity ?? 1 },
            existing.id
          );
        }

        return this.LineItemObject(
          existing.id,
          existing.price as PriceType,
          input.quantity ?? existing.quantity ?? 1,
          input.metadata ?? existing.metadata,
          existing.description
        );
      })
    );
  }

  /**
   * Resolves a line item's price: fetches an existing Price by id, or creates
   * one from inline `price_data`.
   */
  private async ResolvePrice(
    platformAccountId: string,
    input: { price?: string; price_data?: PriceDataInput }
  ): Promise<PriceType> {
    if (input.price) {
      const price = await this.priceModule.GetOwnedPrice(
        input.price,
        platformAccountId
      );
      return price;
    }

    return this.priceModule.CreatePrice(
      platformAccountId,
      this.ToCreatePriceInput(
        Present(input.price_data, 'The price data of the line item')
      )
    );
  }

  private ToCreatePriceInput(priceData: PriceDataInput): CreatePriceInput {
    return {
      currency: priceData.currency,
      product: priceData.product,
      product_data: priceData.product_data
        ? {
            name: priceData.product_data.name,
            metadata: priceData.product_data.metadata,
            tax_code: priceData.product_data.tax_code,
            unit_label: priceData.product_data.unit_label,
          }
        : undefined,
      recurring: priceData.recurring,
      tax_behavior: priceData.tax_behavior,
      unit_amount:
        priceData.unit_amount ??
        parseInt(
          Present(priceData.unit_amount_decimal, 'The amount of the price'),
          10
        ),
      unit_amount_decimal: priceData.unit_amount_decimal,
    };
  }

  /** Line item descriptions default to the product name. */
  private async GetProductName(price: PriceType): Promise<string | null> {
    if (typeof price.product !== 'string') {
      return price.product?.name ?? null;
    }
    const product = await this.productModule.GetProduct(price.product);
    return product?.name ?? null;
  }

  private ComputeTotals(lineItems: CheckoutSessionLineItem[]): {
    amount_subtotal: number;
    amount_total: number;
  } {
    const amountSubtotal = lineItems.reduce(
      (sum, item) => sum + item.amount_subtotal,
      0
    );
    const amountTotal = lineItems.reduce(
      (sum, item) => sum + item.amount_total,
      0
    );
    return { amount_subtotal: amountSubtotal, amount_total: amountTotal };
  }

  private ToCustomFields(
    input: CreateCheckoutSessionInput['custom_fields']
  ): CheckoutSessionCustomField[] {
    return (input ?? []).map((field) => ({
      dropdown: field.dropdown
        ? {
            default_value: field.dropdown.default_value ?? null,
            options: field.dropdown.options,
            value: null,
          }
        : null,
      key: field.key,
      label: { custom: field.label.custom, type: 'custom' },
      numeric: field.numeric
        ? {
            default_value: field.numeric.default_value ?? null,
            maximum_length: field.numeric.maximum_length ?? null,
            minimum_length: field.numeric.minimum_length ?? null,
            value: null,
          }
        : null,
      optional: field.optional ?? false,
      text: field.text
        ? {
            default_value: field.text.default_value ?? null,
            maximum_length: field.text.maximum_length ?? null,
            minimum_length: field.text.minimum_length ?? null,
            value: null,
          }
        : null,
      type: field.type,
    }));
  }

  /**
   * Maps shipping option inputs to the stored shape. Inline
   * `shipping_rate_data` gets a generated shipping rate id and its fixed
   * amount; referenced rates carry an amount of 0 until a ShippingRate
   * module exists to resolve them.
   */
  private ToShippingOptions(
    input: ShippingOptionInput[] | undefined
  ): CheckoutSessionType['shipping_options'] {
    return (input ?? []).map((option) => ({
      shipping_amount: option.shipping_rate_data?.fixed_amount?.amount ?? 0,
      shipping_rate: option.shipping_rate ?? GenerateId('shr_z'),
    }));
  }

  private ToBrandingImage(
    input: { type: 'file' | 'url'; file?: string; url?: string } | undefined
  ): { file: string | null; type: 'file' | 'url'; url: string | null } | null {
    if (!input) return null;
    return {
      file: input.file ?? null,
      type: input.type,
      url: input.url ?? null,
    };
  }

  /**
   * Maps Checkout Session fields (plus optional `payment_intent_data`) into
   * the create payload for the linked PaymentIntent.
   */
  private BuildPaymentIntentCreateInput(
    session: CheckoutSessionType,
    input: CreateCheckoutSessionInput
  ): CreatePaymentIntentInput {
    const paymentIntentData: PaymentIntentDataInput =
      input.payment_intent_data ?? {};

    return {
      amount: Present(session.amount_total, 'The total of the session'),
      currency: session.currency ?? 'usdc',
      customer: ExpandableId(session.customer) ?? undefined,
      customer_account: session.customer_account ?? undefined,
      payment_method_types: ['crypto'],
      receipt_email:
        paymentIntentData.receipt_email ?? session.customer_email ?? undefined,
      application_fee_amount: paymentIntentData.application_fee_amount,
      capture_method: paymentIntentData.capture_method,
      description: paymentIntentData.description,
      metadata: paymentIntentData.metadata,
      on_behalf_of: paymentIntentData.on_behalf_of,
      setup_future_usage: paymentIntentData.setup_future_usage,
      shipping: paymentIntentData.shipping,
      statement_descriptor: paymentIntentData.statement_descriptor,
      statement_descriptor_suffix:
        paymentIntentData.statement_descriptor_suffix,
      transfer_data: paymentIntentData.transfer_data,
      transfer_group: paymentIntentData.transfer_group,
    };
  }
}
