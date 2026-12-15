import * as crypto from 'crypto';

const URL_SAFE_CHARS =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

/** What a customer's invoice prefix and a promotion code are made of, as on Stripe. */
const UPPERCASE_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Generates a random ID with a prefix, similar to Stripe IDs.
 * e.g. acct_1SVYFEIS97JJCA0T
 *
 * @param prefix The prefix for the ID (e.g. 'acct', 'ch', 'cus')
 * @param length The length of the random part (default 16)
 * @returns The generated ID string
 */
export function GenerateId(prefix: string, length = 16): string {
  return `${prefix}_${RandomFromCharset(URL_SAFE_CHARS, length)}`;
}

/**
 * Generates an opaque public URL slug (no object-id prefix).
 * Used in hosted Checkout Session and Payment Link URLs so the shareable
 * path does not expose the API object id (Stripe buy.stripe.com style).
 *
 * Test mode slugs are prefixed with `test_`, matching Stripe.
 */
export function GenerateUrlSlug(livemode = false, length = 18): string {
  const slug = RandomFromCharset(URL_SAFE_CHARS, length);
  return livemode ? slug : `test_${slug}`;
}

/**
 * Generates a customer invoice prefix (3–12 uppercase letters/numbers).
 * Matches Stripe's default 8-character customer-level invoice prefixes.
 */
export function GenerateInvoicePrefix(length = 8): string {
  const clamped = Math.min(12, Math.max(3, length));
  return RandomFromCharset(UPPERCASE_CHARS, clamped);
}

/** The ID of a coupon that was given none: 8 letters and digits, as Stripe makes one. */
export function GenerateCouponId(): string {
  return RandomFromCharset(URL_SAFE_CHARS, 8);
}

/** The text of a promotion code that was given none: 8 capital letters and digits. */
export function GeneratePromotionCode(): string {
  return RandomFromCharset(UPPERCASE_CHARS, 8);
}

function RandomFromCharset(charset: string, length: number): string {
  const randomBytes = crypto.randomBytes(length);
  let result = '';

  for (let i = 0; i < length; i++) {
    result += charset[randomBytes[i] % charset.length];
  }

  return result;
}
