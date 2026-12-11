// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  WebhookEndpoint,
  WebhookEndpointDeletedResponse,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateWebhookEndpointInput,
  ExpandableInput,
  ListWebhookEndpointsInput,
  UpdateWebhookEndpointInput,
} from './Inputs';

export class WebhookEndpoints extends BaseResource {
  /**
   * Creates a webhook endpoint. When events matching `enabled_events` occur, a POST request is sent to the endpoint's `url`. The `secret` is only returned in this response; store it securely to verify webhook signatures.
   *
   * @see https://docs.zoneless.com/webhook-endpoints/create
   */
  create(
    params: CreateWebhookEndpointInput,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpoint> {
    return this.Send<WebhookEndpoint>(
      'POST',
      `/webhook_endpoints`,
      params,
      options
    );
  }

  /**
   * Returns a list of your webhook endpoints.
   *
   * @see https://docs.zoneless.com/webhook-endpoints/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<WebhookEndpoint>;
  list(
    params?: ListWebhookEndpointsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<WebhookEndpoint>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<WebhookEndpoint> {
    return this.SendList<WebhookEndpoint>(
      `/webhook_endpoints`,
      params,
      options
    );
  }

  /**
   * Retrieves the webhook endpoint with the given ID.
   *
   * @see https://docs.zoneless.com/webhook-endpoints/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<WebhookEndpoint>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpoint>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpoint> {
    return this.Send<WebhookEndpoint>(
      'GET',
      `/webhook_endpoints/${id}`,
      params,
      options
    );
  }

  /**
   * Updates the webhook endpoint. You may edit the `url`, the list of `enabled_events`, and the status of your endpoint. At least one parameter must be provided.
   *
   * @see https://docs.zoneless.com/webhook-endpoints/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<WebhookEndpoint>;
  update(
    id: string,
    params?: UpdateWebhookEndpointInput,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpoint>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpoint> {
    return this.Send<WebhookEndpoint>(
      'POST',
      `/webhook_endpoints/${id}`,
      params,
      options
    );
  }

  /**
   * Deletes a webhook endpoint. Once deleted, the endpoint no longer receives any events.
   *
   * @see https://docs.zoneless.com/webhook-endpoints/delete
   */
  del(
    id: string,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpointDeletedResponse>;
  del(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpointDeletedResponse>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<WebhookEndpointDeletedResponse> {
    return this.Send<WebhookEndpointDeletedResponse>(
      'DELETE',
      `/webhook_endpoints/${id}`,
      params,
      options
    );
  }
}
