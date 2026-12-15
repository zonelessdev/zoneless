import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  WritableSignal,
  OnInit,
  OnDestroy,
  computed,
} from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import type {
  Charge,
  ChargePaymentMethodDetailsCrypto,
  CheckoutSession,
  Customer,
  PaymentIntent,
  Refund,
} from '@zoneless/shared-types';
import {
  ChargeService,
  CheckoutSessionService,
  PaymentIntentService,
  RefundService,
} from '../../../../../data';
import { PaymentIntentActionsService } from '../../services/payment-intent-actions.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PaymentIntentActionsHostComponent } from '../../components/payment-intent-actions-host/payment-intent-actions-host.component';
import { CheckoutSummaryComponent } from '../../components/checkout-summary/checkout-summary.component';
import { PaymentRefundsComponent } from '../../components/payment-refunds/payment-refunds.component';
import { AmountLeft, PaymentStatus } from '../../../util/payment-status';
import {
  CopyTextComponent,
  StatusChipComponent,
  MoneyPipe,
} from '../../../../../shared';
import {
  EventsListComponent,
  MetadataSectionComponent,
} from '../../../components';
import { MetaService } from '../../../../../core';
import { Subscription } from 'rxjs';
import { IdOf, FormatMoney } from '../../../../../utils';

interface TimelineEvent {
  title: string;
  timestamp: number;
  active: boolean;
}

const REFUND_EVENTS: Record<Refund['status'], string> = {
  requires_action: 'is waiting to be signed',
  pending: 'is being sent',
  succeeded: 'succeeded',
  failed: 'failed',
  canceled: 'was canceled',
};

const RefundEvent = ({ amount, status, created }: Refund) => ({
  title: `${FormatMoney(amount)} refund ${REFUND_EVENTS[status]}`,
  timestamp: created * 1000,
});

@Component({
  selector: 'app-payment-intent-detail',
  imports: [
    PaymentIntentActionsHostComponent,
    CheckoutSummaryComponent,
    PaymentRefundsComponent,
    MoneyPipe,
    DatePipe,
    TitleCasePipe,
    EventsListComponent,
    MetadataSectionComponent,
    CopyTextComponent,
    StatusChipComponent,
    RouterLink,
  ],
  templateUrl: './payment-intent-detail.component.html',
  styleUrl: './payment-intent-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentIntentDetailComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly paymentIntentService = inject(PaymentIntentService);
  private readonly chargeService = inject(ChargeService);
  private readonly refundService = inject(RefundService);
  private readonly checkoutSessionService = inject(CheckoutSessionService);
  private readonly metaService = inject(MetaService);
  readonly actions = inject(PaymentIntentActionsService);
  readonly IdOf = IdOf;
  readonly PaymentStatus = PaymentStatus;

  paymentIntent: WritableSignal<PaymentIntent | null> = signal(null);
  charge: WritableSignal<Charge | null> = signal(null);
  refunds: WritableSignal<Refund[]> = signal([]);
  checkoutSession: WritableSignal<CheckoutSession | null> = signal(null);
  loading: WritableSignal<boolean> = signal(false);

  readonly canRefund = computed(() => AmountLeft(this.charge()) > 0);

  readonly customer = computed(() => {
    const customer = this.paymentIntent()?.customer;
    if (customer && typeof customer === 'object') {
      return customer as Customer;
    }
    return null;
  });

  readonly customerId = computed(() => {
    const customer = this.paymentIntent()?.customer;
    if (!customer) return null;
    if (typeof customer === 'string') return customer;
    return customer.id;
  });

  readonly cryptoDetails = computed(
    (): ChargePaymentMethodDetailsCrypto | null => {
      return this.charge()?.payment_method_details?.crypto ?? null;
    }
  );

  readonly feeAmount = computed(() => {
    const pi = this.paymentIntent();
    const charge = this.charge();
    return charge?.application_fee_amount ?? pi?.application_fee_amount ?? null;
  });

  readonly netAmount = computed(() => {
    const pi = this.paymentIntent();
    if (!pi) return 0;
    const fee = this.feeAmount() ?? 0;
    const refunded = this.charge()?.amount_refunded ?? 0;
    return (pi.amount_received || pi.amount) - fee - refunded;
  });

  readonly timelineEvents = computed((): TimelineEvent[] => {
    const pi = this.paymentIntent();
    if (!pi) return [];
    return [
      ...this.refunds().map(RefundEvent),
      ...this.BuildTimeline(pi, this.charge()),
    ].map((event, index) => ({ ...event, active: index === 0 }));
  });

  private sub?: Subscription;

  async ngOnInit(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('paymentIntentId');
    if (!id) return;
    void this.LoadCheckoutSession(id);
    await this.LoadPaymentIntent(id);
    this.metaService.SetMetaTitle(this.GetMetaTitle());
    this.sub = this.actions.events$.subscribe((event) => {
      if (event.type === 'updated' && event.paymentIntentId === id) {
        void this.LoadPaymentIntent(id);
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private async LoadPaymentIntent(id: string): Promise<void> {
    this.loading.set(true);
    try {
      const paymentIntent = await this.paymentIntentService.GetPaymentIntent(
        id
      );
      this.paymentIntent.set(paymentIntent);

      const { latest_charge: latestCharge } = paymentIntent;
      if (latestCharge) {
        try {
          const [charge, refunds] = await Promise.all([
            this.chargeService.GetCharge(IdOf(latestCharge)),
            this.refundService.ListRefunds(id),
          ]);
          this.charge.set(charge);
          this.refunds.set(refunds);
        } catch (error) {
          console.error('Failed to load charge:', error);
          this.charge.set(null);
        }
      } else {
        this.charge.set(null);
      }
    } finally {
      this.loading.set(false);
    }
  }

  /** What was bought does not change with the payment, so it is loaded once. */
  private async LoadCheckoutSession(id: string): Promise<void> {
    try {
      this.checkoutSession.set(
        await this.checkoutSessionService.FindForPayment(id)
      );
    } catch (error) {
      console.error('Failed to load checkout session:', error);
    }
  }

  private GetMetaTitle(): string {
    const pi = this.paymentIntent();
    if (!pi) return 'Payment';
    return `${FormatMoney(pi.amount)} ${pi.currency.toUpperCase()}`;
  }

  OnRefund(): void {
    const charge = this.charge();
    if (charge) void this.actions.refund.Open(charge);
  }

  OnEditMetadata(): void {
    const pi = this.paymentIntent();
    if (pi) this.actions.metadata.Open(pi);
  }

  FormatCurrency(currency: string | null | undefined): string {
    return (currency ?? 'usdc').toUpperCase();
  }

  ShortenAddress(address: string | null | undefined): string {
    if (!address) return '—';
    if (address.length <= 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  FormatPaymentMethodType(type: string): string {
    if (type === 'crypto') return 'Crypto';
    return type
      .split('_')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  FormatRiskLevel(riskLevel: string | null | undefined): string {
    if (!riskLevel) return 'not_assessed';
    return riskLevel;
  }

  GetChargedToLabel(): string | null {
    const crypto = this.cryptoDetails();
    if (crypto?.buyer_address) {
      return this.ShortenAddress(crypto.buyer_address);
    }
    const customer = this.customer();
    if (customer) {
      return customer.name ?? customer.email ?? customer.id;
    }
    return this.customerId();
  }

  GetExplorerUrl(txHash: string | null | undefined): string | null {
    if (!txHash || txHash.startsWith('sim_')) return null;
    const livemode = this.paymentIntent()?.livemode;
    const clusterParam = livemode === false ? '?cluster=devnet' : '';
    return `https://explorer.solana.com/tx/${txHash}${clusterParam}`;
  }

  OnViewOnBlockchain(): void {
    const url = this.GetExplorerUrl(this.cryptoDetails()?.transaction_hash);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  private BuildTimeline(
    pi: PaymentIntent,
    charge: Charge | null
  ): Omit<TimelineEvent, 'active'>[] {
    const events: Omit<TimelineEvent, 'active'>[] = [];
    const startedAt = pi.created * 1000;
    const completedAt =
      (charge?.created ?? pi.canceled_at ?? pi.created) * 1000;

    if (pi.status === 'succeeded') {
      events.push({
        title: 'Payment succeeded',
        timestamp: completedAt,
      });
    } else if (pi.status === 'canceled') {
      events.push({
        title: 'Payment canceled',
        timestamp: completedAt,
      });
    } else if (pi.status === 'processing') {
      events.push({
        title: 'Payment processing',
        timestamp: completedAt,
      });
    } else if (pi.last_payment_error) {
      events.push({
        title: 'Payment failed',
        timestamp: completedAt,
      });
    } else if (pi.status === 'requires_action') {
      events.push({
        title: 'Requires action',
        timestamp: completedAt,
      });
    } else if (pi.status === 'requires_capture') {
      events.push({
        title: 'Requires capture',
        timestamp: completedAt,
      });
    } else if (pi.status === 'requires_confirmation') {
      events.push({
        title: 'Requires confirmation',
        timestamp: completedAt,
      });
    } else if (pi.status === 'requires_payment_method') {
      events.push({
        title: 'Requires payment method',
        timestamp: completedAt,
      });
    }

    events.push({
      title: 'Payment started',
      timestamp: startedAt,
    });

    return events;
  }
}
