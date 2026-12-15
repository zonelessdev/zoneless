import { computed, inject, signal } from '@angular/core';
import type { Charge, Refund, RefundReason } from '@zoneless/shared-types';
import { BalanceService, RefundService } from '../../../../data';
import {
  CentsToDecimal,
  FormatMoney,
  IdOf,
  ParseMoney,
  RunAction,
} from '../../../../utils';
import { PlatformSigner } from '../../util/platform-signer';
import { AmountLeft } from '../../util/payment-status';

/** Why a person refunds a payment. `other` asks them to say why in a note. */
export type RefundChoice = RefundReason | 'other' | '';

/** The fee of a transaction, and the SOL that Solana has a wallet keep. */
const MIN_WALLET_SOL = 0.0004;

/**
 * The dialog that refunds a payment, or sends a refund that waits to be
 * signed. It creates the refund, has the platform sign its transaction, and
 * sends it. A refund that it created and that was never sent is cancelled when
 * it closes, so that no amount is held back for a refund nobody finished.
 */
export class RefundDialog {
  private readonly refundService = inject(RefundService);
  private readonly balanceService = inject(BalanceService);
  private readonly charge = signal<Charge | null>(null);
  private createdHere = false;

  readonly signer = new PlatformSigner();
  readonly open = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly amount = signal('');
  readonly reason = signal<RefundChoice>('');
  readonly note = signal('');

  /** The refund that is sent, once there is one. */
  readonly refund = signal<Refund | null>(null);

  /** How much of the payment is left to refund, in cents. */
  readonly left = computed(() => AmountLeft(this.charge()));
  readonly wallet = computed(
    () =>
      this.refund()?.destination_details.crypto.wallet_address ??
      this.charge()?.payment_method_details?.crypto?.buyer_address ??
      ''
  );
  /** Whether the refund was sent and the network has not answered yet. */
  readonly isPending = computed(() => this.refund()?.status === 'pending');

  readonly canSubmit = computed(() => {
    const refund = this.refund();
    if (refund) {
      const isOpen = ['requires_action', 'pending'].includes(refund.status);
      return isOpen && this.signer.ready();
    }
    const amount = ParseMoney(this.amount());
    const hasReason =
      this.reason() === 'other' ? !!this.note().trim() : !!this.reason();
    return (
      amount > 0 && amount <= this.left() && hasReason && this.signer.ready()
    );
  });

  readonly submitLabel = computed(() => {
    if (this.isPending()) return 'Check again';
    const amount = this.refund()?.amount ?? ParseMoney(this.amount());
    return amount > 0 ? `Refund ${FormatMoney(amount)}` : 'Refund';
  });

  /** `changed` is called with the ID of the payment whose refunds changed. */
  constructor(private readonly changed: (paymentIntentId: string) => void) {}

  /** Opens the dialog to refund a payment, in full unless it is changed. */
  async Open(charge: Charge): Promise<void> {
    this.charge.set(charge);
    this.refund.set(null);
    this.amount.set(CentsToDecimal(this.left()));
    await this.Show();
  }

  /** Opens the dialog to send a refund that waits to be signed. */
  async OpenWaiting(refund: Refund): Promise<void> {
    this.charge.set(null);
    this.refund.set(refund);
    this.amount.set(CentsToDecimal(refund.amount));
    await this.Show();
  }

  async Close(): Promise<void> {
    const refund = this.refund();
    if (refund && this.createdHere && refund.status === 'requires_action') {
      await RunAction(this.loading, this.error, async () => {
        this.refund.set(await this.refundService.CancelRefund(refund.id));
      });
      this.Changed(refund);
      // It stays open if the refund could not be cancelled, to say so.
      if (this.error()) {
        this.createdHere = false;
        return;
      }
    }
    this.open.set(false);
    this.signer.Reset();
  }

  async Confirm(): Promise<void> {
    if (!this.canSubmit()) return;
    await RunAction(this.loading, this.error, async () => {
      const { status, failure_message } = await this.Send(
        this.refund() ?? (await this.Create())
      );
      if (status === 'succeeded') {
        this.open.set(false);
        this.signer.Reset();
      } else if (status === 'failed') {
        throw new Error(
          `The refund failed, and its amount is back on your balance. ${
            failure_message ?? ''
          }`.trim()
        );
      }
    });
    const refund = this.refund();
    if (refund) this.Changed(refund);
  }

  private async Show(): Promise<void> {
    this.createdHere = false;
    this.reason.set('');
    this.note.set('');
    this.error.set('');
    this.open.set(true);
    await RunAction(this.loading, this.error, () => this.signer.Load());
  }

  private async Create(): Promise<Refund> {
    const charge = this.charge();
    if (!charge) throw new Error('There is no payment to refund.');
    await this.AssertCanPayFee();
    const reason = this.reason();
    const refund = await this.refundService.CreateRefund({
      charge: charge.id,
      amount: ParseMoney(this.amount()),
      // `other` is not a reason the API has, so the note stands in for it.
      ...(reason === 'other'
        ? { metadata: { note: this.note().trim() } }
        : reason && { reason }),
    });
    this.createdHere = true;
    this.refund.set(refund);
    return refund;
  }

  /**
   * Refuses to create a refund that the wallet has too little SOL to send,
   * since creating it already tells the platform's webhooks of it.
   */
  private async AssertCanPayFee(): Promise<void> {
    if (this.signer.simulated()) return;
    const { wallet_sol, wallet_address } =
      await this.balanceService.GetBalanceDetails();
    if (wallet_sol < MIN_WALLET_SOL) {
      throw new Error(
        `Your platform's wallet has too little SOL to pay the network fee. Send 0.01 SOL to ${wallet_address}, then try again.`
      );
    }
  }

  /**
   * Signs the refund's transaction and sends it. One that was sent already is
   * sent again as it was, which is how to find out what became of it.
   */
  private async Send(refund: Refund) {
    const refunds = [refund.id];
    let signed_transaction = this.signer.signed();
    if (!signed_transaction) {
      const { unsigned_transaction } =
        await this.refundService.BuildRefundsBatch({ refunds });
      signed_transaction = await this.signer.Sign(unsigned_transaction);
    }

    try {
      const sent = await this.refundService.BroadcastRefundsBatch({
        refunds,
        signed_transaction,
      });
      this.refund.set(sent.refunds[0]);
      return sent;
    } catch (error) {
      await this.ReadAgain(refund.id);
      throw error;
    }
  }

  /** Finds out whether a refund whose broadcast was not answered was sent. */
  private async ReadAgain(refundId: string): Promise<void> {
    try {
      const refund = await this.refundService.GetRefund(refundId);
      this.refund.set(refund);
      // It was not sent, and by now its transaction may be too old to be.
      if (refund.status === 'requires_action') this.signer.Forget();
    } catch {
      // Nothing is known, so the same transaction is sent again.
    }
  }

  private Changed({ payment_intent }: Refund): void {
    if (payment_intent) {
      this.changed(IdOf(payment_intent));
    }
  }
}
