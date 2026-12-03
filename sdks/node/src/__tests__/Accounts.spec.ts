import { HttpClient } from '../HttpClient';
import { Accounts } from '../resources/Accounts';

describe('Accounts', () => {
  const Request = jest.fn();
  const accounts = new Accounts({ Request } as unknown as HttpClient);
  const account = { id: 'acct_z_123', object: 'account' };

  beforeEach(() => {
    Request.mockReset();
    Request.mockResolvedValue(account);
  });

  it('keeps the earlier name of retrieveCurrent', async () => {
    await expect(accounts.retrieveMe()).resolves.toBe(account);

    expect(Request).toHaveBeenCalledWith(
      expect.objectContaining({ method: 'GET', path: '/accounts/me' })
    );
  });
});
