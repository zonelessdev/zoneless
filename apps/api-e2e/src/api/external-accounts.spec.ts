import {
  AsAccount,
  CreatePayableAccount,
  CreatePlatform,
  NewWalletAddress,
  Platform,
} from '../support/Api';

describe('The default wallet of an account', () => {
  let platform: Platform;
  let account: string;
  let path: string;
  let first: string;

  const Defaults = async (): Promise<string[]> => {
    const { data } = await platform.api.get(path);
    return data.data
      .filter(
        (wallet: { default_for_currency: boolean }) =>
          wallet.default_for_currency
      )
      .map((wallet: { id: string }) => wallet.id);
  };

  beforeAll(async () => {
    platform = await CreatePlatform('External Accounts E2E');
    await platform.api.post('/test_helpers/treasury/topups', { amount: 5000 });
    account = await CreatePayableAccount(platform.api);
    path = `/accounts/${account}/external_accounts`;
    const { data } = await platform.api.get(path);
    first = data.data[0].id;
    await platform.api.post(`${path}/${first}`, { default_for_currency: true });
  });

  it('moves to a wallet that is created as the default', async () => {
    const { data: second } = await platform.api.post(path, {
      wallet_address: NewWalletAddress(),
      default_for_currency: true,
    });

    expect(await Defaults()).toEqual([second.id]);
  });

  it('moves back to a wallet that is updated to be the default', async () => {
    await platform.api.post(`${path}/${first}`, { default_for_currency: true });

    expect(await Defaults()).toEqual([first]);
  });

  it('is where a payout goes', async () => {
    const { api } = platform;
    const { data: third } = await api.post(path, {
      wallet_address: NewWalletAddress(),
      default_for_currency: true,
    });
    await api.post('/transfers', {
      amount: 2000,
      currency: 'usdc',
      destination: account,
    });

    const { data: payout } = await api.post(
      '/payouts',
      { amount: 2000, currency: 'usdc' },
      AsAccount(account)
    );

    expect(payout.destination).toBe(third.id);
  });
});
