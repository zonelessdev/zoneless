import { BalanceTransactions } from '../resources/BalanceTransactions';
import { HttpClient } from '../HttpClient';

describe('BalanceTransactions', () => {
  const Get = jest.fn().mockResolvedValue({ object: 'list', data: [] });
  const balanceTransactions = new BalanceTransactions({
    Get,
  } as unknown as HttpClient);
  const options = { zonelessAccount: 'acct_z_123' };

  beforeEach(() => {
    Get.mockClear();
  });

  it('lists as a connected account', async () => {
    await balanceTransactions.list({ limit: 3 }, options);

    expect(Get).toHaveBeenCalledWith(
      '/balance_transactions',
      expect.objectContaining({ limit: 3 }),
      options
    );
  });

  it('retrieves as a connected account', async () => {
    await balanceTransactions.retrieve('txn_z_123', options);

    expect(Get).toHaveBeenCalledWith(
      '/balance_transactions/txn_z_123',
      undefined,
      options
    );
  });
});
