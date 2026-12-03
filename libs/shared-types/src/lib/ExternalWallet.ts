export interface ExternalWallet {
  /** Unique identifier for the object. Zoneless external wallet IDs are prefixed with `wa_z_`. */
  id: string;
  /**
   * String representing the object's type. Objects of the same type share the same value. Always `wallet`.
   * @remarks **Difference from Stripe:** Stripe returns `bank_account`. Zoneless returns `wallet` for Solana wallets.
   */
  object: 'wallet';
  /** The Zoneless account this wallet belongs to. */
  account: string | null;
  /** The name of the person or business that owns the wallet. */
  account_holder_name: string | null;
  /**
   * The type of entity that holds the wallet.
   * @value individual A person who owns the wallet.
   * @value company A business entity that owns the wallet.
   */
  account_holder_type: 'individual' | 'company' | null;
  /**
   * A set of available payout methods for this wallet. Only values from this set should be passed as the `method` when creating a payout.
   * @value instant Immediate transfer to the wallet. Default for Solana.
   * @value standard Standard transfer timing.
   * @remarks **Difference from Stripe:** Solana transactions are inherently fast, so `instant` is always available.
   */
  available_payout_methods: ('instant' | 'standard')[] | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** Two-letter ISO code representing the country of the wallet holder. */
  country: string;
  /**
   * Three-letter currency code representing the currency for payouts. For Zoneless, this is typically `usdc`.
   * @remarks **Difference from Stripe:** Stripe uses ISO currency codes like `usd`. Zoneless uses `usdc` for USDC stablecoin.
   */
  currency: string;
  /** The ID of the customer that the wallet is associated with, if applicable. */
  customer: string | null;
  /**
   * Whether this wallet is the default external account for its currency. When creating a payout without specifying a destination, the default wallet is used.
   */
  default_for_currency: boolean | null;
  /**
   * Uniquely identifies this particular wallet. You can use this attribute to check whether two wallets are the same.
   */
  fingerprint: string | null;
  /** Information about upcoming new requirements for the wallet. */
  future_requirements: ExternalWalletRequirements | null;
  /**
   * The last four characters of the wallet address.
   * @remarks **Difference from Stripe:** Stripe shows last 4 digits of bank account. Zoneless shows last 4 characters of the Solana wallet address.
   */
  last4: string;
  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Record<string, string> | null;
  /** The blockchain network this wallet is on. Currently always `solana`. */
  network: string;
  /**
   * Information about the requirements for the wallet, including what information needs to be collected.
   */
  requirements: ExternalWalletRequirements | null;
  /**
   * The status of the wallet.
   * @value new The wallet has been added but no payouts have been sent yet.
   * @value validated The wallet address has been validated as a valid Solana address.
   * @value verified The wallet has been fully verified.
   * @value verification_failed Verification failed. Check `requirements.errors` for details.
   * @value errored A payout to this wallet failed. Check recent payouts for details.
   * @value archived The wallet has been archived and is no longer eligible for payouts.
   * @remarks **Difference from Stripe:** Stripe has additional statuses like `tokenized_account_number_deactivated` which don't apply to crypto wallets.
   */
  status: ExternalWalletStatus;
  /**
   * The full Solana wallet address where USDC payouts are sent.
   * @remarks The address takes the place of a bank account's `account_number` and `routing_number`. Solana addresses are typically 32 to 44 characters.
   */
  wallet_address: string;

  /**
   * The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
   * @zoneless_extension
   */
  platform_account: string;
}

export interface ExternalWalletRequirements {
  /** Fields that need to be resolved to keep the wallet enabled. */
  currently_due: string[] | null;
  /** Details about validation and verification failures. */
  errors: ExternalWalletRequirementError[] | null;
  /** Fields that haven't been resolved by the deadline. */
  past_due: string[] | null;
  /** Fields that are being reviewed. */
  pending_verification: string[] | null;
}

export interface ExternalWalletRequirementError {
  /** The error code. */
  code: string;
  /** A human-readable description of the error. */
  reason: string;
  /** The field that needs to be fixed. */
  requirement: string;
}

/** Response returned when an external wallet is deleted. */
export interface ExternalWalletDeletedResponse {
  /** Unique identifier for the object. */
  id: string;
  /** String representing the object's type. */
  object: 'wallet';
  /** Always true for a deleted object. */
  deleted: true;
}

export type ExternalWalletStatus =
  | 'new'
  | 'validated'
  | 'verified'
  | 'verification_failed'
  | 'errored'
  | 'archived';
