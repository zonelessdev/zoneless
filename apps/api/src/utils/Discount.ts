/** What a coupon takes off: a percentage, or an amount. */
interface Reduction {
  percent_off: number | null;
  amount_off: number | null;
}

/** A hundred per cent, in basis points. */
const WHOLE = BigInt(10_000);
const NOTHING = BigInt(0);

/**
 * What a coupon takes off some amounts, each in cents. A percentage is taken
 * of them all together and rounded once, a half up, and an amount is taken
 * once and never makes them less than nothing.
 *
 * Every amount bears its share, and the shares add up to the whole, to the
 * cent: each is what the discount comes to up to that amount, rounded down,
 * less what it came to before it. Stripe shares a discount between line items
 * in this way.
 */
export function ShareDiscount(
  amounts: number[],
  { percent_off, amount_off }: Reduction
): number[] {
  const sum = amounts.reduce(
    (total, amount) => total + BigInt(amount),
    NOTHING
  );
  if (sum === NOTHING) {
    return amounts.map(() => 0);
  }
  // Two decimals are as many as a percentage has, so this is a whole number.
  const basisPoints = BigInt(Math.round((percent_off ?? 0) * 100));
  const given =
    percent_off !== null
      ? (sum * basisPoints + WHOLE / BigInt(2)) / WHOLE
      : BigInt(amount_off ?? 0);
  const discount = given > sum ? sum : given;

  let before = NOTHING;
  let shared = NOTHING;
  return amounts.map((amount) => {
    before += BigInt(amount);
    const upToHere = (discount * before) / sum;
    const share = upToHere - shared;
    shared = upToHere;
    return Number(share);
  });
}
