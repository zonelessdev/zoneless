import { AxiosInstance } from 'axios';
import { CreatePlatform, Platform } from '../support/Api';

const CUSTOMERS = 7;

interface Page {
  data: { id: string }[];
  has_more: boolean;
}

/** Follows `starting_after` from the first page to the last. */
async function PageForwards(
  api: AxiosInstance,
  path: string,
  limit: number
): Promise<string[]> {
  const ids: string[] = [];
  let page: Page = { data: [], has_more: true };
  while (page.has_more) {
    ({ data: page } = await api.get<Page>(path, {
      params: { limit, starting_after: ids[ids.length - 1] },
    }));
    ids.push(...page.data.map((item) => item.id));
  }
  return ids;
}

async function ListAll(api: AxiosInstance, path: string): Promise<string[]> {
  const { data } = await api.get<Page>(path, { params: { limit: 100 } });
  expect(data.has_more).toBe(false);
  return data.data.map((item) => item.id);
}

// The customers are created within a second or two, so most of them share a
// `created` timestamp. A cursor has to tell them apart.
describe('Paging and filtering a list', () => {
  let platform: Platform;
  let created: string[];

  beforeAll(async () => {
    platform = await CreatePlatform('Pagination E2E');
    created = [];
    for (let index = 0; index < CUSTOMERS; index++) {
      const { data } = await platform.api.post('/customers', {
        email: `customer${index}@example.com`,
      });
      created.push(data.id);
    }
  });

  it('lists the newest first', async () => {
    expect(await ListAll(platform.api, '/customers')).toEqual(
      [...created].reverse()
    );
  });

  it.each([1, 2, 3])(
    'reaches every customer once, %i at a time',
    async (limit) => {
      expect(await PageForwards(platform.api, '/customers', limit)).toEqual(
        [...created].reverse()
      );
    }
  );

  it('returns the page just before an ending_before cursor', async () => {
    const all = await ListAll(platform.api, '/customers');

    const { data: middle } = await platform.api.get<Page>('/customers', {
      params: { limit: 2, ending_before: all[4] },
    });
    const { data: first } = await platform.api.get<Page>('/customers', {
      params: { limit: 2, ending_before: all[2] },
    });
    const { data: none } = await platform.api.get<Page>('/customers', {
      params: { limit: 2, ending_before: all[0] },
    });

    expect(middle.data.map((item) => item.id)).toEqual([all[2], all[3]]);
    expect(middle.has_more).toBe(true);
    expect(first.data.map((item) => item.id)).toEqual([all[0], all[1]]);
    expect(first.has_more).toBe(false);
    expect(none).toMatchObject({ data: [], has_more: false });
  });

  it('reaches every event once', async () => {
    const all = await ListAll(platform.api, '/events');

    expect(all).toHaveLength(CUSTOMERS);
    expect(await PageForwards(platform.api, '/events', 2)).toEqual(all);
  });

  it.each([
    ['a range that holds them all', -60, 60, CUSTOMERS],
    ['a range that starts after them', 60, 120, 0],
    ['a range that ends before them', -120, -60, 0],
  ])('applies both ends of %s', async (_, from, to, expected) => {
    const { data: newest } = await platform.api.get(`/customers/${created[0]}`);

    const { data } = await platform.api.get<Page>('/customers', {
      params: {
        limit: 100,
        created: { gte: newest.created + from, lte: newest.created + to },
      },
    });

    expect(data.data).toHaveLength(expected);
  });

  it('matches an exact created timestamp', async () => {
    const { data: all } = await platform.api.get<{
      data: { id: string; created: number }[];
    }>('/customers', { params: { limit: 100 } });
    const at = all.data[0].created;

    const { data } = await platform.api.get<Page>('/customers', {
      params: { limit: 100, created: at },
    });
    const { data: later } = await platform.api.get<Page>('/customers', {
      params: { limit: 100, created: at + 3600 },
    });

    expect(data.data.map((item) => item.id)).toEqual(
      all.data.filter((item) => item.created === at).map((item) => item.id)
    );
    expect(later.data).toEqual([]);
  });

  it('keeps a filter while paging', async () => {
    const { data } = await platform.api.get<Page>('/customers', {
      params: { limit: 100, email: 'customer3@example.com' },
    });

    expect(data.data.map((item) => item.id)).toEqual([created[3]]);
    expect(
      await PageForwards(platform.api, '/events?type=customer.created', 3)
    ).toHaveLength(CUSTOMERS);
  });
});

// The products are created last, so the newest events are not the ones the
// filters below ask for. A filter has to look past them.
describe('Filtering events by type', () => {
  const OLDER = 3;
  let platform: Platform;

  beforeAll(async () => {
    platform = await CreatePlatform('Event filters E2E');
    for (let index = 0; index < OLDER; index++) {
      await platform.api.post('/customers', {
        email: `customer${index}@example.com`,
      });
    }
    await platform.api.post('/products', { name: 'Field Notebook' });
    await platform.api.post('/products', { name: 'Pencil Case' });
  });

  it('fills a page with the types asked for', async () => {
    const { data } = await platform.api.get('/events', {
      params: { limit: 2, types: ['customer.created', 'customer.updated'] },
    });

    expect(data.data.map((event: { type: string }) => event.type)).toEqual([
      'customer.created',
      'customer.created',
    ]);
    expect(data.has_more).toBe(true);
  });

  it('pages through the types asked for', async () => {
    expect(
      await PageForwards(platform.api, '/events?types[]=customer.created', 2)
    ).toHaveLength(OLDER);
  });

  it('matches a wildcard against every event, not only the newest', async () => {
    const { data } = await platform.api.get('/events', {
      params: { limit: OLDER, type: 'customer.*' },
    });

    expect(data.data).toHaveLength(OLDER);
    expect(data.has_more).toBe(false);
  });
});

describe('Filtering top-ups by amount', () => {
  const AMOUNTS = [1000, 5000, 9000];
  let platform: Platform;

  beforeAll(async () => {
    platform = await CreatePlatform('Top-up filters E2E');
    for (const amount of AMOUNTS) {
      await platform.api.post('/test_helpers/treasury/topups', { amount });
    }
  });

  it.each([
    ['an exact amount', 5000, [5000]],
    ['a lower bound', { gte: 5000 }, [5000, 9000]],
    ['both ends of a range', { gt: 1000, lt: 9000 }, [5000]],
  ])('matches %s', async (_, amount, expected) => {
    const { data } = await platform.api.get('/topups', {
      params: { limit: 100, amount },
    });

    expect(
      data.data.map((topup: { amount: number }) => topup.amount).sort()
    ).toEqual(expected);
  });
});

describe('Filtering subscriptions by their current period', () => {
  interface Subscription {
    id: string;
    items: {
      data: { current_period_end: number; current_period_start: number }[];
    };
  }

  let platform: Platform;
  let monthly: Subscription;
  let yearly: Subscription;

  async function Matching(params: object): Promise<string[]> {
    const { data } = await platform.api.get<{ data: Subscription[] }>(
      '/subscriptions',
      { params: { limit: 100, ...params } }
    );
    return data.data.map((subscription) => subscription.id).sort();
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Subscription period filters E2E');
    const { data: customer } = await platform.api.post('/customers', {
      email: 'period.filters@example.com',
    });
    const subscriptions: Subscription[] = [];
    for (const interval of ['month', 'year']) {
      const { data: price } = await platform.api.post('/prices', {
        currency: 'usdc',
        unit_amount: 1500,
        recurring: { interval },
        product_data: { name: `Billed each ${interval}` },
      });
      const { data: subscription } = await platform.api.post('/subscriptions', {
        customer: customer.id,
        items: [{ price: price.id }],
        collection_method: 'send_invoice',
        days_until_due: 30,
      });
      subscriptions.push(subscription);
    }
    [monthly, yearly] = subscriptions;
  });

  it('matches the end of the period, exactly or within a range', async () => {
    const monthEnd = monthly.items.data[0].current_period_end;
    const yearEnd = yearly.items.data[0].current_period_end;

    expect(await Matching({ current_period_end: monthEnd })).toEqual([
      monthly.id,
    ]);
    expect(await Matching({ current_period_end: { gt: monthEnd } })).toEqual([
      yearly.id,
    ]);
    expect(await Matching({ current_period_end: { gt: yearEnd } })).toEqual([]);
  });

  it('matches the start of the period', async () => {
    const starts = [monthly, yearly].map(
      (subscription) => subscription.items.data[0].current_period_start
    );
    const both = [monthly.id, yearly.id].sort();

    expect(
      await Matching({ current_period_start: { gte: Math.min(...starts) } })
    ).toEqual(both);
    expect(
      await Matching({ current_period_start: { gt: Math.max(...starts) } })
    ).toEqual([]);
  });
});

describe('Filtering invoices by when they are due', () => {
  interface Invoice {
    id: string;
    due_date: number;
  }

  let platform: Platform;
  let soon: Invoice;
  let later: Invoice;

  async function Matching(dueDate: object | number): Promise<string[]> {
    const { data } = await platform.api.get<{ data: Invoice[] }>('/invoices', {
      params: { limit: 100, due_date: dueDate },
    });
    return data.data.map((invoice) => invoice.id).sort();
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Invoice due date filters E2E');
    const { data: customer } = await platform.api.post('/customers', {
      email: 'due.date.filters@example.com',
    });
    const invoices: Invoice[] = [];
    for (const days of [7, 30]) {
      const { data: invoice } = await platform.api.post('/invoices', {
        customer: customer.id,
        collection_method: 'send_invoice',
        days_until_due: days,
      });
      invoices.push(invoice);
    }
    [soon, later] = invoices;
  });

  it('matches a due date exactly or within a range', async () => {
    expect(soon.due_date).toBeLessThan(later.due_date);
    expect(await Matching(soon.due_date)).toEqual([soon.id]);
    expect(await Matching({ gt: soon.due_date })).toEqual([later.id]);
    expect(await Matching({ lte: later.due_date })).toEqual(
      [soon.id, later.id].sort()
    );
    expect(await Matching({ gt: later.due_date })).toEqual([]);
  });
});
