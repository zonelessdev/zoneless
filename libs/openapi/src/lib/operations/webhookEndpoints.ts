import {
  CreateWebhookEndpointSchema,
  ListWebhookEndpointsSchema,
  UpdateWebhookEndpointSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { WEBHOOK_ENDPOINT_WITHOUT_SECRET } from '../resources/webhookEndpoints';

const TAG = 'Webhook Endpoints';

export const WEBHOOK_ENDPOINT_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/webhook_endpoints',
    tag: TAG,
    summary: 'Create a webhook endpoint',
    description:
      "Creates a webhook endpoint. When events matching `enabled_events` occur, a POST request is sent to the endpoint's `url`. The `secret` is only returned in this response; store it securely to verify webhook signatures.",
    body: CreateWebhookEndpointSchema,
    response: { type: 'WebhookEndpoint' },
    status: 201,
    notes: [
      {
        variant: 'info',
        title: 'Save your secret:',
        text: 'The `secret` field is only returned when the webhook endpoint is created. Store it securely. You need it to verify webhook signatures.',
      },
    ],
    example: {
      params: {
        enabled_events: ['payout.paid', 'payout.failed'],
        url: 'https://example.com/my/webhook/endpoint',
      },
    },
    returns:
      'Returns the webhook endpoint object with the `secret` field populated.',
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/create',
  },
  {
    method: 'get',
    path: '/v1/webhook_endpoints',
    tag: TAG,
    summary: 'List all webhook endpoints',
    description: 'Returns a list of your webhook endpoints.',
    query: ListWebhookEndpointsSchema,
    response: { list: 'WebhookEndpoint' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` webhook endpoints, starting after webhook endpoint `starting_after`. Each entry in the array is a separate `Webhook Endpoint` object. If no more webhook endpoints are available, the resulting array is empty.',
    responseExample: {
      object: 'list',
      url: '/v1/webhook_endpoints',
      has_more: false,
      data: [WEBHOOK_ENDPOINT_WITHOUT_SECRET],
    },
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/list',
  },
  {
    method: 'get',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    tag: TAG,
    summary: 'Retrieve a webhook endpoint',
    description: 'Retrieves the webhook endpoint with the given ID.',
    response: { type: 'WebhookEndpoint' },
    notes: [
      {
        variant: 'info',
        title: 'Note:',
        text: 'The `secret` is only returned once, when the webhook endpoint is created. In every later response it is an empty string.',
      },
    ],
    example: { path: { webhook_endpoint: 'we_z_1Mr5jULkdIwHu7ix' } },
    returns:
      'Returns a webhook endpoint if a valid webhook endpoint ID was provided. Raises an error otherwise.',
    responseExample: WEBHOOK_ENDPOINT_WITHOUT_SECRET,
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/retrieve',
  },
  {
    method: 'post',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    tag: TAG,
    summary: 'Update a webhook endpoint',
    description:
      'Updates the webhook endpoint. You may edit the `url`, the list of `enabled_events`, and the status of your endpoint. At least one parameter must be provided.',
    body: UpdateWebhookEndpointSchema,
    response: { type: 'WebhookEndpoint' },
    example: {
      path: { webhook_endpoint: 'we_z_1Mr5jULkdIwHu7ix' },
      params: {
        enabled_events: ['payout.paid', 'payout.failed', 'payout.created'],
        url: 'https://example.com/new_endpoint',
      },
    },
    returns:
      'Returns the updated webhook endpoint object if successful. Otherwise, this call raises an error.',
    responseExample: {
      ...WEBHOOK_ENDPOINT_WITHOUT_SECRET,
      enabled_events: ['payout.paid', 'payout.failed', 'payout.created'],
      url: 'https://example.com/new_endpoint',
    },
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/update',
  },
  {
    method: 'delete',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    tag: TAG,
    summary: 'Delete a webhook endpoint',
    description:
      'Deletes a webhook endpoint. Once deleted, the endpoint no longer receives any events.',
    response: { type: 'WebhookEndpointDeletedResponse' },
    example: { path: { webhook_endpoint: 'we_z_1Mr5jULkdIwHu7ix' } },
    returns:
      "An object with the deleted webhook endpoint's ID. Otherwise, this call raises an error, such as if the webhook endpoint has already been deleted.",
    stripeDocsUrl: 'https://docs.stripe.com/api/webhook_endpoints/delete',
  },
];
