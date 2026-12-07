import { z } from 'zod';
import { CreatedFilterSchema, PaginationFields } from './ListSchema';
import { MetadataSchema } from './MetadataSchema';
import { ExpandableSchema } from './ExpandableSchema';

const HOLDER_TYPE_VALUES = ['individual', 'company'] as const;
const HOLDER_NAME_DESCRIPTION =
  'The name of the person or business that owns the wallet.';
const HOLDER_TYPE_DESCRIPTION =
  'The type of entity that holds the wallet: `individual` or `company`.';
const DEFAULT_FOR_CURRENCY_DESCRIPTION =
  'When set to `true`, or if this is the first external account added in this currency, this wallet becomes the default for that currency.';

/**
 * Schema for creating an external wallet.
 * Only wallet_address is required - other fields have sensible defaults.
 */
export const CreateExternalWalletSchema = z.object({
  wallet_address: z
    .string()
    .min(32, 'Wallet address must be at least 32 characters')
    .max(44, 'Wallet address must be at most 44 characters')
    .regex(
      /^[1-9A-HJ-NP-Za-km-z]+$/,
      'Wallet address must be a valid base58 Solana address'
    )
    .meta({
      description:
        'The Solana wallet address where USDC payouts will be sent. Must be a valid base58 Solana address of 32 to 44 characters.',
      'x-zoneless-extension': true,
    }),
  network: z.string().min(1, 'Network is required').optional().meta({
    description: 'The blockchain network. Defaults to `solana`.',
    'x-zoneless-extension': true,
  }),
  currency: z
    .string()
    .min(3, 'Currency must be at least 3 characters')
    .max(4, 'Currency must be at most 4 characters')
    .optional()
    .meta({
      description: 'Currency code. Defaults to `usdc`.',
      'x-zoneless-extension': true,
    }),
  account_holder_name: z.string().nullable().optional().meta({
    description: HOLDER_NAME_DESCRIPTION,
    'x-zoneless-extension': true,
  }),
  account_holder_type: z.enum(HOLDER_TYPE_VALUES).nullable().optional().meta({
    description: HOLDER_TYPE_DESCRIPTION,
    'x-zoneless-extension': true,
  }),
  default_for_currency: z
    .boolean()
    .nullable()
    .optional()
    .describe(DEFAULT_FOR_CURRENCY_DESCRIPTION),
  metadata: MetadataSchema,
  ...ExpandableSchema.shape,
});

export type CreateExternalWalletInput = z.infer<
  typeof CreateExternalWalletSchema
>;

/**
 * Schema for updating an external wallet.
 * All fields are optional - only provided fields will be updated.
 * Protected fields (id, object, account, last4, fingerprint) cannot be updated.
 */
export const UpdateExternalWalletSchema = z
  .object({
    account_holder_name: z
      .string()
      .nullable()
      .describe(HOLDER_NAME_DESCRIPTION),
    account_holder_type: z
      .enum(HOLDER_TYPE_VALUES)
      .nullable()
      .describe(HOLDER_TYPE_DESCRIPTION),
    default_for_currency: z
      .boolean()
      .nullable()
      .describe(DEFAULT_FOR_CURRENCY_DESCRIPTION),
    metadata: MetadataSchema,
  })
  .merge(ExpandableSchema)
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type UpdateExternalWalletInput = z.infer<
  typeof UpdateExternalWalletSchema
>;

/**
 * Schema for listing external wallets with pagination.
 */
export const ListExternalWalletsSchema = z.object({
  ...PaginationFields,
  created: CreatedFilterSchema.optional().meta({
    description:
      'Only return external accounts that were created during the given date interval.',
    'x-zoneless-extension': true,
  }),
  ...ExpandableSchema.shape,
});

export type ListExternalWalletsInput = z.infer<
  typeof ListExternalWalletsSchema
>;
