import { CheckoutDiscountModule } from '../modules/CheckoutDiscount';
import { CheckoutPaymentModule } from '../modules/CheckoutPayment';
import type { CouponModule } from '../modules/Coupon';
import type { CustomerModule } from '../modules/Customer';
import type { PromotionCodeModule } from '../modules/PromotionCode';
import type { SubscriptionModule } from '../modules/Subscription';
import { BalanceModule } from '../modules/Balance';
import { CheckoutSessionModule } from '../modules/CheckoutSession';
import { ChargeModule } from '../modules/Charge';
import { Database } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { ExternalWalletModule } from '../modules/ExternalWallet';
import { PaymentIntentModule } from '../modules/PaymentIntent';
import { ProductModule } from '../modules/Product';
import { IsCheckoutFeeSponsored, IsOperatorMode } from '../modules/AppConfig';
import { Solana } from '../modules/chains/Solana';
import {
  CheckoutSession,
  CheckoutSessionLineItem,
  ExternalWallet,
  Price,
  QueryOperators,
} from '@zoneless/shared-types';
import { CreateMockDatabase, ResetIdCounter } from './Setup';
import { PriceModule } from '../modules/Price';
import { PaymentLinkModule } from '../modules/PaymentLink';

function BuildPrice(overrides: Partial<Price> = {}): Price {
  return {
    id: 'price_z_1',
    active: true,
    currency: 'usdc',
    metadata: {},
    nickname: null,
    product: 'prod_z_1',
    recurring: null,
    tax_behavior: 'unspecified',
    type: 'one_time',
    unit_amount: 1000,
    object: 'price',
    billing_scheme: 'per_unit',
    currency_options: null,
    created: 1700000000,
    custom_unit_amount: null,
    livemode: false,
    lookup_key: null,
    tiers: null,
    tiers_mode: null,
    transform_quantity: null,
    unit_amount_decimal: '1000',
    platform_account: 'acct_z_platform',
    subscription_plan_pda: null,
    ...overrides,
  };
}

function BuildLineItem(
  overrides: Partial<CheckoutSessionLineItem> = {}
): CheckoutSessionLineItem {
  return {
    id: 'li_z_1',
    object: 'item',
    amount_discount: 0,
    amount_subtotal: 1000,
    amount_tax: 0,
    amount_total: 1000,
    currency: 'usdc',
    description: 'Test Product',
    discounts: null,
    metadata: {},
    price: BuildPrice(),
    quantity: 1,
    taxes: null,
    ...overrides,
  };
}

describe('CheckoutPaymentModule', () => {
  let module: CheckoutPaymentModule;
  let mockDb: jest.Mocked<Database>;
  let eventService: jest.Mocked<EventService>;
  let checkoutSessionModule: CheckoutSessionModule;
  let paymentIntentModule: PaymentIntentModule;
  let chargeModule: ChargeModule;
  let discountModule: CheckoutDiscountModule;
  let mockSolana: jest.Mocked<
    Pick<
      Solana,
      | 'BuildCheckoutPaymentTransaction'
      | 'BuildInitSubscriptionAuthorityTransaction'
      | 'BuildSubscribeTransaction'
      | 'VerifyCheckoutPayment'
      | 'VerifySubscribeTransaction'
      | 'CollectSubscriptionPayment'
      | 'ValidateAndBroadcastCheckoutTransaction'
      | 'FindExistingSubscriptionDelegation'
      | 'WaitForSubscriptionAuthority'
      | 'GetUSDCMintAddress'
      | 'GetTokenAccountCents'
      | 'GetPlanDestination'
      | 'GetSponsorPublicKey'
      | 'CanAfford'
      | 'TokenAccountCost'
      | 'OpenTokenAccount'
    >
  >;
  let mockExternalWalletModule: jest.Mocked<
    Pick<ExternalWalletModule, 'GetDefaultWallet'>
  >;

  const merchantWallet = {
    id: 'ew_z_1',
    object: 'wallet' as const,
    account: 'acct_z_platform',
    wallet_address: 'MerchantWallet111',
    network: 'solana',
    currency: 'usdc',
    default_for_currency: true,
    status: 'verified' as const,
    created: 1700000000,
    metadata: {},
    platform_account: 'acct_z_platform',
  } as unknown as ExternalWallet;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    mockDb = CreateMockDatabase();
    eventService = {
      Emit: jest.fn().mockResolvedValue(undefined),
    } as unknown as jest.Mocked<EventService>;

    const productModule = new ProductModule(mockDb);
    discountModule = new CheckoutDiscountModule(
      mockDb,
      {} as CouponModule,
      {} as PromotionCodeModule
    );
    paymentIntentModule = new PaymentIntentModule(
      mockDb,
      eventService,
      {} as CustomerModule
    );
    chargeModule = new ChargeModule(mockDb, eventService, {} as CustomerModule);
    checkoutSessionModule = new CheckoutSessionModule(
      mockDb,
      eventService,
      {} as PriceModule,
      productModule,
      {} as CustomerModule,
      paymentIntentModule,
      discountModule
    );

    mockSolana = {
      BuildCheckoutPaymentTransaction: jest.fn().mockResolvedValue({
        unsigned_transaction: 'unsigned_tx_base64',
        estimated_fee_lamports: 5000,
        blockhash: 'blockhash_1',
        last_valid_block_height: 100,
        min_context_slot: 90,
        cost_lamports: 10000,
      }),
      BuildInitSubscriptionAuthorityTransaction: jest
        .fn()
        .mockResolvedValue(null),
      BuildSubscribeTransaction: jest.fn().mockResolvedValue({
        unsigned_transaction: 'unsigned_subscribe_base64',
        estimated_fee_lamports: 5000,
        blockhash: 'blockhash_1',
        last_valid_block_height: 100,
        min_context_slot: 90,
        cost_lamports: 10000,
      }),
      VerifyCheckoutPayment: jest.fn(),
      VerifySubscribeTransaction: jest.fn(),
      CollectSubscriptionPayment: jest.fn().mockResolvedValue({
        signature: 'collect_sig',
        alreadyCollected: false,
      }),
      ValidateAndBroadcastCheckoutTransaction: jest.fn().mockResolvedValue({
        signature: 'relay_sig',
      }),
      FindExistingSubscriptionDelegation: jest.fn().mockResolvedValue(null),
      WaitForSubscriptionAuthority: jest.fn().mockResolvedValue(undefined),
      GetUSDCMintAddress: jest.fn().mockReturnValue('UsdcMint111'),
      GetTokenAccountCents: jest.fn().mockResolvedValue(1000),
      GetPlanDestination: jest.fn().mockResolvedValue('MerchantWallet111'),
      GetSponsorPublicKey: jest.fn().mockReturnValue('Sponsor111'),
      CanAfford: jest.fn().mockResolvedValue(true),
      TokenAccountCost: jest.fn().mockResolvedValue(759475),
      OpenTokenAccount: jest.fn().mockResolvedValue({ ok: true }),
    };

    mockExternalWalletModule = {
      GetDefaultWallet: jest.fn().mockResolvedValue(merchantWallet),
    };

    module = new CheckoutPaymentModule(
      mockDb,
      checkoutSessionModule,
      mockExternalWalletModule as unknown as ExternalWalletModule,
      productModule,
      paymentIntentModule,
      chargeModule,
      {} as PaymentLinkModule,
      mockSolana as unknown as Solana,
      {
        CreateCustomer: jest.fn().mockResolvedValue({ id: 'cus_z_1' }),
      } as unknown as CustomerModule,
      {} as SubscriptionModule,
      new BalanceModule(mockDb),
      discountModule
    );
  });

  function BuildOpenSession(
    overrides: Partial<CheckoutSession> = {}
  ): CheckoutSession {
    return {
      ...checkoutSessionModule.CheckoutSessionObject(
        'acct_z_platform',
        { mode: 'payment', success_url: 'https://example.com/success' },
        [BuildLineItem()]
      ),
      payment_intent: 'pi_z_1',
      ...overrides,
    };
  }

  function BuildPaymentIntent(
    status:
      | 'requires_payment_method'
      | 'requires_confirmation'
      | 'processing' = 'requires_payment_method'
  ) {
    return {
      ...paymentIntentModule.PaymentIntentObject('acct_z_platform', {
        amount: 1000,
        currency: 'usdc',
      }),
      id: 'pi_z_1',
      status,
      payment_method: 'PayerWallet111',
    };
  }

  describe('PreparePayment', () => {
    it('should build an unsigned tx and mark the PaymentIntent requires_confirmation', async () => {
      const session = BuildOpenSession();
      const paymentIntent = BuildPaymentIntent();
      const requiresConfirmation = {
        ...paymentIntent,
        status: 'requires_confirmation' as const,
        payment_method: 'PayerWallet111',
      };

      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSession')
        .mockResolvedValue(session);
      mockDb.Get = jest
        .fn()
        // The account of the platform.
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(paymentIntent)
        .mockResolvedValueOnce(paymentIntent)
        .mockResolvedValueOnce(requiresConfirmation);

      const result = await module.PreparePayment(
        session.url_slug,
        'PayerWallet111',
        { email: 'buyer@example.com' }
      );

      expect(mockSolana.BuildCheckoutPaymentTransaction).toHaveBeenCalledWith(
        'PayerWallet111',
        'MerchantWallet111',
        1000,
        session.id,
        { feeSponsored: false }
      );
      expect(eventService.Emit).toHaveBeenCalledWith(
        'payment_intent.updated',
        'acct_z_platform',
        requiresConfirmation,
        expect.objectContaining({
          previousAttributes: expect.objectContaining({
            status: 'requires_payment_method',
          }),
        })
      );
      expect(result).toEqual(
        expect.objectContaining({
          object: 'checkout.payment_transaction',
          checkout_session: session.id,
          amount_total: 1000,
          unsigned_transaction: 'unsigned_tx_base64',
          min_context_slot: 90,
        })
      );
    });

    it('should build a subscribe transaction for subscription mode', async () => {
      const recurringPrice = BuildPrice({
        type: 'recurring',
        recurring: {
          interval: 'month',
          interval_count: 1,
          meter: null,
          trial_period_days: null,
          usage_type: 'licensed',
        },
        subscription_plan_pda: 'PlanPda111',
      });
      const session = BuildOpenSession({
        mode: 'subscription',
        payment_intent: null,
        line_items: {
          object: 'list',
          data: [BuildLineItem({ price: recurringPrice })],
          has_more: false,
          url: '/v1/checkout/sessions/cs_z_1/line_items',
        },
      });

      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSession')
        .mockResolvedValue(session);
      mockDb.Update = jest.fn().mockResolvedValue(undefined);

      const result = await module.PreparePayment(
        session.url_slug,
        'PayerWallet111',
        { email: 'buyer@example.com' }
      );

      expect(
        mockSolana.BuildInitSubscriptionAuthorityTransaction
      ).toHaveBeenCalledWith('PayerWallet111', { feeSponsored: false });
      expect(mockSolana.BuildSubscribeTransaction).toHaveBeenCalledWith(
        'PayerWallet111',
        recurringPrice.id,
        'PlanPda111',
        { feeSponsored: false }
      );
      expect(mockSolana.BuildCheckoutPaymentTransaction).not.toHaveBeenCalled();
      expect(result.unsigned_transaction).toBe('unsigned_subscribe_base64');
      expect(result.subscription_step).toBe('subscribe');
    });

    it('should return init_authority step when subscription authority is missing', async () => {
      const recurringPrice = BuildPrice({
        type: 'recurring',
        recurring: {
          interval: 'month',
          interval_count: 1,
          meter: null,
          trial_period_days: null,
          usage_type: 'licensed',
        },
        subscription_plan_pda: 'PlanPda111',
      });
      const session = BuildOpenSession({
        mode: 'subscription',
        payment_intent: null,
        line_items: {
          object: 'list',
          data: [BuildLineItem({ price: recurringPrice })],
          has_more: false,
          url: '/v1/checkout/sessions/cs_z_1/line_items',
        },
      });

      mockSolana.BuildInitSubscriptionAuthorityTransaction.mockResolvedValue({
        unsigned_transaction: 'unsigned_init_base64',
        estimated_fee_lamports: 5000,
        blockhash: 'blockhash_1',
        last_valid_block_height: 100,
        min_context_slot: 90,
        cost_lamports: 607550,
      });

      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSession')
        .mockResolvedValue(session);
      mockDb.Update = jest.fn().mockResolvedValue(undefined);

      const result = await module.PreparePayment(
        session.url_slug,
        'PayerWallet111',
        { email: 'buyer@example.com' }
      );

      expect(mockSolana.BuildSubscribeTransaction).not.toHaveBeenCalled();
      expect(result.unsigned_transaction).toBe('unsigned_init_base64');
      expect(result.subscription_step).toBe('init_authority');
    });
  });

  describe('a platform that its operator has disabled', () => {
    const REFUSAL = 'This merchant cannot take payments at the moment';

    function OpenDisabled(overrides: Partial<CheckoutSession> = {}) {
      const session = BuildOpenSession(overrides);
      jest.mocked(IsOperatorMode).mockReturnValue(true);
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      mockDb.Get = jest
        .fn()
        .mockImplementation(async (collection: string) =>
          collection === 'Accounts'
            ? { managed: { disabled: true } }
            : BuildPaymentIntent('processing')
        );
      return session;
    }

    afterEach(() => {
      jest.mocked(IsOperatorMode).mockReturnValue(false);
    });

    it('should be given no payment to sign for', async () => {
      const session = OpenDisabled();

      await expect(
        module.PreparePayment(session.url_slug, 'PayerWallet111', {
          email: 'buyer@example.com',
        })
      ).rejects.toThrow(REFUSAL);
      expect(mockSolana.BuildCheckoutPaymentTransaction).not.toHaveBeenCalled();
    });

    it('should have no promotion code applied', async () => {
      const session = OpenDisabled({ allow_promotion_codes: true });

      await expect(
        module.ApplyPromotionCode(session.url_slug, 'SAVE10')
      ).rejects.toThrow(REFUSAL);
    });

    it('should complete no order that is free', async () => {
      const session = OpenDisabled({ amount_total: 0 });

      await expect(
        module.ConfirmPayment(session.url_slug, undefined)
      ).rejects.toThrow(REFUSAL);
    });

    it('should still have a payment confirmed that the buyer has made', async () => {
      const session = OpenDisabled();
      mockSolana.VerifyCheckoutPayment.mockRejectedValue(new Error('reached'));

      await expect(
        module.ConfirmPayment(session.url_slug, 'sig_abc')
      ).rejects.toThrow('reached');
    });
  });

  describe('PreparePayment with the network costs paid by the instance', () => {
    beforeEach(() => {
      jest.mocked(IsCheckoutFeeSponsored).mockReturnValue(true);
      mockDb.FindOneAndUpdateByFilter.mockResolvedValue({ id: 'fees' });
    });

    afterEach(() => {
      jest.mocked(IsCheckoutFeeSponsored).mockReturnValue(false);
    });

    function Prepare(overrides: Partial<CheckoutSession> = {}) {
      const session = BuildOpenSession({ payment_intent: null, ...overrides });
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSession')
        .mockResolvedValue(session);
      return module.PreparePayment(session.url_slug, 'PayerWallet111', {
        email: 'buyer@example.com',
      });
    }

    function Subscription(
      trial_period_days: number | null = null
    ): Partial<CheckoutSession> {
      const price = BuildPrice({
        type: 'recurring',
        recurring: {
          interval: 'month',
          interval_count: 1,
          meter: null,
          trial_period_days,
          usage_type: 'licensed',
        },
        subscription_plan_pda: 'PlanPda111',
      });
      return {
        mode: 'subscription',
        line_items: {
          object: 'list',
          data: [BuildLineItem({ price })],
          has_more: false,
          url: '/v1/checkout/sessions/cs_z_1/line_items',
        },
      };
    }

    it('should pay for a payment, and keep what it costs to itself', async () => {
      const prepared = await Prepare();

      expect(prepared.fee_sponsored).toBe(true);
      expect(prepared).not.toHaveProperty('cost_lamports');
    });

    it('should leave the costs to the buyer once the platform has had its share of the day', async () => {
      mockDb.FindOneAndUpdateByFilter.mockResolvedValue(null);

      const prepared = await Prepare();

      expect(prepared.fee_sponsored).toBe(false);
      expect(
        mockSolana.BuildCheckoutPaymentTransaction
      ).toHaveBeenLastCalledWith(
        'PayerWallet111',
        'MerchantWallet111',
        1000,
        expect.any(String),
        { feeSponsored: false }
      );
    });

    it('should leave the costs to the buyer when the platform opened an account before', async () => {
      mockSolana.GetTokenAccountCents.mockResolvedValue(null);
      mockDb.Insert.mockResolvedValue(false);

      const prepared = await Prepare();

      expect(prepared.fee_sponsored).toBe(false);
      expect(mockSolana.OpenTokenAccount).not.toHaveBeenCalled();
    });

    it.each([
      ['no USDC account', null, null, 'at least 10.00 USDC'],
      ['less than the first payment', 999, null, 'at least 10.00 USDC'],
      ['no USDC account for a trial', null, 7, 'has never held USDC'],
    ])(
      'should refuse a subscription to a wallet with %s before it pays for anything',
      async (_title, held, trial, message) => {
        mockSolana.GetTokenAccountCents.mockResolvedValue(held);

        await expect(Prepare(Subscription(trial))).rejects.toThrow(message);
        expect(
          mockSolana.BuildInitSubscriptionAuthorityTransaction
        ).not.toHaveBeenCalled();
        expect(mockSolana.BuildSubscribeTransaction).not.toHaveBeenCalled();
        expect(mockSolana.OpenTokenAccount).not.toHaveBeenCalled();
      }
    );

    it('should let a wallet with an empty USDC account start a trial', async () => {
      mockSolana.GetTokenAccountCents.mockResolvedValue(0);

      const prepared = await Prepare(Subscription(7));

      expect(prepared.subscription_step).toBe('subscribe');
    });
  });

  describe('ConfirmPayment of a subscription already authorised on-chain', () => {
    let subscriptionModule: { CreateSubscription: jest.Mock };

    beforeEach(() => {
      const recurringPrice = BuildPrice({
        type: 'recurring',
        recurring: {
          interval: 'month',
          interval_count: 1,
          meter: null,
          trial_period_days: null,
          usage_type: 'licensed',
        },
        subscription_plan_pda: 'PlanPda111',
      });
      const session = BuildOpenSession({
        mode: 'subscription',
        payment_intent: null,
        customer: 'cus_z_1',
        payment_details: {
          transaction_signature: null,
          payer_wallet: 'PayerWallet111',
        },
        line_items: {
          object: 'list',
          data: [BuildLineItem({ price: recurringPrice })],
          has_more: false,
          url: '/v1/checkout/sessions/cs_z_1/line_items',
        },
      });
      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      mockSolana.FindExistingSubscriptionDelegation.mockResolvedValue(
        'DelegationOnChain111'
      );
      mockDb.Find = jest.fn().mockResolvedValue([]);

      subscriptionModule = {
        CreateSubscription: jest.fn().mockRejectedValue(new Error('reached')),
      };
      module = new CheckoutPaymentModule(
        mockDb,
        checkoutSessionModule,
        mockExternalWalletModule as unknown as ExternalWalletModule,
        new ProductModule(mockDb),
        paymentIntentModule,
        chargeModule,
        {} as PaymentLinkModule,
        mockSolana as unknown as Solana,
        {} as CustomerModule,
        subscriptionModule as unknown as SubscriptionModule,
        new BalanceModule(mockDb),
        discountModule
      );
    });

    const Confirm = () =>
      module.ConfirmPayment('slug', undefined, { already_subscribed: true });

    it('should collect on the authorisation found on-chain for the wallet and the plan', async () => {
      await expect(Confirm()).rejects.toThrow('reached');

      expect(
        mockSolana.FindExistingSubscriptionDelegation
      ).toHaveBeenCalledWith('PlanPda111', 'PayerWallet111');
      expect(mockSolana.CollectSubscriptionPayment).toHaveBeenCalledWith(
        expect.objectContaining({ subscriptionPda: 'DelegationOnChain111' })
      );
    });

    it('should refuse an authorisation that a subscription already has', async () => {
      mockDb.Find = jest.fn().mockResolvedValue([{ id: 'sub_z_other' }]);

      await expect(Confirm()).rejects.toThrow(
        'This wallet has already subscribed to this plan'
      );
      expect(mockDb.Find).toHaveBeenCalledWith(
        'Subscriptions',
        'subscription_delegation_pda',
        'DelegationOnChain111'
      );
      expect(mockSolana.CollectSubscriptionPayment).not.toHaveBeenCalled();
      expect(subscriptionModule.CreateSubscription).not.toHaveBeenCalled();
    });

    it('should not count a period that was collected before as a payment', async () => {
      mockSolana.CollectSubscriptionPayment.mockResolvedValue({
        signature: 'already_collected',
        alreadyCollected: true,
      });

      await expect(Confirm()).rejects.toThrow(
        'the first payment could not be collected'
      );
      expect(subscriptionModule.CreateSubscription).not.toHaveBeenCalled();
    });

    it('should refuse a wallet that has no authorisation on-chain', async () => {
      mockSolana.FindExistingSubscriptionDelegation.mockResolvedValue(null);

      await expect(Confirm()).rejects.toThrow(
        'No on-chain subscription found for this wallet and plan'
      );
    });
  });

  describe('ConfirmPayment', () => {
    describe('of a transaction that is already written down as used', () => {
      let createCharge: jest.SpyInstance;

      const Confirm = (settles: string) => {
        const session = BuildOpenSession();
        jest
          .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
          .mockResolvedValue(session);
        jest
          .spyOn(
            checkoutSessionModule,
            'GetCheckoutSessionByTransactionSignature'
          )
          .mockResolvedValue(null);
        jest
          .spyOn(paymentIntentModule, 'MarkProcessing')
          .mockResolvedValue(BuildPaymentIntent('processing') as never);
        createCharge = jest
          .spyOn(chargeModule, 'CreateFromPaymentAttempt')
          .mockRejectedValue(new Error('reached'));
        mockSolana.VerifyCheckoutPayment.mockResolvedValue({
          verified: true,
          amount_cents: 1000,
          payer_address: 'PayerWallet111',
        });
        mockDb.Insert = jest.fn().mockResolvedValue(false);
        mockDb.Get = jest
          .fn()
          .mockImplementation(async (collection: string) =>
            collection === 'SettledTransactions'
              ? { settles: settles === 'this session' ? session.id : settles }
              : BuildPaymentIntent('processing')
          );

        return module.ConfirmPayment(session.url_slug, 'sig_abc');
      };

      it('should refuse it as the payment of another session', async () => {
        await expect(Confirm('cs_z_another')).rejects.toThrow(
          'This transaction has already been used for another payment'
        );

        expect(mockDb.Insert).toHaveBeenCalledWith(
          'SettledTransactions',
          'sig_abc',
          expect.objectContaining({ settles: expect.any(String) })
        );
        expect(createCharge).not.toHaveBeenCalled();
      });

      it('should go on when it is the same session, confirmed a second time', async () => {
        await expect(Confirm('this session')).rejects.toThrow('reached');
      });
    });

    it('should relay signed transactions before completing the session', async () => {
      const session = BuildOpenSession();
      const requiresConfirmation = BuildPaymentIntent('requires_confirmation');
      const processing = {
        ...requiresConfirmation,
        status: 'processing' as const,
        next_action: null,
      };
      const succeeded = {
        ...processing,
        status: 'succeeded' as const,
        amount_received: 1000,
        latest_charge: 'ch_z_test001',
      };
      const completedSession = {
        ...session,
        status: 'complete' as const,
        payment_status: 'paid' as const,
        url: null,
        payment_details: {
          transaction_signature: 'sig_abc',
          payer_wallet: 'PayerWallet111',
        },
      };

      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValueOnce(session)
        .mockResolvedValueOnce(session)
        .mockResolvedValueOnce(completedSession);
      jest
        .spyOn(
          checkoutSessionModule,
          'GetCheckoutSessionByTransactionSignature'
        )
        .mockResolvedValue(null);
      jest
        .spyOn(checkoutSessionModule, 'CompleteCheckoutSession')
        .mockResolvedValue(completedSession);

      mockDb.Get = jest
        .fn()
        // MarkProcessing: idempotency check + ApplyStatusTransition x2
        .mockResolvedValueOnce(requiresConfirmation)
        .mockResolvedValueOnce(requiresConfirmation)
        .mockResolvedValueOnce(processing)
        // CreateCheckoutCharge → GetPaymentIntent
        .mockResolvedValueOnce(processing)
        // MarkSucceeded: idempotency check + ApplyStatusTransition x2
        .mockResolvedValueOnce(processing)
        .mockResolvedValueOnce(processing)
        .mockResolvedValueOnce(succeeded)
        // AttachBalanceTransaction → RequireCharge
        .mockResolvedValueOnce({
          id: 'ch_z_test001',
          object: 'charge',
          balance_transaction: 'txn_z_test002',
        });
      // Recorded before charges were the source, so it names the session.
      mockDb.Find = jest
        .fn()
        .mockResolvedValue([{ id: 'ch_z_test001', status: 'succeeded' }]);
      mockDb.Query = jest.fn().mockResolvedValue([
        {
          id: 'txn_existing',
          type: 'payment',
          source: session.id,
        },
      ]);

      mockSolana.VerifyCheckoutPayment.mockResolvedValue({
        verified: true,
        payer_address: 'PayerWallet111',
        amount_cents: 1000,
      });
      mockSolana.ValidateAndBroadcastCheckoutTransaction.mockResolvedValueOnce({
        signature: 'sig_abc',
      });

      const result = await module.ConfirmPayment(session.url_slug, undefined, {
        signed_transaction: 'signed_tx_base64',
      });

      expect(
        mockSolana.ValidateAndBroadcastCheckoutTransaction
      ).toHaveBeenCalledWith('signed_tx_base64');
      expect(eventService.Emit.mock.calls.map((call) => call[0])).toEqual([
        'payment_intent.processing',
        'charge.succeeded',
        'payment_intent.succeeded',
      ]);
      expect(mockDb.Set).toHaveBeenCalledWith(
        'Charges',
        expect.stringMatching(/^ch_z_/),
        expect.objectContaining({
          object: 'charge',
          payment_intent: 'pi_z_1',
          // The customer the session created for the payer.
          customer: 'cus_z_1',
          status: 'succeeded',
          payment_method_details: expect.objectContaining({
            type: 'crypto',
            crypto: expect.objectContaining({
              buyer_address: 'PayerWallet111',
              transaction_hash: 'sig_abc',
              network: 'solana',
              token_currency: 'usdc',
            }),
          }),
        })
      );
      expect(mockDb.Update).toHaveBeenCalledWith(
        'PaymentIntents',
        'pi_z_1',
        expect.objectContaining({
          status: 'succeeded',
          latest_charge: expect.stringMatching(/^ch_z_/),
          customer: 'cus_z_1',
        })
      );
      expect(
        checkoutSessionModule.CompleteCheckoutSession
      ).toHaveBeenCalledWith(session.id, {
        transaction_signature: 'sig_abc',
        payer_wallet: 'PayerWallet111',
      });
      expect(mockDb.Query).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: 'BalanceTransactions',
          parameters: [
            {
              key: 'source',
              operator: QueryOperators['in'],
              value: [session.id, 'ch_z_test001'],
            },
            { key: 'type', operator: QueryOperators['=='], value: 'payment' },
          ],
        })
      );
      expect(mockDb.Set).not.toHaveBeenCalledWith(
        'BalanceTransactions',
        expect.anything(),
        expect.anything(),
        expect.anything()
      );
      expect(result.status).toBe('complete');
    });

    it('should emit charge.failed then payment_failed when on-chain verification fails', async () => {
      const session = BuildOpenSession();
      const requiresConfirmation = BuildPaymentIntent('requires_confirmation');
      const processing = {
        ...requiresConfirmation,
        status: 'processing' as const,
        next_action: null,
      };
      const failed = {
        ...processing,
        status: 'requires_payment_method' as const,
        last_payment_error: {
          message: 'Amount mismatch',
          charge: 'ch_z_test001',
        },
      };

      jest
        .spyOn(checkoutSessionModule, 'GetCheckoutSessionByUrlSlug')
        .mockResolvedValue(session);
      jest
        .spyOn(
          checkoutSessionModule,
          'GetCheckoutSessionByTransactionSignature'
        )
        .mockResolvedValue(null);

      mockDb.Get = jest
        .fn()
        // MarkProcessing
        .mockResolvedValueOnce(requiresConfirmation)
        .mockResolvedValueOnce(requiresConfirmation)
        .mockResolvedValueOnce(processing)
        // CreateCheckoutCharge → GetPaymentIntent
        .mockResolvedValueOnce(processing)
        // MarkPaymentFailed (ApplyStatusTransition)
        .mockResolvedValueOnce(processing)
        .mockResolvedValueOnce(failed);

      mockSolana.VerifyCheckoutPayment.mockResolvedValue({
        verified: false,
        payer_address: null,
        amount_cents: 0,
        failure_reason: 'Amount mismatch',
      });

      await expect(
        module.ConfirmPayment(session.url_slug, 'sig_bad')
      ).rejects.toThrow('Amount mismatch');

      expect(eventService.Emit.mock.calls.map((call) => call[0])).toEqual([
        'payment_intent.processing',
        'charge.failed',
        'payment_intent.payment_failed',
      ]);
      expect(mockDb.Set).toHaveBeenCalledWith(
        'Charges',
        expect.stringMatching(/^ch_z_/),
        expect.objectContaining({
          status: 'failed',
          paid: false,
          payment_intent: 'pi_z_1',
        })
      );
      expect(mockDb.Update).toHaveBeenCalledWith(
        'PaymentIntents',
        'pi_z_1',
        expect.objectContaining({
          last_payment_error: expect.objectContaining({
            charge: expect.stringMatching(/^ch_z_/),
            message: 'Amount mismatch',
          }),
        })
      );
    });
  });
});
