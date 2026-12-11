import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

describe('A list of customers', () => {
  let stripe: Stripe;

  const refused = { type: 'StripeInvalidRequestError', statusCode: 400 };

  beforeAll(async () => {
    stripe = await ConformanceClient('Customer List Conformance');
    await stripe.customers.create({ name: 'Maren Oduya' });
    await stripe.customers.create({ name: 'Teodor Lindqvist' });
  });

  it('holds as many customers as its limit', async () => {
    const { data, has_more } = await stripe.customers.list({ limit: 1 });

    expect(data).toHaveLength(1);
    expect(has_more).toBe(true);
  });

  it.each([0, -1])('holds one customer for a limit of %i', async (limit) => {
    const { data } = await stripe.customers.list({ limit });

    expect(data).toHaveLength(1);
  });

  it('is not refused a limit above a hundred', async () => {
    const { data } = await stripe.customers.list({ limit: 101 });

    expect(data.length).toBeGreaterThanOrEqual(2);
  });

  it.each(['ten', 2.5])(
    'is refused a limit of %s, which is not a whole number',
    async (limit) => {
      await expect(
        stripe.customers.list({ limit: limit as number })
      ).rejects.toMatchObject(refused);
    }
  );

  it('is refused a time of creation that is not a number', async () => {
    await expect(
      stripe.customers.list({
        created: { gt: 'yesterday' as unknown as number },
      })
    ).rejects.toMatchObject(refused);
  });

  it('is empty for an email that is not an address', async () => {
    const { data } = await stripe.customers.list({ email: 'not-an-address' });

    expect(data).toEqual([]);
  });

  Gap('is refused a parameter that it does not have', async () => {
    await expect(
      stripe.customers.list({ nonsense: '1' } as Stripe.CustomerListParams)
    ).rejects.toMatchObject(refused);
  });
});
