import { ShareDiscount } from '../utils/Discount';

const Percent = (percent_off: number) => ({ percent_off, amount_off: null });
const Amount = (amount_off: number) => ({ percent_off: null, amount_off });
const Sum = (amounts: number[]) => amounts.reduce((sum, each) => sum + each, 0);

describe('ShareDiscount', () => {
  it('rounds a percentage of the whole, a half up', () => {
    expect(Sum(ShareDiscount([105, 105, 105], Percent(33.33)))).toBe(105);
    expect(ShareDiscount([5], Percent(50))).toEqual([3]);
    expect(ShareDiscount([1], Percent(49.99))).toEqual([0]);
  });

  it('gives each line its share of an amount, adding up to it', () => {
    expect(ShareDiscount([100, 100, 100], Amount(100))).toEqual([33, 33, 34]);
    expect(ShareDiscount([1000, 1], Amount(500))).toEqual([499, 1]);
  });

  it('takes off no more than there is', () => {
    expect(ShareDiscount([300, 200], Amount(900))).toEqual([300, 200]);
    expect(ShareDiscount([300, 200], Percent(100))).toEqual([300, 200]);
    expect(ShareDiscount([0, 0], Amount(900))).toEqual([0, 0]);
    expect(ShareDiscount([], Percent(10))).toEqual([]);
  });

  it('is exact where a percentage has no exact decimal', () => {
    // 1.15 * 100 is 114.99999999999999 as a floating-point number.
    expect(ShareDiscount([10_000], Percent(1.15))).toEqual([115]);
    expect(ShareDiscount([99_999_999_999], Percent(12.34))).toEqual([
      12_340_000_000,
    ]);
  });

  it('never takes more off a line than it comes to', () => {
    for (const percent of [0.01, 7.77, 50, 99.99]) {
      const amounts = [1, 999, 3, 0, 12_345, 7];
      const shares = ShareDiscount(amounts, Percent(percent));
      shares.forEach((share, index) => {
        expect(share).toBeGreaterThanOrEqual(0);
        expect(share).toBeLessThanOrEqual(amounts[index]);
      });
    }
  });
});
