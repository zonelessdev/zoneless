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
import { PRICE_EXAMPLE } from '../resources/prices';
import { SUBSCRIPTION_ITEM_EXAMPLE } from '../resources/subscriptionItems';

const TAG = 'Subscriptions';
const ID = SUBSCRIPTION_ITEM_EXAMPLE.subscription;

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
    example: {
      params: {
        customer: 'cus_z_MayaChen91kL2',
        items: [{ price: PRICE_EXAMPLE.id }],
      },
    },
    returns:
      'Returns the newly created `Subscription` object, which may be in an `incomplete` status if the initial payment fails and `payment_behavior` allows incomplete subscriptions.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/create',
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
    example: {
      path: { subscription: ID },
      params: { billing_mode: { type: 'flexible' } },
    },
    returns:
      'Returns the updated `Subscription` object with `billing_mode.type` set to `flexible`.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/migrate',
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
    example: {
      path: { subscription: ID },
      params: { billing_cycle_anchor: 'now' },
    },
    returns:
      'Returns the resumed `Subscription` object, typically with `status` set to `active`.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/resume',
  },
  {
    method: 'get',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    tag: TAG,
    summary: 'Retrieve a subscription',
    description: 'Retrieves the subscription with the given ID.',
    query: RetrieveSubscriptionSchema,
    response: { type: 'Subscription' },
    example: { path: { subscription_exposed_id: ID } },
    returns:
      'Returns a `Subscription` object if a valid identifier was provided.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/retrieve',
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
    example: {
      path: { subscription_exposed_id: ID },
      params: { metadata: { order_id: '8421' } },
    },
    returns:
      'Returns the updated `Subscription` object if the update succeeds.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/update',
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
    example: { path: { subscription_exposed_id: ID } },
    returns:
      'Returns the canceled `Subscription` object with `status` set to `canceled`.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/cancel',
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
    example: { params: { limit: 3 } },
    returns: 'Returns a list of `Subscription` objects.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscriptions/list',
  },
];
