import type { ListResponse } from '@zoneless/shared-types';

/** Called with each item of a list. Returning `false` stops the paging. */
export type AutoPagingHandler<T> = (
  item: T
) => boolean | void | Promise<boolean | void>;

/**
 * What a list method returns: the promise of its first page, which also
 * gives every item of the list, page after page, as Stripe's SDK does.
 *
 * ```typescript
 * for await (const customer of zoneless.customers.list()) {
 *   console.log(customer.id);
 * }
 * ```
 */
export interface ApiListPromise<T>
  extends Promise<ListResponse<T>>,
    AsyncIterableIterator<T> {
  /** Calls the handler with each item until it returns `false` or the list ends. */
  autoPagingEach(handler: AutoPagingHandler<T>): Promise<void>;
  /** Collects the items of the list, up to `limit` of them. */
  autoPagingToArray(options: { limit: number }): Promise<T[]>;
}

/** The parameters that place a page in its list. */
interface PageParams {
  starting_after?: string;
  ending_before?: string;
}

const MAX_ARRAY_LIMIT = 10_000;

/**
 * Makes the promise of a list's first page able to walk the whole list.
 * `FetchPage` requests a page with the parameters it is given.
 */
export function ListPromise<T>(
  params: (object & PageParams) | undefined,
  FetchPage: (params?: object) => Promise<ListResponse<T>>
): ApiListPromise<T> {
  // A list asked for with `ending_before` is walked backwards, as it is paged.
  const isBackwards = Boolean(params?.ending_before);
  const firstPage = FetchPage(params);
  let page = firstPage;
  let index = 0;
  let last: Promise<IteratorResult<T>> = Promise.resolve({
    done: true,
    value: undefined,
  });

  async function Advance(): Promise<IteratorResult<T>> {
    const { data, has_more: hasMore } = await page;
    if (index < data.length) {
      const value = data[isBackwards ? data.length - 1 - index : index];
      index += 1;
      return { done: false, value };
    }
    if (!hasMore || data.length === 0) {
      return { done: true, value: undefined };
    }
    const edge = data[isBackwards ? 0 : data.length - 1] as { id: string };
    page = FetchPage({
      ...params,
      [isBackwards ? 'ending_before' : 'starting_after']: edge.id,
    });
    index = 0;
    return Advance();
  }

  const paging = {
    // Each call waits for the one before it, so that two calls made together
    // do not both turn the page.
    next(): Promise<IteratorResult<T>> {
      last = last.then(Advance, Advance);
      return last;
    },

    async return(): Promise<IteratorResult<T>> {
      return { done: true, value: undefined };
    },

    [Symbol.asyncIterator](): AsyncIterableIterator<T> {
      return paging;
    },

    async autoPagingEach(handler: AutoPagingHandler<T>): Promise<void> {
      for await (const item of paging) {
        if ((await handler(item)) === false) {
          return;
        }
      }
    },

    async autoPagingToArray(options: { limit: number }): Promise<T[]> {
      const limit = options?.limit;
      if (!limit) {
        throw new Error('autoPagingToArray needs a `limit`.');
      }
      if (limit > MAX_ARRAY_LIMIT) {
        throw new Error(
          `autoPagingToArray takes a \`limit\` of at most ${MAX_ARRAY_LIMIT}. Use autoPagingEach for a longer list.`
        );
      }
      const items: T[] = [];
      await paging.autoPagingEach((item) => {
        items.push(item);
        return items.length < limit;
      });
      return items;
    },
  };

  return Object.assign(firstPage, paging);
}
