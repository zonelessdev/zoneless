import { CreatePlatform, GetAvailable, Platform } from '../support/Api';

const AMOUNT = 1500;
const DAY = 24 * 60 * 60;

describe('A subscription that starts with a trial', () => {
  let platform: Platform;
  let product: string;

  const MonthlyPrice = async (trialDays?: number): Promise<string> => {
    const { data } = await platform.api.post('/prices', {
      currency: 'usdc',
      unit_amount: AMOUNT,
      product,
      recurring: { interval: 'month', trial_period_days: trialDays },
    });
    return data.id;
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Trials E2E');
    const { data } = await platform.api.post('/products', { name: 'Atlas' });
    product = data.id;
  });

  it('ends its first period when the trial ends, and again when the trial is moved', async () => {
    const { api } = platform;
    const { data: customer } = await api.post('/customers', {
      name: 'Imogen Achterberg',
    });
    const { data: created } = await api.post('/subscriptions', {
      customer: customer.id,
      items: [{ price: await MonthlyPrice() }],
      trial_period_days: 7,
    });

    expect(created.status).toBe('trialing');
    expect(created.trial_end - created.trial_start).toBe(7 * DAY);
    expect(created.items.data[0].current_period_end).toBe(created.trial_end);

    const later = created.trial_end + 3 * DAY;
    const { data: moved } = await api.post(`/subscriptions/${created.id}`, {
      trial_end: later,
    });

    expect(moved.trial_end).toBe(later);
    expect(moved.items.data[0].current_period_end).toBe(later);
  });

  it('takes the first payment when the trial ends, not a period later', async () => {
    const { api } = platform;
    const { data: session } = await api.post('/checkout/sessions', {
      mode: 'subscription',
      line_items: [{ price: await MonthlyPrice(7), quantity: 1 }],
      success_url: 'https://example.com/thanks',
    });
    const { data: completed } = await api.post(
      `/test_helpers/checkout/sessions/${session.id}/complete`,
      { email: 'imogen@example.com' }
    );
    const path = `/subscriptions/${completed.subscription}`;
    const { data: trialing } = await api.get(path);
    expect(trialing.status).toBe('trialing');
    expect(await GetAvailable(api)).toBe(0);

    // Nothing is due while the trial runs.
    await api.post('/billing/run_for_platform');
    expect(await GetAvailable(api)).toBe(0);

    const { data: ended } = await api.post(path, { trial_end: 'now' });
    await api.post('/billing/run_for_platform');

    const { data: billed } = await api.get(path, {
      params: { expand: ['latest_invoice'] },
    });
    const [item] = billed.items.data;
    expect(billed.status).toBe('active');
    expect(billed.latest_invoice).toMatchObject({
      status: 'paid',
      amount_paid: AMOUNT,
      billing_reason: 'subscription_cycle',
    });
    expect(await GetAvailable(api)).toBe(AMOUNT);
    expect(item.current_period_start).toBe(ended.trial_end);
    expect(item.current_period_end).toBeGreaterThan(ended.trial_end + 27 * DAY);
  });
});
