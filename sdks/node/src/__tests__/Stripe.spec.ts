import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSdkServices, NodeCall, type SdkMethod } from '@zoneless/openapi';
import Stripe from 'stripe';
import { Zoneless } from '../index';

/**
 * Makes each call both through Stripe's Node SDK and through this one, and
 * compares the requests they send. A call written for Stripe's SDK has to
 * work here unchanged: the same method, the same arguments in the same
 * order, the same route.
 *
 * The endpoints only Zoneless has are left out. Stripe's SDK is a dev
 * dependency for this test alone.
 */

interface Operation {
  'x-zoneless-extension'?: boolean;
  responses: Record<string, { content?: Record<string, { schema: object }> }>;
}

interface SentRequest {
  line: string;
  account?: string;
  idempotencyKey?: string;
}

type Call = (...args: unknown[]) => Promise<unknown>;

const OPTIONS = { idempotencyKey: 'key_1', stripeAccount: 'acct_123' };

const spec = JSON.parse(
  readFileSync(join(__dirname, '../../../../libs/openapi/openapi.json'), 'utf8')
);

const operations = BuildSdkServices<Operation>(spec)
  .all.flatMap((service) =>
    service.methods.map(
      (method) => [NodeCall(service, method), method] as const
    )
  )
  .filter(([, method]) => !method.operation['x-zoneless-extension']);

/** What a request says. An idempotency key only matters on a POST. */
function Sent(url: unknown, init?: RequestInit): SentRequest {
  const headers = new Headers(init?.headers);
  const key = headers.get('idempotency-key');
  return {
    line: `${init?.method} ${new URL(String(url)).pathname}`,
    account:
      headers.get('stripe-account') ??
      headers.get('zoneless-account') ??
      undefined,
    ...(init?.method === 'POST' && key && { idempotencyKey: key }),
  };
}

/** The method at `accounts.createPerson` of a client, bound to its resource. */
function MethodAt(client: object, call: string): Call | undefined {
  const names = call.split('.');
  const owner = names
    .slice(0, -1)
    .reduce<unknown>(
      (target, name) => (target as Record<string, unknown> | undefined)?.[name],
      client
    ) as Record<string, Call> | undefined;
  return owner?.[names[names.length - 1]]?.bind(owner);
}

/** The call as an integration makes it: the IDs, the parameters, the options. */
function Arguments(method: SdkMethod<Operation>): unknown[] {
  return [...method.pathParams.map((_, index) => `id_${index}`), {}, OPTIONS];
}

function RequestLine(method: SdkMethod<Operation>): string {
  const path = method.pathParams.reduce(
    (filled, name, index) => filled.replace(`{${name}}`, `id_${index}`),
    method.path
  );
  return `${method.httpMethod.toUpperCase()} ${path}`;
}

describe("The Node SDK and Stripe's", () => {
  let sent: SentRequest | undefined;
  const Record = async (
    url: unknown,
    init?: RequestInit
  ): Promise<Response> => {
    sent = Sent(url, init);
    return new Response(JSON.stringify({ object: 'list', data: [] }), {
      headers: { 'content-type': 'application/json' },
    });
  };
  const stripe = new Stripe('sk_test_123', {
    httpClient: Stripe.createFetchHttpClient(Record as typeof fetch),
    maxNetworkRetries: 0,
    telemetry: false,
  });
  const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com');

  beforeEach(() => {
    sent = undefined;
    jest.spyOn(globalThis, 'fetch').mockImplementation(Record);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function Expected(method: SdkMethod<Operation>): SentRequest {
    return {
      line: RequestLine(method),
      account: OPTIONS.stripeAccount,
      ...(method.httpMethod === 'post' && {
        idempotencyKey: OPTIONS.idempotencyKey,
      }),
    };
  }

  it.each(operations)(
    "%s is a method of Stripe's SDK",
    async (call, method) => {
      await MethodAt(stripe, call)?.(...Arguments(method));

      expect(sent).toEqual(Expected(method));
    }
  );

  it.each(operations)(
    '%s takes the arguments Stripe does',
    async (call, method) => {
      await MethodAt(zoneless, call)?.(...Arguments(method));

      expect(sent).toEqual(Expected(method));
    }
  );

  it.each(operations.filter(([, method]) => method.isList))(
    "%s returns a list with the helpers Stripe's has",
    (call, method) => {
      const [theirs, ours] = [stripe, zoneless].map(
        (client) => MethodAt(client, call)?.(...Arguments(method)) as object
      );

      expect(Object.keys(ours).sort()).toEqual(Object.keys(theirs).sort());
      expect(Symbol.asyncIterator in ours).toBe(Symbol.asyncIterator in theirs);
    }
  );
});
