import type { ListResponse } from '@zoneless/shared-types';
import { ListPromise } from '../ListPromise';

interface Item {
  id: string;
}

interface PageParams {
  limit?: number;
  starting_after?: string;
  ending_before?: string;
}

const IDS = ['e', 'd', 'c', 'b', 'a'];

/** Pages through `IDS`, newest first, the way the API does. */
function Pages(requests: PageParams[]) {
  return async (params: PageParams = {}): Promise<ListResponse<Item>> => {
    requests.push(params);
    const limit = params.limit ?? 2;
    const { starting_after: after, ending_before: before } = params;
    const start = after ? IDS.indexOf(after) + 1 : 0;
    const end = before ? IDS.indexOf(before) : IDS.length;
    const window = IDS.slice(start, end);
    const page = before ? window.slice(-limit) : window.slice(0, limit);
    return {
      object: 'list',
      url: '/v1/items',
      has_more: page.length < window.length,
      data: page.map((id) => ({ id })),
    };
  };
}

describe('ListPromise', () => {
  let requests: PageParams[];

  function List(params?: PageParams) {
    return ListPromise<Item>(params, Pages(requests));
  }

  async function Ids(items: AsyncIterable<Item>): Promise<string[]> {
    const ids: string[] = [];
    for await (const item of items) {
      ids.push(item.id);
    }
    return ids;
  }

  beforeEach(() => {
    requests = [];
  });

  it('is still the promise of the first page', async () => {
    const page = await List({ limit: 2 });

    expect(page.data).toEqual([{ id: 'e' }, { id: 'd' }]);
    expect(requests).toEqual([{ limit: 2 }]);
  });

  it('gives every item, asking for each page after the last item', async () => {
    expect(await Ids(List({ limit: 2 }))).toEqual(IDS);
    expect(requests).toEqual([
      { limit: 2 },
      { limit: 2, starting_after: 'd' },
      { limit: 2, starting_after: 'b' },
    ]);
  });

  it('walks backwards from `ending_before`', async () => {
    expect(await Ids(List({ limit: 2, ending_before: 'a' }))).toEqual([
      'b',
      'c',
      'd',
      'e',
    ]);
    expect(requests[1]).toEqual({ limit: 2, ending_before: 'c' });
  });

  it('stops asking for pages when the loop is left', async () => {
    for await (const item of List({ limit: 2 })) {
      if (item.id === 'e') {
        break;
      }
    }

    expect(requests).toHaveLength(1);
  });

  it('calls a handler with each item until it returns false', async () => {
    const seen: string[] = [];

    await List({ limit: 2 }).autoPagingEach((item) => {
      seen.push(item.id);
      return item.id !== 'c';
    });

    expect(seen).toEqual(['e', 'd', 'c']);
  });

  it('collects items into an array up to a limit', async () => {
    const items = await List({ limit: 2 }).autoPagingToArray({ limit: 3 });

    expect(items.map(({ id }) => id)).toEqual(['e', 'd', 'c']);
  });

  it('needs a limit of at most 10,000 for an array', async () => {
    const list = List();

    await expect(
      list.autoPagingToArray({} as { limit: number })
    ).rejects.toThrow(/needs a `limit`/);
    await expect(list.autoPagingToArray({ limit: 10_001 })).rejects.toThrow(
      /at most 10000/
    );
  });

  it('gives each item once when `next` is called twice together', async () => {
    const list = List({ limit: 1 });

    const [first, second] = await Promise.all([list.next(), list.next()]);

    expect([first.value.id, second.value.id]).toEqual(['e', 'd']);
  });
});
