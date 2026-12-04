import Stripe from 'stripe';
import { Zoneless } from '../index';

/**
 * Gives Stripe's Node SDK and this one the same failure and compares the
 * errors they throw. A `catch` written for Stripe's SDK has to work here with
 * `Stripe` in the names of the classes changed to `Zoneless`.
 */

interface Failure {
  status: number;
  type: string;
  code?: string;
  param?: string;
}

/** The responses for which the API and Stripe's agree on the status and the type. */
const FAILURES: Failure[] = [
  { status: 400, type: 'invalid_request_error', param: 'email' },
  { status: 400, type: 'invalid_request_error', code: 'parameter_missing' },
  { status: 404, type: 'invalid_request_error', code: 'resource_missing' },
  { status: 400, type: 'idempotency_error' },
  { status: 401, type: 'invalid_request_error' },
  { status: 403, type: 'invalid_request_error' },
  { status: 429, type: 'rate_limit_error' },
  { status: 500, type: 'api_error' },
  { status: 503, type: 'api_error' },
];

/** Stripe has these for OAuth, which Zoneless does not have. */
const OAUTH_ERRORS = [
  'StripeOAuthError',
  'StripeInvalidGrantError',
  'StripeInvalidClientError',
  'StripeOAuthInvalidRequestError',
  'StripeInvalidScopeError',
  'StripeUnsupportedGrantTypeError',
  'StripeUnsupportedResponseTypeError',
];

const REQUEST_ID = 'req_1';

function Unbranded(name: unknown): string {
  return String(name).replace(/^(Stripe|Zoneless)/, '');
}

/** What a `catch` reads of an error. */
function Caught(error: unknown): object {
  const { constructor, type, rawType, code, param, statusCode, requestId } =
    error as Record<string, unknown>;
  return {
    class: Unbranded(constructor.name),
    type: Unbranded(type),
    rawType,
    code,
    param,
    statusCode,
    requestId,
  };
}

async function Rejection(promise: Promise<unknown>): Promise<unknown> {
  return promise.then(
    () => undefined,
    (error: unknown) => error
  );
}

describe("The errors of the Node SDK and of Stripe's", () => {
  let Respond: () => Promise<Response>;
  const Fetch = async (): Promise<Response> => Respond();
  const stripe = new Stripe('sk_test_123', {
    httpClient: Stripe.createFetchHttpClient(Fetch as typeof fetch),
    maxNetworkRetries: 0,
    telemetry: false,
  });
  const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com', {
    maxNetworkRetries: 0,
  });

  beforeEach(() => {
    jest.spyOn(globalThis, 'fetch').mockImplementation(Fetch);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(FAILURES)(
    'are of the same class for a $status $type $code',
    async ({ status, ...error }) => {
      Respond = async () =>
        new Response(JSON.stringify({ error: { ...error, message: 'No' } }), {
          status,
          headers: { 'request-id': REQUEST_ID, 'x-request-id': REQUEST_ID },
        });

      const theirs = await Rejection(stripe.customers.retrieve('cus_1'));
      const ours = await Rejection(zoneless.customers.retrieve('cus_1'));

      expect(Caught(ours)).toEqual(Caught(theirs));
      expect(ours).toBeInstanceOf(Zoneless.errors.ZonelessError);
    }
  );

  it('are of the same class for a request that does not arrive', async () => {
    Respond = async () => {
      throw new TypeError('fetch failed');
    };

    const theirs = await Rejection(stripe.customers.retrieve('cus_1'));
    const ours = await Rejection(zoneless.customers.retrieve('cus_1'));

    expect(Caught(ours)).toEqual(Caught(theirs));
    expect(theirs).toBeInstanceOf(Stripe.errors.StripeConnectionError);
  });

  it('are of the same class for a webhook with the wrong signature', () => {
    const payload = JSON.stringify({ id: 'evt_1', object: 'event' });
    const header = `t=${Math.floor(Date.now() / 1000)},v1=deadbeef`;
    const [theirs, ours] = [stripe, zoneless].map((client) => {
      try {
        return client.webhooks.constructEvent(payload, header, 'whsec_1');
      } catch (error) {
        return error;
      }
    });

    expect(Caught(ours)).toEqual(Caught(theirs));
    expect(ours).toMatchObject({ header, payload });
    expect(theirs).toMatchObject({ header, payload });
  });

  it("has a class for each of Stripe's, but for those of OAuth", () => {
    const theirs = Object.keys(Stripe.errors).filter(
      (name) => name.startsWith('Stripe') && !OAUTH_ERRORS.includes(name)
    );

    expect(Object.keys(Zoneless.errors).map(Unbranded).sort()).toEqual(
      theirs.map(Unbranded).sort()
    );
  });
});
