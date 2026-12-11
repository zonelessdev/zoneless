import { inject, Injectable } from '@angular/core';
import type { Subscription } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { SubscriptionService } from '../../../../data';
import type { PopupMenuAction } from '../../../../shared';
import type { SubscriptionCancelMode } from '../components/subscription-cancel-modal/subscription-cancel-modal.component';
import { IsSubscriptionCancelingAtPeriodEnd } from '../util/subscription-display';
import { DialogAction, MetadataEdit } from '../../util/actions';

export type SubscriptionActionEvent =
  | { type: 'updated'; subscription: Subscription }
  | { type: 'canceled'; subscription: Subscription };

@Injectable()
export class SubscriptionActionsService {
  private readonly subscriptionService = inject(SubscriptionService);

  readonly events$ = new Subject<SubscriptionActionEvent>();

  readonly metadata = new MetadataEdit<Subscription>(
    async (target, metadata) => {
      const subscription = await this.subscriptionService.UpdateSubscription(
        target.id,
        { metadata }
      );
      this.events$.next({ type: 'updated', subscription });
    }
  );

  readonly cancel = new DialogAction<Subscription, SubscriptionCancelMode>(
    async (target, mode) => {
      const subscription =
        mode === 'immediately'
          ? await this.subscriptionService.CancelSubscription(target.id)
          : await this.subscriptionService.UpdateSubscription(target.id, {
              cancel_at_period_end: true,
            });
      this.events$.next({
        type: mode === 'immediately' ? 'canceled' : 'updated',
        subscription,
      });
    }
  );

  GetMenuActions(): PopupMenuAction[] {
    return [
      {
        title: 'Copy subscription ID',
        action: (item: Subscription) => this.CopySubscriptionId(item),
      },
      {
        title: 'Cancel subscription',
        destructive: true,
        action: (item: Subscription) => this.cancel.Open(item),
        hidden: (item: Subscription) =>
          item.status === 'canceled' ||
          IsSubscriptionCancelingAtPeriodEnd(item),
      },
      {
        title: "Don't cancel",
        action: (item: Subscription) => {
          void this.UnscheduleCancel(item);
        },
        hidden: (item: Subscription) =>
          !IsSubscriptionCancelingAtPeriodEnd(item),
      },
      {
        title: 'Cancel now',
        destructive: true,
        action: (item: Subscription) => this.cancel.Open(item),
        hidden: (item: Subscription) =>
          !IsSubscriptionCancelingAtPeriodEnd(item),
      },
    ];
  }

  async UnscheduleCancel(subscription: Subscription): Promise<void> {
    const updated = await this.subscriptionService.UpdateSubscription(
      subscription.id,
      { cancel_at_period_end: false }
    );
    this.events$.next({ type: 'updated', subscription: updated });
  }

  CopySubscriptionId(subscription: Subscription): void {
    void navigator.clipboard.writeText(subscription.id);
  }
}
