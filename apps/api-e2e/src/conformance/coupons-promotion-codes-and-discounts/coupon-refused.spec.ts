import Stripe from 'stripe';
import { ConformanceClient, CURRENCY } from '../../support/Conformance';

const DAY = 24 * 60 * 60;
const Now = () => Math.floor(Date.now() / 1000);
const refused = { statusCode: 400, rawType: 'invalid_request_error' };

describe('A coupon that cannot be', () => {
  let stripe: Stripe;

  const Create = (params: object) =>
    stripe.coupons.create(params as Stripe.CouponCreateParams);

  beforeAll(async () => {
    stripe = await ConformanceClient('Coupon Errors Conformance');
  });

  it.each<[string, object]>([
    ['nothing to take off', {}],
    [
      'both a percentage and an amount',
      { percent_off: 10, amount_off: 100, currency: CURRENCY },
    ],
    ['a percentage of nothing', { percent_off: 0 }],
    ['a percentage over the whole', { percent_off: 100.5 }],
    ['a percentage to three decimals', { percent_off: 12.345 }],
    ['an amount of nothing', { amount_off: 0, currency: CURRENCY }],
    ['no months to repeat for', { percent_off: 10, duration: 'repeating' }],
    [
      'months to repeat for when it applies once',
      { percent_off: 10, duration: 'once', duration_in_months: 2 },
    ],
    [
      'a duration of no months',
      { percent_off: 10, duration: 'repeating', duration_in_months: 0 },
    ],
    ['a duration there is not', { percent_off: 10, duration: 'twice' }],
    ['a limit of no redemptions', { percent_off: 10, max_redemptions: 0 }],
    ['a name that is too long', { percent_off: 10, name: 'n'.repeat(41) }],
    ['an ID with a space in it', { percent_off: 10, id: 'SPRING SALE' }],
  ])('is refused with %s', async (_, params) => {
    await expect(Create(params)).rejects.toMatchObject(refused);
  });

  it('is refused an amount without the currency it is in', async () => {
    await expect(Create({ amount_off: 500 })).rejects.toMatchObject({
      ...refused,
      param: 'currency',
    });
  });

  it('is refused a last day that has passed, or that is over five years away', async () => {
    for (const redeem_by of [Now() - DAY, Now() + 6 * 365 * DAY]) {
      await expect(
        Create({ percent_off: 10, redeem_by })
      ).rejects.toMatchObject({ ...refused, param: 'redeem_by' });
    }
  });

  it('is refused the ID of a coupon there is', async () => {
    const { id } = await Create({ percent_off: 10 });
    await expect(Create({ percent_off: 20, id })).rejects.toMatchObject({
      ...refused,
      code: 'resource_already_exists',
    });
  });

  it('is refused a product there is not', async () => {
    await expect(
      Create({ percent_off: 10, applies_to: { products: ['prod_missing'] } })
    ).rejects.toMatchObject({
      code: 'resource_missing',
      param: 'applies_to[products][0]',
    });
  });

  it('is not found when there is none with its ID', async () => {
    const missing = {
      statusCode: 404,
      code: 'resource_missing',
      param: 'coupon',
    };
    await expect(stripe.coupons.retrieve('no-such')).rejects.toMatchObject(
      missing
    );
    await expect(
      stripe.coupons.update('no-such', { name: 'Autumn' })
    ).rejects.toMatchObject(missing);
    await expect(stripe.coupons.del('no-such')).rejects.toMatchObject(missing);
  });
});
