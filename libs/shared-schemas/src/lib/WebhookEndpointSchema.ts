import { z } from 'zod';
import { HTTP_URL_MESSAGE, IsHttpUrl } from './HttpUrl';
import { EVENT_TYPES, EventType } from '@zoneless/shared-types';
import { PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

const ENABLED_EVENTS_DESCRIPTION =
  "The list of events to enable for this endpoint. Specify `['*']` to enable all events. See the [types of events](https://docs.zoneless.com/events/types).";

/**
 * Schema for creating a webhook endpoint.
 * URL and enabled_events are required.
 *
 * A webhook endpoint must have a `url` and a list of `enabled_events`.
 * You may optionally specify the Boolean `connect` parameter. If set to true,
 * then a Connect webhook endpoint that notifies the specified `url` about events
 * from all connected accounts is created; otherwise an account webhook endpoint
 * that notifies the specified `url` only about events from your account is created.
 */
export const CreateWebhookEndpointSchema = z.object({
  enabled_events: z
    .array(z.string())
    .min(1, 'At least one event type must be specified')
    .refine(
      (events) => events.every((e) => EVENT_TYPES.includes(e as EventType)),
      { message: 'Invalid event type specified' }
    )
    .describe(ENABLED_EVENTS_DESCRIPTION),
  url: z
    .string()
    .url('URL must be a valid URL')
    .refine(IsHttpUrl, HTTP_URL_MESSAGE)
    .describe(
      'The URL of the webhook endpoint. Must use HTTPS in production; HTTP is allowed in test mode for local development.'
    ),
  api_version: z
    .string()
    .optional()
    .describe('The API version that events are rendered with.'),
  connect: z
    .boolean()
    .optional()
    .describe(
      'Accepted for compatibility and ignored. Every webhook endpoint receives the events of your platform and of its connected accounts.'
    ),
  description: z
    .string()
    .max(500, 'Description must be 500 characters or less')
    .optional()
    .describe(
      'An optional description of what the webhook is used for. Maximum 500 characters.'
    ),
  metadata: MetadataSchema,
  ...ExpandableSchema.shape,
});

export type CreateWebhookEndpointInput = z.infer<
  typeof CreateWebhookEndpointSchema
>;

/**
 * Schema for updating a webhook endpoint.
 * All fields are optional - only provided fields will be updated.
 */
export const UpdateWebhookEndpointSchema = z
  .object({
    url: z
      .string()
      .url('URL must be a valid URL')
      .refine(IsHttpUrl, HTTP_URL_MESSAGE)
      .describe('The URL of the webhook endpoint.'),
    enabled_events: z
      .array(z.string())
      .min(1, 'At least one event type must be specified')
      .refine(
        (events) => events.every((e) => EVENT_TYPES.includes(e as EventType)),
        { message: 'Invalid event type specified' }
      )
      .describe(ENABLED_EVENTS_DESCRIPTION),
    description: z
      .string()
      .max(500, 'Description must be 500 characters or less')
      .nullable()
      .describe('An optional description of what the webhook is used for.'),
    disabled: z
      .boolean()
      .describe('Disable the webhook endpoint if set to `true`.'),
    metadata: MetadataSchema,
  })
  .merge(ExpandableSchema)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type UpdateWebhookEndpointInput = z.infer<
  typeof UpdateWebhookEndpointSchema
>;

/**
 * Schema for listing webhook endpoints.
 * All fields are optional pagination parameters.
 */
export const ListWebhookEndpointsSchema = z
  .object(PaginationFields)
  .merge(ExpandableSchema);

export type ListWebhookEndpointsInput = z.infer<
  typeof ListWebhookEndpointsSchema
>;
