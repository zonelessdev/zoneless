import {
  CreateWebhookEndpointSchema,
  ListWebhookEndpointsSchema,
  UpdateWebhookEndpointSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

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
  },
  {
    method: 'get',
    path: '/v1/webhook_endpoints',
    tag: TAG,
    summary: 'List all webhook endpoints',
    description: 'Returns a list of your webhook endpoints.',
    query: ListWebhookEndpointsSchema,
    response: { list: 'WebhookEndpoint' },
  },
  {
    method: 'get',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    tag: TAG,
    summary: 'Retrieve a webhook endpoint',
    description:
      'Retrieves the webhook endpoint with the given ID. The `secret` is not included.',
    response: { type: 'WebhookEndpoint' },
  },
  {
    method: 'post',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    tag: TAG,
    summary: 'Update a webhook endpoint',
    description:
      'Updates the webhook endpoint. You may edit the `url`, the list of `enabled_events`, and the status of your endpoint.',
    body: UpdateWebhookEndpointSchema,
    response: { type: 'WebhookEndpoint' },
  },
  {
    method: 'delete',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    tag: TAG,
    summary: 'Delete a webhook endpoint',
    description:
      'Deletes a webhook endpoint. Once deleted, the endpoint no longer receives any events.',
    response: { type: 'WebhookEndpointDeletedResponse' },
  },
];
