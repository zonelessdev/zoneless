import { CreatePlatform, Platform } from '../support/Api';

/**
 * The three ways a client may write a list in a query, each of which Stripe
 * accepts: `ids=a,b`, `ids[]=a&ids[]=b` and `ids[0]=a&ids[1]=b`.
 */
const FORMS: [string, (name: string, values: string[]) => string][] = [
  ['separated by commas', (name, values) => `${name}=${values.join(',')}`],
  [
    'in brackets',
    (name, values) => values.map((value) => `${name}[]=${value}`).join('&'),
  ],
  [
    'in indexed brackets',
    (name, values) =>
      values.map((value, index) => `${name}[${index}]=${value}`).join('&'),
  ],
];

describe('A list in a query', () => {
  let platform: Platform;
  let products: string[];
  let lookupKeys: string[];
  let price: string;

  async function Ids(path: string): Promise<string[]> {
    const { data } = await platform.api.get<{ data: { id: string }[] }>(path);
    return data.data.map((item) => item.id).sort();
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Query lists E2E');
    products = [];
    lookupKeys = [];
    for (const name of ['Notebook', 'Pencil', 'Eraser']) {
      const { data: product } = await platform.api.post('/products', { name });
      const lookupKey = `${name.toLowerCase()}_${product.id}`;
      const { data: created } = await platform.api.post('/prices', {
        product: product.id,
        unit_amount: 500,
        currency: 'usdc',
        lookup_key: lookupKey,
      });
      products.push(product.id);
      lookupKeys.push(lookupKey);
      price = created.id;
    }
  });

  it.each(FORMS)('filters products by IDs %s', async (_, Query) => {
    const wanted = products.slice(0, 2);

    expect(await Ids(`/products?${Query('ids', wanted)}`)).toEqual(
      [...wanted].sort()
    );
  });

  it.each(FORMS)('filters prices by lookup keys %s', async (_, Query) => {
    const { data } = await platform.api.get<{
      data: { lookup_key: string }[];
    }>(`/prices?${Query('lookup_keys', lookupKeys.slice(1))}`);

    expect(data.data.map((each) => each.lookup_key).sort()).toEqual(
      lookupKeys.slice(1).sort()
    );
  });

  it.each(FORMS)('filters events by types %s', async (_, Query) => {
    const types = ['product.created', 'price.created'];
    const { data } = await platform.api.get<{ data: { type: string }[] }>(
      `/events?limit=100&${Query('types', types)}`
    );

    const listed = new Set(data.data.map((event) => event.type));
    expect([...listed].sort()).toEqual([...types].sort());
    expect(data.data).toHaveLength(6);
  });

  it.each(FORMS)('expands fields named %s', async (_, Query) => {
    const { data } = await platform.api.get<{ product: { object: string } }>(
      `/prices/${price}?${Query('expand', ['product'])}`
    );

    expect(data.product.object).toBe('product');
  });
});
