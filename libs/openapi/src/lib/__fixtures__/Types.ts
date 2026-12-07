export interface ListOf<T> {
  object: 'list';
  data: T[];
}

export type PayoutSpeed = 'instant' | 'standard';

/** A wallet a customer can pay from. */
export interface Wallet {
  /** Unique identifier for the object. */
  id: string;
  object: 'wallet';
  /**
   * The wallet's status,
   * wrapped over two lines.
   *
   * Second paragraph.
   * @value new Nothing has checked the wallet yet.
   * @value verified Its owner has
   *   proved they hold it.
   * @zoneless_extension_value verified
   */
  status: 'new' | 'verified';
  nickname: string | null;
  mode: 'hot' | 'cold' | null;
  balance?: number;
  frozen: boolean;
  owner: string | Owner;
  previous: Wallet | null;
  metadata: Record<string, string>;
  payout_methods: ['standard' | 'instant'] | null;
  /** Each value is first written above, in another order. */
  speed: PayoutSpeed | null;
  speeds: PayoutSpeed[];
  review: 'verified' | 'new';
  history: ListOf<Owner>;
  limits: { daily: number } | null;
  changes: Partial<Owner | Wallet> | null;
  /**
   * How many payments the wallet has made.
   * @integer
   */
  payments: number;
  /**
   * When the wallet was last used.
   * @timestamp
   */
  last_used: number | null;
  /**
   * The most the wallet can hold, or `none`.
   * @integer
   */
  ceiling: number | 'none';
  /**
   * What the wallet holds of each currency.
   * @integer
   */
  holdings: Record<string, number> | null;
  /**
   * The Solana network the wallet is on.
   * @zoneless_extension
   */
  network: string;
  /** @zoneless_extension Name of the wallet provider. */
  provider: string | null;
}

export interface Owner {
  /**
   * The owner's name.
   * @remarks Taken from the connected account.
   */
  name: string;
}
