import { Database } from '../modules/Database';
import { FeeSponsorModule } from '../modules/FeeSponsor';
import { Solana } from '../modules/chains/Solana';
import { CreateMockDatabase } from './Setup';

const PLATFORM = 'acct_z_platform';

describe('FeeSponsorModule', () => {
  let db: jest.Mocked<Database>;
  let solana: jest.Mocked<Solana>;
  let sponsor: FeeSponsorModule;

  beforeEach(() => {
    db = CreateMockDatabase();
    db.FindOneAndUpdateByFilter.mockResolvedValue({ id: 'fees' });
    solana = new Solana() as jest.Mocked<Solana>;
    sponsor = new FeeSponsorModule(db, solana);
  });

  describe('Reserve', () => {
    it('takes the cost off the day only while there is room for it', async () => {
      await expect(sponsor.Reserve(PLATFORM, 1_000_000)).resolves.toBe(true);

      const today = new Date().toISOString().slice(0, 10);
      expect(db.FindOneAndUpdateByFilter).toHaveBeenCalledWith(
        'SponsoredFees',
        { id: `fees_${PLATFORM}_${today}`, lamports: { $lte: 19_000_000 } },
        { $inc: { lamports: 1_000_000 } }
      );
    });

    it('refuses a cost there is no room for', async () => {
      db.FindOneAndUpdateByFilter.mockResolvedValue(null);

      await expect(sponsor.Reserve(PLATFORM, 10_000)).resolves.toBe(false);
    });

    it('refuses a cost the wallet cannot pay, and takes nothing off the day', async () => {
      solana.CanAfford.mockResolvedValue(false);

      await expect(sponsor.Reserve(PLATFORM, 10_000)).resolves.toBe(false);
      expect(db.FindOneAndUpdateByFilter).not.toHaveBeenCalled();
    });
  });

  describe('OpenReceivingAccount', () => {
    beforeEach(() => {
      solana.GetTokenAccountCents.mockResolvedValue(null);
    });

    it('opens nothing for a wallet that has an account', async () => {
      solana.GetTokenAccountCents.mockResolvedValue(0);

      await expect(
        sponsor.OpenReceivingAccount(PLATFORM, 'Merchant111')
      ).resolves.toBe(true);
      expect(solana.OpenTokenAccount).not.toHaveBeenCalled();
    });

    it('opens the first account a platform needs', async () => {
      await expect(
        sponsor.OpenReceivingAccount(PLATFORM, 'Merchant111')
      ).resolves.toBe(true);
      expect(solana.OpenTokenAccount).toHaveBeenCalledWith('Merchant111');
      expect(db.Delete).not.toHaveBeenCalled();
    });

    it('opens no second account, not even for the same wallet', async () => {
      db.Insert.mockResolvedValue(false);

      await expect(
        sponsor.OpenReceivingAccount(PLATFORM, 'Merchant111')
      ).resolves.toBe(false);
      expect(solana.OpenTokenAccount).not.toHaveBeenCalled();
    });

    it.each([
      ['lets a platform have one later when none was opened', false, 1],
      ['counts one that may still open as given', true, 0],
    ])('%s', async (_title, unknown, deletions) => {
      solana.OpenTokenAccount.mockResolvedValue({ ok: false, unknown });

      await expect(
        sponsor.OpenReceivingAccount(PLATFORM, 'Merchant111')
      ).resolves.toBe(false);
      expect(db.Delete).toHaveBeenCalledTimes(deletions);
    });
  });
});
