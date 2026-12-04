import Stripe from 'stripe';
import {
  CreatePayableAccount,
  CreatePlatform,
  GetAvailable,
  Platform,
} from '../support/Api';
import { StripeClient } from '../support/StripeClient';

const FUNDING = 10000;
const FIRST_TRANSFER = 3000;
const SECOND_TRANSFER = 1200;
const PAYOUT = 500;

interface Balance {
  available: { amount: number; currency: string }[];
}

function Available(balance: Balance): number | undefined {
  return balance.available.find(({ currency }) => currency === 'usdc')?.amount;
}

/**
 * A request acts as a connected account when it names one in the
 * `Zoneless-Account` header. Stripe's clients name it in `Stripe-Account`,
 * which is read as well.
 */
describe('The connected account of a request', () => {
  let platform: Platform;
  let stripe: Stripe;
  let first: string;
  let second: string;

  function BalanceWith(headers: Record<string, string>) {
    return platform.api.get<Balance>('/balance', { headers });
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Connected account header E2E');
    stripe = StripeClient(platform.apiKey);
    const { api } = platform;

    await api.post('/test_helpers/treasury/topups', { amount: FUNDING });
    first = await CreatePayableAccount(api);
    second = await CreatePayableAccount(api);
    for (const [destination, amount] of [
      [first, FIRST_TRANSFER],
      [second, SECOND_TRANSFER],
    ]) {
      await api.post('/transfers', { amount, currency: 'usdc', destination });
    }
  });

  it('is read from the Stripe-Account header', async () => {
    const { data } = await BalanceWith({ 'Stripe-Account': first });

    expect(Available(data)).toBe(FIRST_TRANSFER);
  });

  it('is the one in Zoneless-Account when a request has both headers', async () => {
    const { data } = await BalanceWith({
      'Stripe-Account': first,
      'Zoneless-Account': second,
    });

    expect(Available(data)).toBe(SECOND_TRANSFER);
  });

  it('is refused in Stripe-Account when it is no account of the platform', async () => {
    const other = await CreatePlatform('Connected account header E2E other');

    await expect(
      other.api.get('/balance', { headers: { 'Stripe-Account': first } })
    ).rejects.toMatchObject({
      response: {
        status: 404,
        data: { error: { type: 'invalid_request_error' } },
      },
    });
  });

  describe("named by Stripe's own Node client", () => {
    it('has its balance retrieved', async () => {
      const balance = await stripe.balance.retrieve(
        {},
        { stripeAccount: first }
      );

      expect(Available(balance)).toBe(FIRST_TRANSFER);
    });

    it('is paid out, where the header is required', async () => {
      const payout = await stripe.payouts.create(
        { amount: PAYOUT, currency: 'usdc' },
        { stripeAccount: second }
      );

      expect(payout).toMatchObject({ object: 'payout', amount: PAYOUT });
      expect(await GetAvailable(platform.api, second)).toBe(
        SECOND_TRANSFER - PAYOUT
      );
      expect(await GetAvailable(platform.api, first)).toBe(FIRST_TRANSFER);
    });
  });
});
