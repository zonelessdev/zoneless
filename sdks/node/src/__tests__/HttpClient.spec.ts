import { HttpClient, ZonelessApiError } from '../HttpClient';

describe('HttpClient', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('sends API requests under /v1 with auth and platform headers', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: 'acct_1', object: 'account' }),
    });
    global.fetch = fetchMock;

    const client = new HttpClient({
      apiKey: 'sk_test_z_key',
      baseUrl: 'https://api.example.com/',
    });

    await client.Post(
      '/accounts',
      { email: 'seller@example.com' },
      { idempotencyKey: 'key_1', zonelessAccount: 'acct_platform' }
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.example.com/v1/accounts');
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual(
      expect.objectContaining({
        'x-api-key': 'sk_test_z_key',
        'idempotency-key': 'key_1',
        'zoneless-account': 'acct_platform',
      })
    );
    expect(JSON.parse(init.body as string)).toEqual({
      email: 'seller@example.com',
    });
  });

  it('writes a query the way the API reads it', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ object: 'list', data: [] }),
    });
    global.fetch = fetchMock;
    const client = new HttpClient({
      apiKey: 'sk_test_z_key',
      baseUrl: 'https://api.example.com',
    });

    await client.Request({
      method: 'GET',
      path: '/events',
      query: {
        limit: 3,
        created: { gte: 10, lte: 20 },
        expand: ['data.customer', 'data.invoice'],
        types: ['payout.paid', 'payout.failed'],
        active: false,
        starting_after: undefined,
      },
      indexedArrays: ['types'],
    });

    const [url] = fetchMock.mock.calls[0] as [string];
    expect(Object.fromEntries(new URL(url).searchParams)).toEqual({
      limit: '3',
      'created[gte]': '10',
      'created[lte]': '20',
      expand: 'data.customer,data.invoice',
      'types[0]': 'payout.paid',
      'types[1]': 'payout.failed',
      active: 'false',
    });
  });

  it('throws ZonelessApiError for JSON error responses', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({
        error: {
          type: 'invalid_request_error',
          message: 'Email is required',
          code: 'parameter_missing',
          param: 'email',
        },
      }),
    });

    const client = new HttpClient({
      apiKey: 'sk_test_z_key',
      baseUrl: 'https://api.example.com',
    });

    await expect(client.Get('/accounts/acct_1')).rejects.toMatchObject({
      name: 'ZonelessApiError',
      type: 'invalid_request_error',
      message: 'Email is required',
      code: 'parameter_missing',
      param: 'email',
      statusCode: 400,
    });
    await expect(client.Get('/accounts/acct_1')).rejects.toBeInstanceOf(
      ZonelessApiError
    );
  });
});
