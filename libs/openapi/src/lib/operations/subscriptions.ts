import {
  CancelSubscriptionSchema,
  CreateSubscriptionSchema,
  ListSubscriptionsSchema,
  MigrateSubscriptionSchema,
  ResumeSubscriptionSchema,
  RetrieveSubscriptionSchema,
  UpdateSubscriptionSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Subscriptions';

export const SUBSCRIPTION_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/subscriptions',
    tag: TAG,
    summary: 'Create a subscription',
    description:
      'Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions. With `collection_method=charge_automatically`, the first invoice is finalized as part of the request, and `payment_behavior` controls what happens if that initial payment fails.',
    body: CreateSubscriptionSchema,
    response: { type: 'Subscription' },
    status: 201,
  },
  {
    method: 'post',
    path: '/v1/subscriptions/{subscription}/migrate',
    tag: TAG,
    summary: 'Migrate a subscription',
    description:
      "Upgrades a subscription's billing mode from classic to flexible.",
    body: MigrateSubscriptionSchema,
    response: { type: 'Subscription' },
  },
  {
    method: 'post',
    path: '/v1/subscriptions/{subscription}/resume',
    tag: TAG,
    summary: 'Resume a subscription',
    description:
      'Resumes a paused subscription. Only subscriptions with `collection_method=charge_automatically` can be resumed, and the subscription must be in the `paused` status.',
    body: ResumeSubscriptionSchema,
    response: { type: 'Subscription' },
  },
  {
    method: 'get',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    tag: TAG,
    summary: 'Retrieve a subscription',
    description: 'Retrieves the subscription with the given ID.',
    query: RetrieveSubscriptionSchema,
    response: { type: 'Subscription' },
  },
  {
    method: 'post',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    tag: TAG,
    summary: 'Update a subscription',
    description:
      'Updates an existing subscription to match the specified parameters. When changing prices or quantities, prorations are created by default; use `proration_behavior` to control or disable this.',
    body: UpdateSubscriptionSchema,
    response: { type: 'Subscription' },
  },
  {
    method: 'delete',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    tag: TAG,
    summary: 'Cancel a subscription',
    description:
      "Cancels a customer's subscription immediately. The customer will not be charged again for the subscription. After cancellation, any outstanding invoices remain open and must be paid separately.",
    body: CancelSubscriptionSchema,
    response: { type: 'Subscription' },
  },
  {
    method: 'get',
    path: '/v1/subscriptions',
    tag: TAG,
    summary: 'List all subscriptions',
    description:
      'By default, returns a list of subscriptions that have not been canceled. To list canceled subscriptions, specify `status=canceled`.',
    query: ListSubscriptionsSchema,
    response: { list: 'Subscription' },
  },
];
