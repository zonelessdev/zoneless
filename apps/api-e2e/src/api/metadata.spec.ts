import axios, { AxiosInstance } from 'axios';
import Stripe from 'stripe';
import { CreatePayableAccount, CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';
import { FORM_CONTENT_TYPE } from '../support/FormBody';
import { StripeClient } from '../support/StripeClient';

const METADATA = { order: '6735', tier: 'gold' };

/**
 * An update merges `metadata` into what the object has, as Stripe does: a key
 * that is given is set, a key that is not given is kept, and a key given an
 * empty value is removed. An empty `metadata` removes every key.
 */
describe('The metadata of an update', () => {
  let platform: Platform;
  let json: AxiosInstance;
  let forms: AxiosInstance;
  let stripe: Stripe;

  /** The ways a request may write the same two updates. */
  const WAYS: [
    string,
    {
      Merge: (path: string) => Promise<{ data: { metadata: object } }>;
      Clear: (path: string) => Promise<{ data: { metadata: object } }>;
    }
  ][] = [
    [
      'in a form',
      {
        Merge: (path) =>
          forms.post(path, 'metadata[tier]=&metadata[region]=eu'),
        Clear: (path) => forms.post(path, 'metadata='),
      },
    ],
    [
      'in JSON',
      {
        Merge: (path) =>
          json.post(path, { metadata: { tier: '', region: 'eu' } }),
        Clear: (path) => json.post(path, { metadata: null }),
      },
    ],
  ];

  beforeAll(async () => {
    platform = await CreatePlatform('Metadata E2E');
    const headers = { 'x-api-key': platform.apiKey };
    const baseURL = `${API_URL}/v1`;
    json = axios.create({ baseURL, headers });
    forms = axios.create({
      baseURL,
      headers: { ...headers, 'Content-Type': FORM_CONTENT_TYPE },
    });
    stripe = StripeClient(platform.apiKey);
    await json.post('/test_helpers/treasury/topups', { amount: 9000 });
  });

  describe.each(WAYS)('%s', (_, { Merge, Clear }) => {
    async function Check(path: string) {
      const { data: merged } = await Merge(path);
      const { data: cleared } = await Clear(path);

      // `order` was not given and is kept, `tier` is removed, `region` is new.
      expect(merged.metadata).toEqual({ order: '6735', region: 'eu' });
      expect(cleared.metadata).toEqual({});
    }

    it('is merged into the metadata of a customer', async () => {
      const { data: customer } = await json.post('/customers', {
        metadata: METADATA,
      });

      expect(customer.metadata).toEqual(METADATA);
      await Check(`/customers/${customer.id}`);
    });

    it('is merged into the metadata of a transfer', async () => {
      const { data: transfer } = await json.post('/transfers', {
        amount: 1200,
        currency: 'usdc',
        destination: await CreatePayableAccount(json),
        metadata: METADATA,
      });

      expect(transfer.metadata).toEqual(METADATA);
      await Check(`/transfers/${transfer.id}`);
    });
  });

  it("is merged when Stripe's own Node client sends it", async () => {
    const product = await stripe.products.create({
      name: 'Linen Apron',
      metadata: METADATA,
    });

    const merged = await stripe.products.update(product.id, {
      metadata: { tier: null, region: 'eu' },
    });
    const cleared = await stripe.products.update(product.id, { metadata: '' });

    expect(merged.metadata).toEqual({ order: '6735', region: 'eu' });
    expect(cleared.metadata).toEqual({});
  });
});
