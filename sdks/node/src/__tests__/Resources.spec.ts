import { Customers } from '../generated/Customers';
import { HttpClient } from '../HttpClient';
import { LoginLinks } from '../resources/LoginLinks';

describe('A resource', () => {
  const Request = jest.fn().mockResolvedValue({});
  const client = { Request } as unknown as HttpClient;
  const customers = new Customers(client);
  const options = { idempotencyKey: 'key_1', zonelessAccount: 'acct_z_123' };

  beforeEach(() => {
    Request.mockClear();
  });

  it('sends the parameters of a GET as its query', async () => {
    await customers.list({ limit: 3 }, options);

    expect(Request).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'GET',
        path: '/customers',
        query: { limit: 3 },
        zonelessAccount: 'acct_z_123',
      })
    );
    expect(Request.mock.calls[0][0].idempotencyKey).toBeUndefined();
  });

  it('sends the parameters of a POST as its body, with the idempotency key', async () => {
    await customers.create({ email: 'ana@example.com' }, options);

    expect(Request).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'POST',
        path: '/customers',
        body: { email: 'ana@example.com' },
        idempotencyKey: 'key_1',
        zonelessAccount: 'acct_z_123',
      })
    );
  });

  it('sends an empty body with a POST that has no parameters', async () => {
    await customers.update('cus_z_123');

    expect(Request.mock.calls[0][0].body).toEqual({});
  });

  it('takes the options alone where the parameters go', async () => {
    await customers.del('cus_z_123', { zonelessAccount: 'acct_z_123' });

    expect(Request).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'DELETE',
        path: '/customers/cus_z_123',
        body: undefined,
        zonelessAccount: 'acct_z_123',
      })
    );
  });

  it('takes the options alone where optional parameters go', async () => {
    await customers.retrieve('cus_z_123', { zonelessAccount: 'acct_z_123' });
    await customers.retrieve('cus_z_123', { expand: ['test_clock'] });

    expect(Request.mock.calls.map(([sent]) => sent)).toEqual([
      expect.objectContaining({
        query: undefined,
        zonelessAccount: 'acct_z_123',
      }),
      expect.objectContaining({ query: { expand: ['test_clock'] } }),
    ]);
  });

  it("acts as the account given under Stripe's name for it", async () => {
    await customers.retrieve('cus_z_123', {}, { stripeAccount: 'acct_z_456' });

    expect(Request).toHaveBeenCalledWith(
      expect.objectContaining({ query: {}, zonelessAccount: 'acct_z_456' })
    );
  });

  it('asks for the next page of a list with the same options', async () => {
    Request.mockResolvedValueOnce({ data: [{ id: 'cus_1' }], has_more: true });
    Request.mockResolvedValueOnce({ data: [{ id: 'cus_2' }], has_more: false });

    const items = await customers
      .list({ limit: 1 }, options)
      .autoPagingToArray({ limit: 10 });

    expect(items).toEqual([{ id: 'cus_1' }, { id: 'cus_2' }]);
    expect(Request).toHaveBeenLastCalledWith(
      expect.objectContaining({
        path: '/customers',
        query: { limit: 1, starting_after: 'cus_1' },
        zonelessAccount: 'acct_z_123',
      })
    );
  });

  it('keeps the deprecated loginLinks.create', async () => {
    await new LoginLinks(client).create('acct_z_123');

    expect(Request).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'POST',
        path: '/accounts/acct_z_123/login_links',
      })
    );
  });
});
