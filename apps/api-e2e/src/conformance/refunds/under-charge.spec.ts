import Stripe from 'stripe';
import { ConformanceClient, Pay } from '../../support/Conformance';

const AMOUNT = 5200;
const FIRST = 700;

describe('A refund at the paths under its charge', () => {
  let stripe: Stripe;
  let path: string;
  let refund: Stripe.Refund;

  /** Stripe's client has no method for these paths. */
  async function Request<T>(
    method: 'GET' | 'POST',
    url: string,
    params?: Stripe.RawRequestOptions & Record<string, unknown>
  ): Promise<T> {
    return (await stripe.rawRequest(method, url, params)) as unknown as T;
  }

  beforeAll(async () => {
    stripe = await ConformanceClient('Charge Refunds Conformance');
    const paid = await Pay(stripe, { amount: AMOUNT });
    path = `/v1/charges/${paid.latest_charge}`;
    refund = await Request('POST', `${path}/refunds`, {
      amount: FIRST,
      reason: 'duplicate',
      metadata: { ticket: '41' },
    });
  });

  it('is created, and is the refund that is found by its own ID', async () => {
    expect(refund).toMatchObject({
      object: 'refund',
      amount: FIRST,
      reason: 'duplicate',
      metadata: { ticket: '41' },
    });
    expect(await stripe.refunds.retrieve(refund.id)).toMatchObject({
      id: refund.id,
      charge: refund.charge,
    });
  });

  it('is updated and retrieved', async () => {
    const own = `${path}/refunds/${refund.id}`;
    const metadata = { ticket: '41', agent: 'Ines Okafor' };
    const updated = await Request<Stripe.Refund>('POST', own, {
      metadata: { agent: metadata.agent },
    });

    expect(updated.metadata).toEqual(metadata);
    expect(await Request('GET', own)).toMatchObject({
      id: refund.id,
      metadata,
    });
  });

  it('is listed', async () => {
    expect(await Request('GET', `${path}/refunds`)).toMatchObject({
      object: 'list',
      data: [{ id: refund.id }],
      has_more: false,
      url: `${path}/refunds`,
    });
  });

  it('is not found under another charge', async () => {
    const other = await Pay(stripe, { amount: AMOUNT });

    await expect(
      Request('GET', `/v1/charges/${other.latest_charge}/refunds/${refund.id}`)
    ).rejects.toMatchObject({ statusCode: 404, code: 'resource_missing' });
  });

  it('is made of all that is left by the endpoint that gives the charge back', async () => {
    expect(await Request('POST', `${path}/refund`)).toMatchObject({
      id: refund.charge,
      object: 'charge',
      amount_refunded: AMOUNT,
      refunded: true,
    });
  });
});
