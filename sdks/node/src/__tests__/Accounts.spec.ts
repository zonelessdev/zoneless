import { Accounts } from '../resources/Accounts';
import { HttpClient } from '../HttpClient';

describe('Accounts', () => {
  const Get = jest.fn();
  const accounts = new Accounts({ Get } as unknown as HttpClient);
  const account = { id: 'acct_z_123', object: 'account' };

  beforeEach(() => {
    Get.mockReset();
    Get.mockResolvedValue(account);
  });

  it("retrieves the API key's own account", async () => {
    await expect(accounts.retrieveCurrent()).resolves.toBe(account);

    expect(Get).toHaveBeenCalledWith('/accounts/me', undefined, undefined);
  });

  it('keeps the earlier name of retrieveCurrent', async () => {
    await expect(accounts.retrieveMe()).resolves.toBe(account);

    expect(Get).toHaveBeenCalledWith('/accounts/me', undefined, undefined);
  });
});
