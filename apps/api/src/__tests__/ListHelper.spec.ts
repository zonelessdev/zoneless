import { Database } from '../modules/Database';
import {
  ListHelper,
  PageOf,
  PageOptions,
  ParseQueryArray,
} from '../utils/ListHelper';

interface Item {
  id: string;
  created: number;
}

const ITEMS: Item[] = [
  { id: 'cus_c', created: 30 },
  { id: 'cus_b', created: 20 },
  { id: 'cus_a', created: 20 },
];

describe('ListHelper', () => {
  const db = new Database() as jest.Mocked<Database>;
  const helper = new ListHelper<Item>(db, {
    collection: 'Customers',
    urlPath: '/v1/customers',
  });

  beforeEach(() => {
    jest.resetAllMocks();
    db.Get.mockResolvedValue(ITEMS[1]);
    db.Query.mockResolvedValue(ITEMS);
  });

  it('orders items that share a timestamp by their document ID', async () => {
    await helper.List({ account: 'acct_1' });

    expect(db.Query).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: [
          { key: 'created', direction: 'desc' },
          { key: '_id', direction: 'desc' },
        ],
      })
    );
  });

  it('starts after the cursor item itself, not after its timestamp', async () => {
    await helper.List({ startingAfter: 'cus_b' });

    expect(db.Query).toHaveBeenCalledWith(
      expect.objectContaining({ startAfter: 'cus_b' })
    );
  });

  it('refuses a cursor that is an item of another account', async () => {
    db.Get.mockResolvedValue({ ...ITEMS[1], account: 'acct_2' });

    await expect(
      helper.List({ account: 'acct_1', startingAfter: 'cus_b' })
    ).rejects.toThrow('Invalid starting_after ID');
    expect(db.Query).not.toHaveBeenCalled();
  });

  it('takes a cursor that is an item of the account', async () => {
    db.Get.mockResolvedValue({ ...ITEMS[1], account: 'acct_1' });

    await helper.List({ account: 'acct_1', startingAfter: 'cus_b' });

    expect(db.Query).toHaveBeenCalledWith(
      expect.objectContaining({ startAfter: 'cus_b' })
    );
  });

  it('falls back to ten items for a limit that is not a whole number', async () => {
    for (const limit of [NaN, 2.5]) {
      await helper.List({ account: 'acct_1', limit });
    }

    expect(db.Query.mock.calls.map(([query]) => query.limit)).toEqual([11, 11]);
  });

  it('reads a limit below 1 as 1, and one above 100 as 100', async () => {
    for (const limit of [0, -5, 101, 1000]) {
      await helper.List({ account: 'acct_1', limit });
    }

    expect(db.Query.mock.calls.map(([query]) => query.limit)).toEqual([
      2, 2, 101, 101,
    ]);
  });

  it('reads backwards from ending_before and returns the page in list order', async () => {
    db.Query.mockResolvedValue([ITEMS[1], ITEMS[0]]);

    const result = await helper.List({ endingBefore: 'cus_a' });

    expect(db.Query).toHaveBeenCalledWith(
      expect.objectContaining({
        startAfter: 'cus_a',
        orderBy: [
          { key: 'created', direction: 'asc' },
          { key: '_id', direction: 'asc' },
        ],
      })
    );
    expect(result.data).toEqual([ITEMS[0], ITEMS[1]]);
  });

  it('reports more items when the query finds one beyond the limit', async () => {
    const result = await helper.List({ limit: 2 });

    expect(db.Query).toHaveBeenCalledWith(
      expect.objectContaining({ limit: 3 })
    );
    expect(result).toMatchObject({ has_more: true, data: ITEMS.slice(0, 2) });
  });

  it('turns a range into one condition for each of its ends', async () => {
    await helper.List({
      created: { gte: 10, lt: 20 },
      ranges: { amount: 500, arrival_date: undefined },
    });

    expect(db.Query).toHaveBeenCalledWith(
      expect.objectContaining({
        parameters: [
          { key: 'created', operator: '>=', value: 10 },
          { key: 'created', operator: '<', value: 20 },
          { key: 'amount', operator: '==', value: 500 },
        ],
      })
    );
  });

  it.each([
    [{ startingAfter: 'cus_missing' }, 'Invalid starting_after ID'],
    [{ endingBefore: 'cus_missing' }, 'Invalid ending_before ID'],
  ])('rejects a cursor that does not exist', async (options, message) => {
    db.Get.mockResolvedValue(null);

    await expect(helper.List(options)).rejects.toThrow(message);
  });
});

describe('PageOf', () => {
  const items = ['txi_1', 'txi_2', 'txi_3', 'txi_4'].map((id) => ({ id }));
  const Page = (options: PageOptions) => {
    const { data, has_more } = PageOf(items, options, '/v1/tax_ids');
    return [data.map(({ id }) => id), has_more];
  };

  it.each([
    [{}, ['txi_1', 'txi_2', 'txi_3', 'txi_4'], false],
    [{ limit: 2 }, ['txi_1', 'txi_2'], true],
    [{ limit: 2, startingAfter: 'txi_2' }, ['txi_3', 'txi_4'], false],
    [{ limit: 2, endingBefore: 'txi_4' }, ['txi_2', 'txi_3'], true],
    [{ limit: 2, endingBefore: 'txi_3' }, ['txi_1', 'txi_2'], false],
    [{ endingBefore: 'txi_1' }, [], false],
  ])('takes the page %j asks for', (options, ids, hasMore) => {
    expect(Page(options)).toEqual([ids, hasMore]);
  });

  it('refuses a cursor that is not in the list, and two at once', () => {
    expect(() => Page({ startingAfter: 'txi_5' })).toThrow('no item txi_5');
    expect(() =>
      Page({ startingAfter: 'txi_1', endingBefore: 'txi_3' })
    ).toThrow('both starting_after and ending_before');
  });
});

describe('ParseQueryArray', () => {
  it.each([
    ['separated by commas', 'prod_1,prod_2'],
    [
      'in brackets, which the query parser gives as an array',
      ['prod_1', 'prod_2'],
    ],
    [
      'with indexes far apart, which it gives as an object',
      { 0: 'prod_1', 40: 'prod_2' },
    ],
    ['partly in brackets and partly separated by commas', ['prod_1,prod_2']],
    ['with spaces and an item given twice', ' prod_1 , prod_2,prod_1,'],
  ])('reads a list %s', (_, value) => {
    expect(ParseQueryArray(value)).toEqual(['prod_1', 'prod_2']);
  });

  it('reads a single value as a list of one', () => {
    expect(ParseQueryArray('prod_1')).toEqual(['prod_1']);
  });

  it.each([
    ['is missing', undefined],
    ['is empty', ''],
    ['is only commas', ' , '],
    ['is an empty list', []],
    ['holds no text', [{ nested: 'prod_1' }, 5]],
  ])('reads nothing from a parameter that %s', (_, value) => {
    expect(ParseQueryArray(value)).toBeUndefined();
  });
});
