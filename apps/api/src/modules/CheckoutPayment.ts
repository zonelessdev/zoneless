/**
 * @fileOverview Methods for the public hosted checkout payment flow:
 * bootstrapping the payment page, preparing the unsigned USDC payment
 * or subscribe transaction, and confirming/completing on-chain.
 *
 * @module CheckoutPayment
 */

import { ClientSession } from 'mongoose';
import { Present } from '../utils/Present';
import { Database, IsDuplicateKey, SETTLED } from './Database';
import { AccountModule } from './Account';
import {
  BEING_PAID,
  CheckoutDiscountModule,
  DiscountedTerms,
  IsFree,
} from './CheckoutDiscount';
import { CheckoutSessionModule } from './CheckoutSession';
import { ExternalWalletModule } from './ExternalWallet';
import { BalanceModule, Posting } from './Balance';
import { BalanceTransactionModule } from './BalanceTransaction';
import { ProductModule } from './Product';
import type { CustomerModule } from './Customer';
import type { SubscriptionModule } from './Subscription';
import type { PaymentIntentModule } from './PaymentIntent';
import type { ChargeModule } from './Charge';
import type { PaymentLinkModule } from './PaymentLink';
import { AssertTakesPayments } from './PlatformAccess';
import { ExpandableId, IdOf } from './Util';
import { FeeSponsorModule } from './FeeSponsor';
import {
  SolanaExplorerUrl,
  type UnsignedSolanaTransaction,
} from './chains/Solana';
import {
  GetSettlement,
  SimulatedSignature,
  type Settlement,
} from './chains/Settlement';
import { IsCheckoutFeeSponsored } from './AppConfig';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { Now } from '../utils/Timestamp';
import { PrepareCheckoutPaymentInput } from '@zoneless/shared-schemas';
import {
  Account,
  BalanceTransaction,
  Charge,
  CheckoutSession,
  ExternalWallet,
  Price,
  Product,
} from '@zoneless/shared-types';

/** Unsigned payment / subscribe transaction bundle returned by PreparePayment. */
export interface PreparedCheckoutPayment {
  object: 'checkout.payment_transaction';
  checkout_session: string;
  amount_total: number;
  currency: string | null;
  merchant_wallet_address: string;
  unsigned_transaction: string;
  estimated_fee_lamports: number;
  blockhash: string;
  last_valid_block_height: number;
  min_context_slot: number;
  /**
   * True when TRANSACTION_FEE_PAYER_KEY pre-signs and pays transaction costs.
   */
  fee_sponsored?: boolean;
  /**
   * True when the wallet is already subscribed on-chain (e.g. a prior attempt
   * landed but checkout confirm failed). Frontend should confirm without signing.
   */
  already_subscribed?: boolean;
  subscription_delegation_pda?: string;
  /**
   * Subscription checkout is two on-chain steps for first-time wallets:
   * `init_authority` (create SubscriptionAuthority) then `subscribe`.
   * Omitted for one-time payments.
   */
  subscription_step?: 'init_authority' | 'subscribe';
  /**
   * False when there is nothing to pay. There is no transaction to sign, and
   * the checkout is confirmed without one.
   */
  payment_required?: boolean;
}

/** What is given in place of a transaction when there is none to sign. */
const NO_TRANSACTION = {
  unsigned_transaction: '',
  estimated_fee_lamports: 0,
  blockhash: '',
  last_valid_block_height: 0,
  min_context_slot: 0,
};

/** A transaction for a buyer to sign, and which step of a subscription it is. */
type CheckoutTransaction = UnsignedSolanaTransaction &
  Pick<PreparedCheckoutPayment, 'subscription_step'>;

/** Convert a stored nullable address into CreateCustomer address input. */
function ToCreateCustomerAddress(
  address:
    | {
        city: string | null;
        country: string | null;
        line1: string | null;
        line2: string | null;
        postal_code: string | null;
        state: string | null;
      }
    | null
    | undefined
):
  | {
      city?: string;
      country?: string;
      line1?: string;
      line2?: string;
      postal_code?: string;
      state?: string;
    }
  | undefined {
  if (!address) return undefined;
  const result = {
    ...(address.city ? { city: address.city } : {}),
    ...(address.country ? { country: address.country } : {}),
    ...(address.line1 ? { line1: address.line1 } : {}),
    ...(address.line2 ? { line2: address.line2 } : {}),
    ...(address.postal_code ? { postal_code: address.postal_code } : {}),
    ...(address.state ? { state: address.state } : {}),
  };
  return Object.keys(result).length > 0 ? result : undefined;
}

export class CheckoutPaymentModule {
  private readonly db: Database;
  private readonly accountModule: AccountModule;
  private readonly checkoutSessionModule: CheckoutSessionModule;
  private readonly externalWalletModule: ExternalWalletModule;
  private readonly productModule: ProductModule;
  private readonly balanceModule: BalanceModule;
  private readonly balanceTransactionModule: BalanceTransactionModule;
  private readonly paymentIntentModule: PaymentIntentModule;
  private readonly chargeModule: ChargeModule;
  private readonly paymentLinkModule: PaymentLinkModule;
  private readonly customerModule: CustomerModule;
  private readonly subscriptionModule: SubscriptionModule;
  private readonly discountModule: CheckoutDiscountModule;
  private readonly solana: Settlement;
  private readonly feeSponsor: FeeSponsorModule;

  constructor(
    db: Database,
    checkoutSessionModule: CheckoutSessionModule,
    externalWalletModule: ExternalWalletModule,
    productModule: ProductModule,
    paymentIntentModule: PaymentIntentModule,
    chargeModule: ChargeModule,
    paymentLinkModule: PaymentLinkModule,
    solana: Settlement | undefined,
    customerModule: CustomerModule,
    subscriptionModule: SubscriptionModule,
    balanceModule: BalanceModule,
    discountModule: CheckoutDiscountModule
  ) {
    this.db = db;
    this.accountModule = new AccountModule(db);
    this.checkoutSessionModule = checkoutSessionModule;
    this.externalWalletModule = externalWalletModule;
    this.productModule = productModule;
    this.balanceModule = balanceModule;
    this.balanceTransactionModule = new BalanceTransactionModule(db);
    this.paymentIntentModule = paymentIntentModule;
    this.chargeModule = chargeModule;
    this.paymentLinkModule = paymentLinkModule;
    this.customerModule = customerModule;
    this.subscriptionModule = subscriptionModule;
    this.discountModule = discountModule;
    this.solana = solana || GetSettlement();
    this.feeSponsor = new FeeSponsorModule(db, this.solana);
  }

  /**
   * Bootstrap the hosted checkout page: the sanitized session enriched with
   * the merchant's receiving wallet, display details, and expanded products.
   */
  async GetPaymentPageSession(urlSlug: string): Promise<CheckoutSession> {
    const session = await this.GetSessionOrThrow(urlSlug);
    const [merchantWallet, account, expandedSession, given] = await Promise.all(
      [
        this.ResolveMerchantWallet(session.platform_account),
        this.accountModule.GetAccount(session.platform_account),
        this.ExpandLineItemProducts(session),
        this.discountModule.Of(session),
      ]
    );

    return {
      ...this.SanitizeCheckoutSession(expandedSession),
      merchant_wallet: {
        wallet_address: merchantWallet.wallet_address,
        network: merchantWallet.network,
        currency: merchantWallet.currency,
        usdc_mint: this.solana.GetUSDCMintAddress(),
      },
      merchant: this.ResolveMerchant(session, account),
      applied_discount: given && {
        code: given.code?.code ?? null,
        name: given.coupon.name,
        percent_off: given.coupon.percent_off,
      },
    };
  }

  /**
   * Gives a session the discount of the promotion code its buyer enters, or
   * takes it away when there is none, and gives back what the page then shows.
   */
  async ApplyPromotionCode(
    urlSlug: string,
    code: string | null
  ): Promise<CheckoutSession> {
    const session = await this.GetSessionOrThrow(urlSlug);
    this.AssertSessionPayable(session);
    await this.AssertMerchantTakesPayments(session);
    if (session.mode !== 'payment' || !session.allow_promotion_codes) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This Checkout Session does not take promotion codes'
      );
    }

    const text = code?.trim();
    const given = text
      ? await this.discountModule.FromCode(session, text)
      : null;
    const total = Present(
      DiscountedTerms(session, given).amount_total,
      'The total of the session'
    );
    await this.AssertPriceCanChange(session, total);
    await this.checkoutSessionModule.SyncPaymentIntent(session, total);
    await this.discountModule.Change(session.id, given);

    Logger.info('Promotion code of checkout session changed', {
      checkoutSessionId: session.id,
      promotionCodeId: given?.code?.id ?? null,
    });

    return this.GetPaymentPageSession(urlSlug);
  }

  /**
   * Refuses a price that a payment being checked now was not for, or that
   * does not cover what the platform passes on to another account.
   */
  private async AssertPriceCanChange(
    session: CheckoutSession,
    total: number
  ): Promise<void> {
    const paymentIntentId = ExpandableId(session.payment_intent);
    const paymentIntent =
      paymentIntentId &&
      (await this.paymentIntentModule.GetPaymentIntent(paymentIntentId));
    if (!paymentIntent) {
      return;
    }
    if (
      paymentIntent.status === 'processing' ||
      paymentIntent.status === 'succeeded'
    ) {
      throw this.discountModule.RefuseCode(BEING_PAID);
    }
    if ((paymentIntent.transfer_data?.amount ?? 0) > total) {
      throw this.discountModule.RefuseCode(
        'This code cannot be used on this order.'
      );
    }
  }

  private async ExpandLineItemProducts(
    session: CheckoutSession
  ): Promise<CheckoutSession> {
    const lineItems = session.line_items?.data ?? [];
    const productIds = [
      ...new Set(
        lineItems
          .map((item) => item.price?.product)
          .filter((product): product is string => typeof product === 'string')
      ),
    ];

    if (productIds.length === 0) return session;

    const products = await this.productModule.BatchGet(
      productIds,
      session.platform_account
    );

    return {
      ...session,
      line_items: session.line_items
        ? {
            ...session.line_items,
            data: lineItems.map((item) => {
              const price = item.price as Price | null;
              if (!price || typeof price.product !== 'string') return item;

              const product = products.get(price.product);
              if (!product) return item;

              return {
                ...item,
                price: {
                  ...price,
                  product: product as Product,
                },
              };
            }),
          }
        : null,
    };
  }

  private ResolveMerchant(
    session: CheckoutSession,
    account: Account | null
  ): NonNullable<CheckoutSession['merchant']> {
    const brandingName = session.branding_settings?.display_name?.trim();
    const displayName =
      brandingName ||
      account?.business_profile?.name?.trim() ||
      account?.settings?.dashboard?.display_name?.trim() ||
      'Merchant';

    const brandingIcon =
      session.branding_settings?.icon?.url ??
      session.branding_settings?.logo?.url ??
      null;

    return {
      display_name: displayName,
      terms_url: account?.settings?.terms_url ?? null,
      privacy_url: account?.settings?.privacy_url ?? null,
      icon_url:
        brandingIcon ||
        account?.settings?.branding?.icon ||
        account?.settings?.branding?.logo ||
        null,
    };
  }

  /**
   * Build an unsigned transaction for the checkout session. One-time sessions
   * get a USDC transfer; subscription sessions get either an
   * `initSubscriptionAuthority` tx (first-time wallet) or a `subscribe` tx.
   */
  async PreparePayment(
    urlSlug: string,
    payerWallet: string | undefined,
    customerDetails?: Omit<PrepareCheckoutPaymentInput, 'payer_wallet'>
  ): Promise<PreparedCheckoutPayment> {
    const session = await this.GetSessionOrThrow(urlSlug);
    this.AssertSessionPayable(session);
    await this.AssertMerchantTakesPayments(session);
    if (!payerWallet && !IsFree(session)) {
      throw AppError.From(ERRORS.INVALID_REQUEST, 'payer_wallet is required');
    }

    // Existing customers with an email cannot change it at checkout.
    const lockedEmail = session.customer
      ? session.customer_email?.trim() ||
        session.customer_details?.email?.trim() ||
        null
      : null;
    const resolvedDetails = lockedEmail
      ? { ...customerDetails, email: lockedEmail }
      : customerDetails;

    this.AssertCollectedCustomerDetails(session, resolvedDetails);

    const merchantWallet = await this.ResolveMerchantWallet(
      session.platform_account
    );

    if (resolvedDetails) {
      await this.checkoutSessionModule.SetCollectedCustomerDetails(
        session.id,
        resolvedDetails
      );
    }

    Logger.info('Preparing checkout transaction', {
      checkoutSessionId: session.id,
      mode: session.mode,
      amountTotal: session.amount_total,
    });

    // The price stands from here, and one redemption of its discount is held.
    await this.discountModule.Quote(session);

    if (!payerWallet || IsFree(session)) {
      return {
        object: 'checkout.payment_transaction',
        checkout_session: session.id,
        amount_total: 0,
        currency: session.currency,
        merchant_wallet_address: merchantWallet.wallet_address,
        ...NO_TRANSACTION,
        payment_required: false,
      };
    }

    const subscribed =
      session.mode === 'subscription'
        ? await this.FindSubscribed(session, payerWallet)
        : null;
    if (session.mode === 'subscription' && !subscribed) {
      await this.AssertCanCollect(session, payerWallet);
    }
    const prepared = subscribed
      ? { ...subscribed, fee_sponsored: IsCheckoutFeeSponsored() }
      : await this.BuildSponsored(session, merchantWallet, (feeSponsored) =>
          session.mode === 'subscription'
            ? this.BuildSubscriptionTransaction(
                session,
                payerWallet,
                feeSponsored
              )
            : this.solana.BuildCheckoutPaymentTransaction(
                payerWallet,
                merchantWallet.wallet_address,
                Present(session.amount_total, 'The total of the session'),
                session.id,
                { feeSponsored }
              )
        );

    await this.MarkPaymentIntentRequiresConfirmation(session, payerWallet);

    return {
      object: 'checkout.payment_transaction',
      checkout_session: session.id,
      amount_total: Present(session.amount_total, 'The total of the session'),
      currency: session.currency,
      merchant_wallet_address: merchantWallet.wallet_address,
      ...prepared,
    };
  }

  /**
   * Builds the transaction of a checkout with its network costs paid by this
   * instance, or by the buyer when the platform has had its share of the day.
   */
  private async BuildSponsored(
    session: CheckoutSession,
    merchantWallet: ExternalWallet,
    Build: (feeSponsored: boolean) => Promise<CheckoutTransaction>
  ): Promise<
    Omit<CheckoutTransaction, 'cost_lamports'> & { fee_sponsored: boolean }
  > {
    const platform = session.platform_account;
    if (
      IsCheckoutFeeSponsored() &&
      (session.mode === 'subscription' ||
        (await this.feeSponsor.OpenReceivingAccount(
          platform,
          merchantWallet.wallet_address
        )))
    ) {
      const { cost_lamports, ...transaction } = await Build(true);
      if (await this.feeSponsor.Reserve(platform, cost_lamports)) {
        return { ...transaction, fee_sponsored: true };
      }
    }
    const { cost_lamports: _paidByBuyer, ...transaction } = await Build(false);
    return { ...transaction, fee_sponsored: false };
  }

  private RequirePlan(session: CheckoutSession): {
    price: Price;
    plan: string;
  } {
    const price = this.RequireRecurringCheckoutPrice(session);
    if (!price.subscription_plan_pda) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This subscription price has no on-chain plan. Recreate the price and try again.'
      );
    }
    return { price, plan: price.subscription_plan_pda };
  }

  /**
   * The subscription a wallet already has to the plan of a session: a prior
   * attempt likely landed on-chain while its confirmation failed.
   */
  private async FindSubscribed(session: CheckoutSession, payerWallet: string) {
    const existingPda = await this.solana.FindExistingSubscriptionDelegation(
      this.RequirePlan(session).plan,
      payerWallet
    );
    return (
      existingPda && {
        ...NO_TRANSACTION,
        already_subscribed: true,
        subscription_delegation_pda: existingPda,
      }
    );
  }

  /**
   * Refuses a subscription whose first payment could not be collected, before
   * anybody signs or pays for it. Nothing is due while a trial runs, but the
   * wallet needs the account that the payments after it are taken from.
   */
  private async AssertCanCollect(
    session: CheckoutSession,
    payerWallet: string
  ): Promise<void> {
    const { price, plan } = this.RequirePlan(session);
    const due = price.recurring?.trial_period_days
      ? 0
      : price.unit_amount ??
        Present(session.amount_total, 'The total of the session');
    const held = await this.solana.GetTokenAccountCents(payerWallet);
    if (held === null || held < due) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        due > 0
          ? `This wallet needs at least ${(due / 100).toFixed(
              2
            )} USDC for the first payment. Add USDC to it, then try again.`
          : 'This wallet has never held USDC. Add some USDC to it, then try again.'
      );
    }

    const destination = await this.solana.GetPlanDestination(plan);
    if (
      destination &&
      !(await this.feeSponsor.OpenReceivingAccount(
        session.platform_account,
        destination
      ))
    ) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'The wallet of this merchant cannot receive USDC yet. Contact the merchant.'
      );
    }
  }

  private async BuildSubscriptionTransaction(
    session: CheckoutSession,
    payerWallet: string,
    feeSponsored: boolean
  ): Promise<CheckoutTransaction> {
    const { price, plan } = this.RequirePlan(session);
    const initTx = await this.solana.BuildInitSubscriptionAuthorityTransaction(
      payerWallet,
      { feeSponsored }
    );
    if (initTx) {
      return {
        ...initTx,
        subscription_step: 'init_authority',
      };
    }

    return {
      ...(await this.solana.BuildSubscribeTransaction(
        payerWallet,
        price.id,
        plan,
        { feeSponsored }
      )),
      subscription_step: 'subscribe',
    };
  }

  /**
   * Verify a broadcast transaction on-chain and complete the checkout
   * session. For payment mode this verifies a USDC transfer; for
   * subscription mode it verifies the subscribe PDA, creates the off-chain
   * Subscription, and collects the first period (unless trialing).
   *
   * Fee-sponsored confirms may pass `signed_transaction` instead of
   * `signature`: the API validates the existing fee payer and customer
   * signatures before broadcasting.
   *
   * For subscription first-time wallets, pass `subscription_step: 'init_authority'`
   * after the init tx; the session stays open so the client can prepare subscribe.
   */
  async ConfirmPayment(
    urlSlug: string,
    signature: string | undefined,
    options?: {
      signed_transaction?: string;
      already_subscribed?: boolean;
      subscription_step?: 'init_authority' | 'subscribe';
    }
  ): Promise<CheckoutSession> {
    const session = await this.GetSessionOrThrow(urlSlug);

    // Idempotency: already completed (duplicate / overlapping confirms).
    if (session.status === 'complete') {
      if (
        session.mode === 'payment' &&
        session.amount_total &&
        signature &&
        session.payment_details?.transaction_signature === signature
      ) {
        await this.RecordPaymentOnLedger(
          session,
          session.amount_total,
          session.payment_details.payer_wallet,
          signature
        );
      }
      return this.SanitizeCheckoutSession(session);
    }

    this.AssertSessionPayable(session);

    if (session.mode === 'subscription' && options?.already_subscribed) {
      return this.ConfirmSubscriptionFromExistingOnChain(session);
    }

    if (IsFree(session) && !signature && !options?.signed_transaction) {
      await this.AssertMerchantTakesPayments(session);
      return this.CompleteFreeOrder(session);
    }

    let resolvedSignature = signature;
    if (
      options?.signed_transaction &&
      typeof options.signed_transaction === 'string'
    ) {
      try {
        const broadcast =
          await this.solana.ValidateAndBroadcastCheckoutTransaction(
            options.signed_transaction
          );
        resolvedSignature = broadcast.signature;
      } catch (error) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          error instanceof Error
            ? error.message
            : 'Failed to broadcast checkout transaction'
        );
      }
    }

    if (!resolvedSignature || typeof resolvedSignature !== 'string') {
      throw AppError.From(ERRORS.INVALID_REQUEST, 'signature is required');
    }

    if (
      session.mode === 'subscription' &&
      options?.subscription_step === 'init_authority'
    ) {
      return this.ConfirmSubscriptionAuthorityInit(session, resolvedSignature);
    }

    const existingSession =
      await this.checkoutSessionModule.GetCheckoutSessionByTransactionSignature(
        resolvedSignature
      );
    if (existingSession) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This transaction has already been used for another Checkout Session'
      );
    }

    if (session.mode === 'subscription') {
      return this.ConfirmSubscription(session, resolvedSignature);
    }

    return this.ConfirmOneTimePayment(session, resolvedSignature);
  }

  /**
   * Complete a checkout session as if the simulated wallet approved.
   * Simulated test mode only.
   */
  async CompleteSimulatedCheckout(
    urlSlug: string,
    payerWallet: string,
    customerDetails?: Omit<PrepareCheckoutPaymentInput, 'payer_wallet'>
  ): Promise<CheckoutSession> {
    const prepared = await this.PreparePayment(
      urlSlug,
      payerWallet,
      customerDetails
    );
    return this.ConfirmPayment(
      urlSlug,
      prepared.payment_required === false
        ? undefined
        : SimulatedSignature(prepared.checkout_session, payerWallet)
    );
  }

  /**
   * Land the SubscriptionAuthority init tx without completing checkout.
   * Client must prepare+confirm subscribe next.
   */
  private async ConfirmSubscriptionAuthorityInit(
    session: CheckoutSession,
    signature: string
  ): Promise<CheckoutSession> {
    const subscriberWallet = await this.ResolvePreparedSubscriberWallet(
      session
    );

    Logger.info('Confirming subscription authority init', {
      checkoutSessionId: session.id,
      signature,
      subscriberWallet,
    });

    try {
      await this.solana.WaitForSubscriptionAuthority(subscriberWallet);
    } catch (error) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        error instanceof Error
          ? error.message
          : 'Subscription authority init did not confirm on-chain'
      );
    }

    return this.SanitizeCheckoutSession(session);
  }

  /**
   * Keeps a transaction for the one session it pays. A transaction can be
   * found paying a second session only by looking, and of two requests that
   * look at the same moment both find nothing. Of two that write this, one
   * is refused.
   */
  private async ClaimTransaction(
    signature: string,
    sessionId: string
  ): Promise<void> {
    const claimed = await this.db.Insert(SETTLED, signature, {
      object: 'settled_transaction',
      settles: sessionId,
      created: Now(),
    });
    if (claimed) {
      return;
    }
    const settled = await this.db.Get<{ settles: string }>(SETTLED, signature);
    // The same session again is a request that is being made a second time.
    if (settled?.settles !== sessionId) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This transaction has already been used for another payment'
      );
    }
  }

  private async ConfirmOneTimePayment(
    session: CheckoutSession,
    signature: string
  ): Promise<CheckoutSession> {
    const merchantWallet = await this.ResolveMerchantWallet(
      session.platform_account
    );

    Logger.info('Verifying checkout payment transaction', {
      checkoutSessionId: session.id,
      signature,
    });

    await this.MarkPaymentIntentProcessing(session);

    const quotes = await this.discountModule.QuotedAmounts(session);
    const verification = await this.solana.VerifyCheckoutPayment(signature, {
      merchantWalletAddress: merchantWallet.wallet_address,
      amountInCents: Present(session.amount_total, 'The total of the session'),
      checkoutSessionId: session.id,
      ...(quotes.length > 0 && { quotes }),
    });

    if (!verification.verified) {
      const failureMessage =
        verification.failure_reason || 'Payment verification failed';
      const failedCharge = await this.CreateCheckoutCharge(session, {
        amount: Present(session.amount_total, 'The total of the session'),
        signature,
        payerAddress: verification.payer_address,
        outcome: 'failed',
        failureMessage,
      });
      await this.MarkPaymentIntentFailed(
        session,
        failureMessage,
        failedCharge?.id ?? null
      );
      throw AppError.From(ERRORS.INVALID_REQUEST, failureMessage);
    }

    await this.ClaimTransaction(signature, session.id);
    const settledSession = await this.SettlePrice(session, {
      amount: verification.amount_cents,
      at: verification.paid_at ?? Now(),
    });

    // The customer comes first, so that the charge and the payment intent
    // carry it. A payment that was verified has the address of its payer.
    const customer =
      this.ShouldCreateCheckoutCustomer(settledSession) &&
      verification.payer_address
        ? await this.EnsureCheckoutCustomer(
            settledSession,
            verification.payer_address
          )
        : ExpandableId(settledSession.customer);
    const paidSession = { ...settledSession, customer };

    // Stripe order: charge.succeeded → payment_intent.succeeded →
    // checkout.session.completed.
    const charge = await this.CreateCheckoutCharge(paidSession, {
      amount: verification.amount_cents,
      signature,
      payerAddress: verification.payer_address,
      outcome: 'succeeded',
    });

    await this.MarkPaymentIntentSucceeded(paidSession, {
      amountReceived: verification.amount_cents,
      latestCharge: charge?.id ?? null,
    });

    const completedSession =
      await this.checkoutSessionModule.CompleteCheckoutSession(session.id, {
        transaction_signature: signature,
        payer_wallet: verification.payer_address,
      });

    const paymentLink = ExpandableId(completedSession.payment_link);
    if (paymentLink) {
      await this.paymentLinkModule.RecordCompletedSession(paymentLink);
    }

    const balanceTransaction = await this.RecordPaymentOnLedger(
      completedSession,
      verification.amount_cents,
      verification.payer_address,
      signature
    );

    if (charge) {
      await this.chargeModule.AttachBalanceTransaction(
        charge.id,
        balanceTransaction.id
      );
    }

    Logger.info('Checkout session completed via payment', {
      checkoutSessionId: completedSession.id,
      signature,
      chargeId: charge?.id,
    });

    return this.SanitizeCheckoutSession(completedSession);
  }

  /**
   * Settles on what a payment was for before anything is made from it, so
   * that the charge, the payment intent and the balance are all of one
   * amount. A payment whose discount has run out since is a failed one.
   */
  private async SettlePrice(
    session: CheckoutSession,
    paid: { amount: number; at: number }
  ): Promise<CheckoutSession> {
    try {
      return await this.discountModule.Settle(session, paid);
    } catch (error) {
      if (error instanceof AppError) {
        await this.MarkPaymentIntentFailed(session, error.message);
      }
      throw error;
    }
  }

  /**
   * Completes a session that comes to nothing, as Stripe completes one: with
   * a customer, and without a payment intent, a charge or an entry in the
   * balance. One it was created with, before the discount, is cancelled.
   */
  private async CompleteFreeOrder(
    session: CheckoutSession
  ): Promise<CheckoutSession> {
    const settled = await this.discountModule.Settle(session, {
      amount: 0,
      at: Now(),
    });
    if (this.ShouldCreateCheckoutCustomer(settled)) {
      await this.EnsureCheckoutCustomer(settled, null);
    }

    const paymentIntentId = ExpandableId(settled.payment_intent);
    const paymentIntent =
      paymentIntentId &&
      (await this.paymentIntentModule.GetPaymentIntent(paymentIntentId));
    if (paymentIntent && paymentIntent.status !== 'canceled') {
      await this.paymentIntentModule.CancelPaymentIntent(paymentIntent.id);
    }

    const completed = await this.checkoutSessionModule.CompleteCheckoutSession(
      session.id,
      null
    );
    const paymentLink = ExpandableId(completed.payment_link);
    if (paymentLink) {
      await this.paymentLinkModule.RecordCompletedSession(paymentLink);
    }

    Logger.info('Checkout session completed with nothing to pay', {
      checkoutSessionId: completed.id,
    });
    return this.SanitizeCheckoutSession(completed);
  }

  private async ConfirmSubscription(
    session: CheckoutSession,
    signature: string
  ): Promise<CheckoutSession> {
    const price = this.RequireRecurringCheckoutPrice(session);
    if (!price.subscription_plan_pda) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This subscription price has no on-chain plan'
      );
    }

    const subscriberWallet = await this.ResolvePreparedSubscriberWallet(
      session
    );

    Logger.info('Verifying checkout subscribe transaction', {
      checkoutSessionId: session.id,
      signature,
    });

    const verification = await this.solana.VerifySubscribeTransaction(
      signature,
      {
        planPda: price.subscription_plan_pda,
        subscriberWallet,
      }
    );

    if (!verification.verified || !verification.subscription_delegation_pda) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        verification.failure_reason || 'Subscription verification failed'
      );
    }

    return this.FinalizeSubscriptionCheckout(session, {
      subscriberWallet,
      subscriptionDelegationPda: verification.subscription_delegation_pda,
      signature,
    });
  }

  /**
   * Complete checkout when the on-chain subscribe already exists (e.g. a prior
   * broadcast succeeded but confirm failed on a stale blockhash).
   */
  private async ConfirmSubscriptionFromExistingOnChain(
    session: CheckoutSession
  ): Promise<CheckoutSession> {
    const price = this.RequireRecurringCheckoutPrice(session);
    if (!price.subscription_plan_pda) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This subscription price has no on-chain plan'
      );
    }

    const subscriberWallet = await this.ResolvePreparedSubscriberWallet(
      session
    );
    // Looked up on-chain for this plan and wallet, never taken from the
    // request: what authorises collection has to be what is there.
    const delegationPda = await this.solana.FindExistingSubscriptionDelegation(
      price.subscription_plan_pda,
      subscriberWallet
    );

    if (!delegationPda) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'No on-chain subscription found for this wallet and plan'
      );
    }

    Logger.info('Completing checkout from existing on-chain subscription', {
      checkoutSessionId: session.id,
      subscriptionDelegationPda: delegationPda,
    });

    return this.FinalizeSubscriptionCheckout(session, {
      subscriberWallet,
      subscriptionDelegationPda: delegationPda,
      signature: `onchain:${delegationPda}`,
    });
  }

  /**
   * Refuses an on-chain authorisation that a subscription already has, or
   * had. One wallet authorises one subscription to a plan, so a second
   * checkout that rests on the same authorisation is not its owner's.
   */
  private async AssertDelegationBacksNoSubscription(
    subscriptionDelegationPda: string
  ): Promise<void> {
    const subscriptions = await this.db.Find<{ id: string }>(
      'Subscriptions',
      'subscription_delegation_pda',
      subscriptionDelegationPda
    );
    if (subscriptions.length > 0) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This wallet has already subscribed to this plan. Use another wallet.'
      );
    }
  }

  private async FinalizeSubscriptionCheckout(
    session: CheckoutSession,
    details: {
      subscriberWallet: string;
      subscriptionDelegationPda: string;
      signature: string;
    }
  ): Promise<CheckoutSession> {
    const price = this.RequireRecurringCheckoutPrice(session);
    if (!price.subscription_plan_pda) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This subscription price has no on-chain plan'
      );
    }

    const merchantWallet = await this.ResolveMerchantWallet(
      session.platform_account
    );
    const { subscriberWallet, subscriptionDelegationPda, signature } = details;

    await this.AssertDelegationBacksNoSubscription(subscriptionDelegationPda);

    const trialPeriodDays = price.recurring?.trial_period_days ?? null;
    const hasTrial = !!trialPeriodDays && trialPeriodDays > 0;
    let collectionSignature = signature;

    if (!hasTrial) {
      try {
        const collection = await this.solana.CollectSubscriptionPayment({
          subscriberWallet,
          planPda: price.subscription_plan_pda,
          subscriptionPda: subscriptionDelegationPda,
          destinationWallet: merchantWallet.wallet_address,
          OpenReceivingAccount: (wallet) =>
            this.feeSponsor.OpenReceivingAccount(
              session.platform_account,
              wallet
            ),
          amountCents:
            price.unit_amount ??
            Present(session.amount_total, 'The total of the session'),
        });
        // Nothing moved: the period of this authorisation was paid for
        // before, so it is not a payment for this checkout.
        if (collection.alreadyCollected) {
          throw new Error(
            'this period of the authorisation has already been collected'
          );
        }
        collectionSignature = collection.signature;
      } catch (error) {
        // Subscribe already landed — surface the collect error instead of
        // pretending checkout collected USDC (collectionSignature === signature).
        const message = error instanceof Error ? error.message : String(error);
        Logger.error('First-period subscription collect failed', {
          checkoutSessionId: session.id,
          error: message,
        });
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          `Subscription authorized on-chain, but the first payment could not be collected: ${message}`
        );
      }
    }

    const customerId = await this.EnsureCheckoutCustomer(
      session,
      subscriberWallet
    );

    const subscription = await this.subscriptionModule.CreateSubscription(
      session.platform_account,
      {
        customer: customerId,
        items: [
          {
            price: price.id,
            quantity: session.line_items?.data?.[0]?.quantity ?? 1,
          },
        ],
        ...(hasTrial && trialPeriodDays
          ? { trial_period_days: trialPeriodDays }
          : {}),
        default_payment_method: subscriberWallet,
        metadata: {
          checkout_session: session.id,
          wallet_address: subscriberWallet,
        },
      },
      {
        settlementSignature: !hasTrial ? collectionSignature : undefined,
      }
    );

    await this.subscriptionModule.SetSubscriptionDelegationPda(
      subscription.id,
      subscriptionDelegationPda
    );

    const completedSession =
      await this.checkoutSessionModule.CompleteCheckoutSession(
        session.id,
        {
          transaction_signature: signature,
          payer_wallet: subscriberWallet,
        },
        {
          subscription: subscription.id,
          invoice: ExpandableId(subscription.latest_invoice),
        }
      );

    const paymentLink = ExpandableId(completedSession.payment_link);
    if (paymentLink) {
      await this.paymentLinkModule.RecordCompletedSession(paymentLink);
    }

    Logger.info('Checkout session completed via subscription', {
      checkoutSessionId: completedSession.id,
      subscriptionId: subscription.id,
      signature,
      collectionSignature,
    });

    return this.SanitizeCheckoutSession(completedSession);
  }

  private async ResolvePreparedSubscriberWallet(
    session: CheckoutSession
  ): Promise<string> {
    if (session.payment_details?.payer_wallet) {
      return session.payment_details.payer_wallet;
    }

    const paymentIntentId = ExpandableId(session.payment_intent);
    if (paymentIntentId) {
      const paymentIntent = await this.paymentIntentModule.GetPaymentIntent(
        paymentIntentId
      );
      if (paymentIntent?.payment_method) {
        return paymentIntent.payment_method;
      }
    }

    throw AppError.From(
      ERRORS.INVALID_REQUEST,
      'Missing subscriber wallet for this Checkout Session. Call prepare again.'
    );
  }

  private ShouldCreateCheckoutCustomer(session: CheckoutSession): boolean {
    if (session.customer) return false;
    if (session.mode === 'subscription') return true;
    return (
      session.customer_creation === 'always' ||
      session.customer_creation === 'if_required'
    );
  }

  private async EnsureCheckoutCustomer(
    session: CheckoutSession,
    payerWallet: string | null
  ): Promise<string> {
    const customerId = ExpandableId(session.customer);
    if (customerId) return customerId;
    const details = session.customer_details;
    const email = session.customer_email ?? details?.email ?? undefined;
    const individualName = details?.individual_name ?? undefined;
    const businessName = details?.business_name ?? undefined;
    const name = details?.name ?? individualName ?? businessName ?? undefined;
    const phone = details?.phone ?? undefined;
    const address = ToCreateCustomerAddress(details?.address);
    const shippingDetails = session.collected_information?.shipping_details;
    const shippingAddress = ToCreateCustomerAddress(shippingDetails?.address);
    const shipping =
      shippingDetails?.name && shippingAddress
        ? {
            name: shippingDetails.name,
            address: shippingAddress,
            ...(phone ? { phone } : {}),
          }
        : undefined;
    const customFieldMetadata: Record<string, string> = {};
    for (const field of session.custom_fields ?? []) {
      const value =
        field.text?.value ??
        field.numeric?.value ??
        field.dropdown?.value ??
        null;
      if (!value?.trim()) continue;
      customFieldMetadata[`custom_field_${field.key}`] = value.trim();
    }

    const customer = await this.customerModule.CreateCustomer(
      session.platform_account,
      {
        email,
        name,
        individual_name: individualName ?? undefined,
        business_name: businessName ?? undefined,
        phone,
        address,
        shipping,
        description: ['Checkout customer', payerWallet]
          .filter(Boolean)
          .join(' '),
        metadata: {
          ...(payerWallet && { wallet_address: payerWallet }),
          checkout_session: session.id,
          ...customFieldMetadata,
        },
      },
      details?.tax_ids ?? []
    );

    await this.db.Update<CheckoutSession>('CheckoutSessions', session.id, {
      customer: customer.id,
    });

    return customer.id;
  }

  private RequireRecurringCheckoutPrice(session: CheckoutSession): Price {
    const lineItems = session.line_items?.data ?? [];
    if (lineItems.length !== 1) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Subscription checkout currently supports exactly one line item'
      );
    }

    const price = lineItems[0]?.price;
    if (!price || typeof price === 'string') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Subscription checkout requires an expanded recurring price'
      );
    }

    if (price.type !== 'recurring' || !price.recurring) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Subscription checkout requires a recurring price'
      );
    }

    return price;
  }

  /**
   * Record a completed checkout payment on the merchant's internal ledger:
   * creates a 'payment' balance transaction sourced from the session's
   * charge and credits the merchant's available balance, atomically.
   *
   * Mirrors the pattern used by TopUpModule.CreateFromDeposit: the funds are
   * already confirmed on-chain, so the balance transaction is immediately
   * available.
   *
   * Idempotent: if a payment balance transaction already exists for this
   * session, it is returned without crediting the balance again.
   */
  private async RecordPaymentOnLedger(
    session: CheckoutSession,
    amountCents: number,
    payerWallet: string | null,
    signature: string
  ): Promise<BalanceTransaction> {
    const paymentIntentId = ExpandableId(session.payment_intent);
    const charges =
      paymentIntentId && this.chargeModule
        ? await this.chargeModule.ListByPaymentIntent(paymentIntentId)
        : [];
    const sources = [session.id, ...charges.map((charge) => charge.id)];
    const existing = await this.balanceTransactionModule.FindPayment(sources);
    if (existing) return existing;

    // A session is paid once, so one of its charges succeeded.
    const charge = charges.find((each) => each.status === 'succeeded');

    const merchantAccountId = session.platform_account;
    const timestamp = Now();

    const posting: Posting = {
      amount: amountCents,
      currency: session.currency ?? 'usdc',
      account: merchantAccountId,
      platformAccountId: merchantAccountId,
      type: 'payment',
      source: charge?.id ?? session.id,
      description: `Payment for Checkout Session ${session.id}`,
      metadata: {
        blockchain_tx: signature,
        network: 'solana',
        sender_address: payerWallet ?? '',
        explorer_url: SolanaExplorerUrl('tx', signature),
      },
      status: 'available',
      available_on: timestamp,
    };

    // The merchant may not have a ledger balance yet (e.g. fresh setup)
    await this.balanceModule.EnsureBalance(merchantAccountId);

    let balanceTransaction: BalanceTransaction;
    try {
      balanceTransaction = await this.db.RunTransaction(
        async (mongoSession: ClientSession) => {
          const posted = await this.balanceModule.Post(posting, mongoSession);
          // A session is put on the ledger once. A second request for the
          // same session is refused here, and its transaction ends.
          await this.db.Insert(
            SETTLED,
            `ledger:${session.id}`,
            {
              object: 'settled_transaction',
              settles: posted.id,
              created: timestamp,
            },
            mongoSession
          );
          return posted;
        }
      );
    } catch (error) {
      const recorded = IsDuplicateKey(error)
        ? await this.balanceTransactionModule.FindPayment(sources)
        : null;
      if (!recorded) {
        throw error;
      }
      return recorded;
    }

    Logger.info('Recorded checkout payment on ledger', {
      checkoutSessionId: session.id,
      balanceTransactionId: balanceTransaction.id,
      amountCents,
    });

    return balanceTransaction;
  }

  /**
   * Strips platform-internal fields before serving a session to an
   * unauthenticated customer.
   */
  private SanitizeCheckoutSession(session: CheckoutSession): CheckoutSession {
    return {
      ...session,
      metadata: null,
      line_items: session.line_items
        ? {
            ...session.line_items,
            data: session.line_items.data.map((item) => ({
              ...item,
              metadata: {},
            })),
          }
        : null,
    };
  }

  private async GetSessionOrThrow(urlSlug: string): Promise<CheckoutSession> {
    const session =
      await this.checkoutSessionModule.GetCheckoutSessionByUrlSlug(urlSlug);

    if (!session) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }

    return session;
  }

  /**
   * Resolve the merchant's receiving wallet for a checkout session: the
   * platform account's default external wallet.
   */
  private async ResolveMerchantWallet(
    platformAccountId: string
  ): Promise<ExternalWallet> {
    const merchantWallet = await this.externalWalletModule.GetDefaultWallet(
      platformAccountId
    );

    if (!merchantWallet) {
      throw AppError.From(
        ERRORS.NO_WALLET_CONFIGURED,
        'The merchant has no wallet configured to receive payments'
      );
    }

    return merchantWallet;
  }

  /**
   * Refuses to start a payment to a platform that its operator has disabled.
   * One that was signed before is still confirmed: the buyer has paid it.
   */
  private async AssertMerchantTakesPayments(
    session: CheckoutSession
  ): Promise<void> {
    AssertTakesPayments(
      await this.accountModule.GetAccount(session.platform_account)
    );
  }

  /**
   * Ensure a checkout session can accept a payment: it must be open, unpaid,
   * and not past its expiry time.
   */
  private AssertSessionPayable(session: CheckoutSession): void {
    if (session.status !== 'open' || session.payment_status !== 'unpaid') {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This Checkout Session is no longer accepting payments'
      );
    }

    if (session.expires_at && session.expires_at < Now()) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This Checkout Session has expired'
      );
    }

    if (session.amount_total === null) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This Checkout Session has no amount due'
      );
    }
  }

  /**
   * Enforce required collection fields configured on the session (name,
   * phone, address, tax ID, custom fields, terms) before building a payment.
   */
  private AssertCollectedCustomerDetails(
    session: CheckoutSession,
    details?: Omit<PrepareCheckoutPaymentInput, 'payer_wallet'>
  ): void {
    const Require = (condition: boolean, message: string): void => {
      if (condition) {
        throw AppError.From(ERRORS.INVALID_REQUEST, message);
      }
    };

    Require(!details?.email?.trim(), 'Email is required');

    const individual = session.name_collection?.individual;
    Require(
      !!individual?.enabled && !individual.optional && !details?.name?.trim(),
      'Name is required'
    );

    const business = session.name_collection?.business;
    Require(
      !!business?.enabled &&
        !business.optional &&
        !details?.business_name?.trim(),
      'Business name is required'
    );

    Require(
      !!session.phone_number_collection?.enabled && !details?.phone?.trim(),
      'Phone number is required'
    );

    const AssertAddress = (
      required: boolean,
      address:
        | {
            line1?: string;
            city?: string;
            postal_code?: string;
            country?: string;
          }
        | undefined,
      label: string
    ): void => {
      Require(
        required && !address?.line1?.trim(),
        `${label} line 1 is required`
      );
      Require(required && !address?.city?.trim(), `${label} city is required`);
      Require(
        required && !address?.postal_code?.trim(),
        `${label} postal code is required`
      );
      Require(
        required && !address?.country?.trim(),
        `${label} country is required`
      );
    };

    AssertAddress(
      session.billing_address_collection === 'required',
      details?.address,
      'Billing address'
    );
    AssertAddress(
      !!session.shipping_address_collection,
      details?.shipping_address,
      'Shipping address'
    );
    Require(
      !!session.shipping_address_collection &&
        !details?.shipping_address?.name?.trim(),
      'Shipping name is required'
    );

    Require(
      !!session.tax_id_collection?.enabled &&
        session.tax_id_collection.required === 'if_supported' &&
        !details?.tax_id?.trim(),
      'Tax ID is required'
    );

    Require(
      session.consent_collection?.terms_of_service === 'required' &&
        !details?.terms_of_service_accepted,
      'Terms of service must be accepted'
    );

    for (const field of session.custom_fields ?? []) {
      if (field.optional) continue;
      const value = details?.custom_fields?.find(
        (entry) => entry.key === field.key
      )?.value;
      Require(!value?.trim(), `${field.label.custom ?? field.key} is required`);
    }
  }

  private async MarkPaymentIntentRequiresConfirmation(
    session: CheckoutSession,
    payerWallet: string
  ): Promise<void> {
    // Persist payer wallet on the open session so subscription confirm can
    // resolve the subscriber without relying on a PaymentIntent.
    await this.db.Update<CheckoutSession>('CheckoutSessions', session.id, {
      payment_details: {
        transaction_signature:
          session.payment_details?.transaction_signature ?? null,
        payer_wallet: payerWallet,
      },
    });

    const paymentIntentId = ExpandableId(session.payment_intent);
    if (!paymentIntentId) return;

    // Until crypto PaymentMethods exist, store the payer wallet address as
    // the payment_method stand-in so the PI reflects that details were
    // collected (Stripe: attach PM → requires_confirmation).
    await this.paymentIntentModule.MarkRequiresConfirmation(paymentIntentId, {
      paymentMethod: payerWallet,
    });
  }

  private async MarkPaymentIntentProcessing(
    session: CheckoutSession
  ): Promise<void> {
    const paymentIntentId = ExpandableId(session.payment_intent);
    if (!paymentIntentId) return;
    await this.paymentIntentModule.MarkProcessing(paymentIntentId);
  }

  private async MarkPaymentIntentSucceeded(
    session: CheckoutSession,
    details: { amountReceived: number; latestCharge: string | null }
  ): Promise<void> {
    const paymentIntentId = ExpandableId(session.payment_intent);
    if (!paymentIntentId) return;

    await this.paymentIntentModule.MarkSucceeded(paymentIntentId, {
      amount: Present(session.amount_total, 'The total of the session'),
      amountReceived: details.amountReceived,
      latestCharge: details.latestCharge,
      customer: ExpandableId(session.customer),
    });
  }

  private async MarkPaymentIntentFailed(
    session: CheckoutSession,
    message: string,
    chargeId: string | null = null
  ): Promise<void> {
    const paymentIntentId = ExpandableId(session.payment_intent);
    if (!paymentIntentId) return;

    await this.paymentIntentModule.MarkPaymentFailed(paymentIntentId, {
      advice_code: null,
      charge: chargeId,
      code: 'payment_intent_payment_attempt_failed',
      decline_code: null,
      doc_url: null,
      message,
      network_advice_code: null,
      network_decline_code: null,
      param: null,
      payment_method: null,
      payment_method_type: 'crypto',
      source: null,
      type: 'invalid_request_error',
    });
  }

  /**
   * Create the Charge that Stripe would create when a PaymentIntent is
   * confirmed. No-ops when ChargeModule or a linked PaymentIntent is absent.
   */
  private async CreateCheckoutCharge(
    session: CheckoutSession,
    details: {
      amount: number;
      signature: string;
      payerAddress: string | null;
      outcome: 'succeeded' | 'failed';
      failureMessage?: string;
    }
  ): Promise<Charge | null> {
    const paymentIntentId = ExpandableId(session.payment_intent);
    if (!paymentIntentId) return null;

    const paymentIntent = this.paymentIntentModule
      ? await this.paymentIntentModule.GetPaymentIntent(paymentIntentId)
      : null;

    return this.chargeModule.CreateFromPaymentAttempt(
      session.platform_account,
      {
        amount: details.amount,
        currency: session.currency ?? 'usdc',
        payment_intent: paymentIntentId,
        payment_method:
          paymentIntent?.payment_method ?? details.payerAddress ?? null,
        customer: ExpandableId(session.customer),
        description: paymentIntent?.description ?? session.id,
        metadata: paymentIntent?.metadata ?? {},
        receipt_email:
          paymentIntent?.receipt_email ?? session.customer_email ?? null,
        // As on Stripe, the fee is at most what was paid.
        application_fee_amount:
          paymentIntent?.application_fee_amount != null
            ? Math.min(paymentIntent.application_fee_amount, details.amount)
            : null,
        transfer_data: paymentIntent?.transfer_data
          ? {
              amount: paymentIntent.transfer_data.amount,
              destination: IdOf(paymentIntent.transfer_data.destination),
            }
          : null,
        transfer_group: paymentIntent?.transfer_group ?? null,
        crypto: {
          buyer_address: details.payerAddress,
          transaction_hash: details.signature,
        },
        outcome: details.outcome,
        failure_code:
          details.outcome === 'failed'
            ? 'payment_intent_payment_attempt_failed'
            : null,
        failure_message: details.failureMessage ?? null,
      }
    );
  }
}
