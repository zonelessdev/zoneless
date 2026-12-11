import {
  WebhookSignatureVerificationError,
  Zoneless,
  ZonelessApiError,
  ZonelessError,
} from '../index';

const { errors } = Zoneless;

type ErrorClass = new (...args: never[]) => ZonelessError;

function Respond(status: number, body: unknown): jest.SpyInstance {
  return jest.spyOn(globalThis, 'fetch').mockImplementation(
    async () =>
      new Response(typeof body === 'string' ? body : JSON.stringify(body), {
        status,
        headers: { 'x-request-id': 'req_z_1' },
      })
  );
}

async function Rejection(promise: Promise<unknown>): Promise<unknown> {
  return promise.then(
    () => undefined,
    (error: unknown) => error
  );
}

describe('The errors of the Node SDK', () => {
  const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com', {
    maxNetworkRetries: 0,
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each<[number, string, ErrorClass]>([
    [400, 'invalid_request_error', errors.ZonelessInvalidRequestError],
    [404, 'invalid_request_error', errors.ZonelessInvalidRequestError],
    [401, 'invalid_request_error', errors.ZonelessAuthenticationError],
    [403, 'invalid_request_error', errors.ZonelessPermissionError],
    [429, 'invalid_request_error', errors.ZonelessRateLimitError],
    [400, 'idempotency_error', errors.ZonelessIdempotencyError],
    [409, 'invalid_request_error', errors.ZonelessInvalidRequestError],
    [410, 'invalid_request_error', errors.ZonelessInvalidRequestError],
    [402, 'card_error', errors.ZonelessAPIError],
    [500, 'api_error', errors.ZonelessAPIError],
  ])('throws for a %i %s its own class', async (status, type, Expected) => {
    Respond(status, { error: { type, message: 'Not this time' } });

    const error = await Rejection(zoneless.customers.retrieve('cus_z_1'));

    expect(error).toBeInstanceOf(Expected);
    expect(error).toBeInstanceOf(ZonelessError);
    expect(error).toMatchObject({
      type: Expected.name,
      name: Expected.name,
      rawType: type,
      statusCode: status,
    });
  });

  it('keeps what the API said of the error, and the response it came in', async () => {
    Respond(400, {
      error: {
        type: 'invalid_request_error',
        message: 'Email is required',
        code: 'parameter_missing',
        param: 'email',
      },
    });

    const error = await Rejection(zoneless.customers.create({}));

    expect(error).toMatchObject({
      message: 'Email is required',
      code: 'parameter_missing',
      param: 'email',
      statusCode: 400,
      requestId: 'req_z_1',
      headers: expect.objectContaining({ 'x-request-id': 'req_z_1' }),
    });
  });

  it('throws an API error for a response that is not JSON', async () => {
    Respond(502, '<html>Bad gateway</html>');

    const error = await Rejection(zoneless.customers.list());

    expect(error).toBeInstanceOf(errors.ZonelessAPIError);
    expect(error).toMatchObject({ statusCode: 502, requestId: 'req_z_1' });
  });

  it('throws a connection error for a request that does not arrive', async () => {
    const cause = new TypeError('fetch failed');
    jest.spyOn(globalThis, 'fetch').mockRejectedValue(cause);

    const error = await Rejection(zoneless.customers.list());

    expect(error).toBeInstanceOf(errors.ZonelessConnectionError);
    expect(error).toMatchObject({ detail: cause, statusCode: undefined });
  });

  it('throws a connection error for a request that takes too long', async () => {
    jest
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new DOMException('Timed out', 'TimeoutError'));
    const impatient = new Zoneless('sk_test_z_key', 'https://api.example.com', {
      timeout: 250,
      maxNetworkRetries: 0,
    });

    const error = await Rejection(impatient.customers.list());

    expect(error).toBeInstanceOf(errors.ZonelessConnectionError);
    expect(error).toMatchObject({
      message: 'Request aborted due to timeout being reached (250ms)',
    });
  });

  it('has its classes on the client, as well as on the class', () => {
    expect(zoneless.errors).toBe(Zoneless.errors);
  });

  it('still matches an error against the names it had before', async () => {
    Respond(404, {
      error: {
        type: 'invalid_request_error',
        code: 'resource_missing',
        message: 'Gone',
      },
    });

    const error = await Rejection(zoneless.customers.retrieve('cus_z_1'));

    expect(error).toBeInstanceOf(ZonelessApiError);
    expect(WebhookSignatureVerificationError).toBe(
      errors.ZonelessSignatureVerificationError
    );
  });
});
