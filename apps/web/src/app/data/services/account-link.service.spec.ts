import { TestBed } from '@angular/core/testing';
import { AccountLinkService } from './account-link.service';

describe('AccountLinkService ExchangeToken', () => {
  const originalFetch = globalThis.fetch;
  let fetchMock: jest.Mock;
  let service: AccountLinkService;

  beforeEach(() => {
    fetchMock = jest.fn();
    globalThis.fetch = fetchMock;
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccountLinkService);
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('names a link that was already used link_expired', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 410,
      statusText: 'Gone',
      json: async () => ({
        error: {
          type: 'invalid_request_error',
          code: 'link_expired',
          message: 'This link has already been used',
        },
      }),
    });

    await expect(service.ExchangeToken('al_z_used')).rejects.toThrow(
      'This link has already been used'
    );

    expect(service.linkError()).toEqual({
      type: 'link_expired',
      message: 'This link has already been used',
    });
  });

  it('names a failure with no response unknown_error', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(service.ExchangeToken('al_z_token')).rejects.toThrow(
      'Failed to fetch'
    );

    expect(service.linkError()?.type).toBe('unknown_error');
  });
});
