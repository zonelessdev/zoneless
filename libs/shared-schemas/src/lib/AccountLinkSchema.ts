import { z } from 'zod';
import { HTTP_URL_MESSAGE, IsHttpUrl } from './HttpUrl';
import { ExpandableSchema } from './ExpandableSchema';

/**
 * Schema for creating an AccountLink.
 * Matches Stripe's POST /v1/account_links parameters.
 *
 * @see https://docs.stripe.com/api/account_links/create
 */
export const CreateAccountLinkSchema = z.object({
  account: z
    .string()
    .min(1, 'Account ID is required')
    .describe('The identifier of the account to create an account link for.'),
  type: z.enum(['account_onboarding', 'account_update']).meta({
    description: 'The type of account link the user is requesting.',
    'x-enumDescriptions': {
      account_onboarding:
        'Provides a form for inputting outstanding requirements. Send the user to the form in this mode to collect the information you need.',
      account_update:
        'Displays the fields that are already populated on the account object, and allows your user to edit previously provided information.',
    },
  }),
  refresh_url: z
    .string()
    .url('Refresh URL must be a valid URL')
    .refine(IsHttpUrl, HTTP_URL_MESSAGE)
    .optional()
    .describe(
      "The URL the user will be redirected to if the account link is expired, has been previously visited, or is otherwise invalid. It should generate a new account link with the same parameters and redirect the user to that link's URL."
    ),
  return_url: z
    .string()
    .url('Return URL must be a valid URL')
    .refine(IsHttpUrl, HTTP_URL_MESSAGE)
    .optional()
    .describe(
      'The URL that the user will be redirected to upon leaving or completing the linked flow.'
    ),
  ...ExpandableSchema.shape,
});

export type CreateAccountLinkInput = z.infer<typeof CreateAccountLinkSchema>;
