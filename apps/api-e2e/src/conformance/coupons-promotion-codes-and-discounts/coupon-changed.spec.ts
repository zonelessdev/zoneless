import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Eventually,
} from '../../support/Conformance';

describe('A coupon that is updated', () => {
  let stripe: Stripe;
  let coupon: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Coupon Update Conformance');
    const created = await stripe.coupons.create({
      percent_off: 15,
      name: 'Harvest',
      metadata: { channel: 'email', season: 'autumn' },
    });
    coupon = created.id;
  });

  it('takes a new name and keeps the metadata it is not given', async () => {
    const updated = await stripe.coupons.update(coupon, {
      name: 'Harvest sale',
      metadata: { channel: 'post', season: '' },
    });
    expect(updated).toMatchObject({ name: 'Harvest sale', percent_off: 15 });
    expect(updated.metadata).toEqual({ channel: 'post' });
  });

  it('cannot be made to take off more', async () => {
    await stripe.coupons
      .update(coupon, { percent_off: 50 } as Stripe.CouponUpdateParams)
      .catch(() => undefined);
    const { percent_off } = await stripe.coupons.retrieve(coupon);
    expect(percent_off).toBe(15);
  });

  it('sends `coupon.updated`, with what it had before', async () => {
    const { id } = await stripe.coupons.create({ percent_off: 5, name: 'One' });
    await stripe.coupons.update(id, { name: 'Two' });

    const event = await Eventually(
      async () => {
        const { data } = await stripe.events.list({
          type: 'coupon.updated',
          limit: 50,
        });
        return data.find(
          ({ data: { object } }) => (object as Stripe.Coupon).id === id
        );
      },
      (found) => found !== undefined
    );
    expect(event?.data).toMatchObject({
      object: { id, object: 'coupon', name: 'Two' },
      previous_attributes: { name: 'One' },
    });
  });
});

describe('A coupon that is deleted', () => {
  let stripe: Stripe;
  let coupon: string;
  let code: string;

  beforeAll(async () => {
    stripe = await ConformanceClient('Coupon Deletion Conformance');
    coupon = (await stripe.coupons.create({ percent_off: 15 })).id;
    const created = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon },
    });
    code = created.id;
  });

  it('is gone', async () => {
    expect(await stripe.coupons.del(coupon)).toEqual({
      id: coupon,
      object: 'coupon',
      deleted: true,
    });
    await expect(stripe.coupons.retrieve(coupon)).rejects.toMatchObject({
      statusCode: 404,
      code: 'resource_missing',
    });
    const { data } = await stripe.coupons.list({ limit: 100 });
    expect(data.map(({ id }) => id)).not.toContain(coupon);
  });

  it('leaves its promotion codes inactive, and they cannot be turned on', async () => {
    const { active } = await stripe.promotionCodes.retrieve(code);
    expect(active).toBe(false);
    await expect(
      stripe.promotionCodes.update(code, { active: true })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it('is shown as deleted by a promotion code that expands it', async () => {
    const { promotion } = await stripe.promotionCodes.retrieve(code, {
      expand: ['promotion.coupon'],
    });
    expect(promotion.coupon).toEqual({
      id: coupon,
      object: 'coupon',
      deleted: true,
    });
  });

  it('gives up its ID to a new one', async () => {
    const created = await stripe.coupons.create({
      id: coupon,
      amount_off: 300,
      currency: CURRENCY,
    });
    expect(created).toMatchObject({ id: coupon, amount_off: 300 });
  });
});
