/**
 * Unix timestamp utilities.
 *
 * All timestamps in the Zoneless API are in seconds since Unix epoch,
 * matching Stripe's convention for consistency and compatibility.
 */

/**
 * Returns the current Unix timestamp in seconds.
 * This matches Stripe's timestamp format.
 *
 * @returns Unix timestamp in seconds
 */
export function Now(): number {
  return Math.floor(Date.now() / 1000);
}
