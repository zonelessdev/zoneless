import Stripe from 'stripe';
import { Zoneless } from '../index';

/**
 * Answers the requests of the SDK with one failure after another and counts
 * the attempts it makes. Stripe's Node SDK is given the same answers, and has
 * to make as many.
 */

const MAX_DELAY = 5000;
const CUSTOMER = { id: 'cus_1', object: 'customer' };

type Answer = number | 'no connection';

interface Attempt {
  method?: string;
  idempotencyKey: string | null;
}

function Reply(answer: Answer): Response {
  if (answer === 'no connection') {
    throw new TypeError('fetch failed');
  }
  const body = answer < 300 ? CUSTOMER : { error: { message: 'No' } };
  return new Response(JSON.stringify(body), { status: answer });
}

describe('The retries of the Node SDK', () => {
  let answers: Answer[];
  let attempts: Attempt[];
  const Fetch = async (
    _url: unknown,
    init?: RequestInit
  ): Promise<Response> => {
    attempts.push({
      method: init?.method,
      idempotencyKey: new Headers(init?.headers).get('idempotency-key'),
    });
    // The last answer is given to every attempt after it.
    return Reply(answers.length > 1 ? (answers.shift() as Answer) : answers[0]);
  };
  const Clients = (maxNetworkRetries?: number): [Stripe, Zoneless] => [
    new Stripe('sk_test_123', {
      httpClient: Stripe.createFetchHttpClient(Fetch as typeof fetch),
      maxNetworkRetries,
      telemetry: false,
    }),
    new Zoneless('sk_test_z_key', 'https://api.example.com', {
      maxNetworkRetries,
    }),
  ];

  /** What the call comes to, with the pauses between its attempts skipped. */
  async function Outcome(call: Promise<unknown>): Promise<unknown> {
    let outcome: { value: unknown } | undefined;
    const Keep = (value: unknown): void => {
      outcome = { value };
    };
    call.then(Keep, Keep);
    while (!outcome) {
      await jest.advanceTimersByTimeAsync(MAX_DELAY);
    }
    return outcome.value;
  }

  /** How many attempts a client makes of one call, given the answers. */
  async function Attempts(
    given: Answer[],
    Call: () => Promise<unknown>
  ): Promise<number> {
    answers = [...given];
    attempts = [];
    await Outcome(Call());
    return attempts.length;
  }

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(globalThis, 'fetch').mockImplementation(Fetch);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it.each<[string, Answer[], number]>([
    ['an error of the API', [500, 503, 200], 3],
    ['a conflict', [409, 200], 2],
    ['a request that does not arrive', ['no connection', 200], 2],
    ['an error that goes on', [500], 3],
    ['a connection that stays down', ['no connection'], 3],
    ['a request that is not valid', [400, 200], 1],
    ['an object that is missing', [404, 200], 1],
    ['a key that is wrong', [401, 200], 1],
    ['too many requests', [429, 200], 1],
  ])(
    "makes as many attempts as Stripe's SDK after %s",
    async (_name, given, expected) => {
      const [stripe, zoneless] = Clients(2);

      const theirs = await Attempts(given, () =>
        stripe.customers.retrieve('cus_1')
      );
      const ours = await Attempts(given, () =>
        zoneless.customers.retrieve('cus_1')
      );

      expect(ours).toBe(expected);
      expect(ours).toBe(theirs);
    }
  );

  it("retries twice unless it is told otherwise, as Stripe's SDK does", async () => {
    for (const client of Clients() as Zoneless[]) {
      expect(
        await Attempts([500], () => client.customers.retrieve('cus_1'))
      ).toBe(3);
    }
  });

  it("takes the number for one request, as Stripe's SDK does", async () => {
    const [stripe, zoneless] = Clients(2);
    const [silent, quiet] = Clients(0);

    for (const client of [stripe, zoneless] as Zoneless[]) {
      const options = { maxNetworkRetries: 0 };
      expect(
        await Attempts([500], () =>
          client.customers.retrieve('cus_1', {}, options)
        )
      ).toBe(1);
    }
    for (const client of [silent, quiet] as Zoneless[]) {
      const options = { maxNetworkRetries: 1 };
      expect(
        await Attempts([500], () => client.customers.create({}, options))
      ).toBe(2);
    }
  });

  it('returns what the attempt that worked was answered', async () => {
    const [, zoneless] = Clients(2);
    answers = [500, 200];
    attempts = [];

    expect(await Outcome(zoneless.customers.retrieve('cus_1'))).toEqual(
      CUSTOMER
    );
  });

  it('throws the error of the last attempt', async () => {
    const [, zoneless] = Clients(2);

    answers = [500];
    attempts = [];
    expect(await Outcome(zoneless.customers.retrieve('cus_1'))).toBeInstanceOf(
      Zoneless.errors.ZonelessAPIError
    );

    answers = ['no connection'];
    expect(await Outcome(zoneless.customers.retrieve('cus_1'))).toMatchObject({
      type: 'ZonelessConnectionError',
      message:
        'An error occurred with our connection to Zoneless. Request was retried 2 times.',
    });
  });

  it("sends one idempotency key with every attempt of a POST, as Stripe's SDK does", async () => {
    for (const client of Clients(2) as Zoneless[]) {
      await Attempts([500, 500, 200], () => client.customers.create({}));

      const keys = attempts.map(({ idempotencyKey }) => idempotencyKey);
      expect(keys[0]).toMatch(/^(stripe|zoneless)-node-retry-[0-9a-f-]{36}$/);
      expect(keys).toEqual([keys[0], keys[0], keys[0]]);
    }
  });

  it('keeps the idempotency key it is given', async () => {
    const [, zoneless] = Clients(2);

    await Attempts([500, 200], () =>
      zoneless.customers.create({}, { idempotencyKey: 'key_1' })
    );

    expect(attempts.map(({ idempotencyKey }) => idempotencyKey)).toEqual([
      'key_1',
      'key_1',
    ]);
  });

  it('adds no idempotency key to a request it cannot retry, or to a GET', async () => {
    const [, once] = Clients(0);
    const [, zoneless] = Clients(2);

    await Attempts([200], () => once.customers.create({}));
    expect(attempts).toEqual([{ method: 'POST', idempotencyKey: null }]);

    await Attempts([200], () => zoneless.customers.retrieve('cus_1'));
    expect(attempts).toEqual([{ method: 'GET', idempotencyKey: null }]);
  });

  it('waits longer before each attempt, up to five seconds', async () => {
    const [, zoneless] = Clients(6);
    const Wait = jest.spyOn(globalThis, 'setTimeout');

    await Attempts([500], () => zoneless.customers.retrieve('cus_1'));

    const delays = Wait.mock.calls.map(([, delay]) => delay as number);
    const limits = [500, 1000, 2000, 4000, 5000, 5000];
    expect(delays).toHaveLength(limits.length);
    delays.forEach((delay, index) => {
      expect(delay).toBeGreaterThanOrEqual(Math.max(500, limits[index] / 2));
      expect(delay).toBeLessThanOrEqual(limits[index]);
    });
  });
});
