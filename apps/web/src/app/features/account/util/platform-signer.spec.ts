/** @jest-environment node */

import { Injector, runInInjectionContext } from '@angular/core';
import { Keypair, SystemProgram, Transaction } from '@solana/web3.js';
import bs58 from 'bs58';
import { SolanaWalletService } from '../../../core';
import { ConfigService, TopupService } from '../../../data';
import { PlatformSigner } from './platform-signer';

jest.mock('@solana-mobile/mobile-wallet-adapter-protocol', () => ({
  transact: jest.fn(),
}));

describe('PlatformSigner', () => {
  const platform = Keypair.generate();
  const stranger = Keypair.generate();
  const unsigned = Transfer(platform);

  function Transfer({ publicKey }: Keypair): string {
    const transaction = new Transaction({
      feePayer: publicKey,
      blockhash: Keypair.generate().publicKey.toBase58(),
      lastValidBlockHeight: 1,
    }).add(
      SystemProgram.transfer({
        fromPubkey: publicKey,
        toPubkey: stranger.publicKey,
        lamports: 1,
      })
    );
    return transaction
      .serialize({ requireAllSignatures: false })
      .toString('base64');
  }

  async function Load(simulated = false): Promise<PlatformSigner> {
    const injector = Injector.create({
      providers: [
        SolanaWalletService,
        {
          provide: ConfigService,
          useValue: {
            LoadConfig: jest.fn(),
            IsSimulatedSettlement: () => simulated,
          },
        },
        {
          provide: TopupService,
          useValue: {
            GetDepositInfo: async () => ({
              wallet_address: platform.publicKey.toBase58(),
            }),
          },
        },
      ],
    });
    const signer = runInInjectionContext(injector, () => new PlatformSigner());
    await signer.Load();
    return signer;
  }

  async function EnterKey(signer: PlatformSigner, { secretKey }: Keypair) {
    signer.SetMethod('private_key');
    signer.SetPrivateKey(bs58.encode(secretKey));
    await signer.ValidatePrivateKey();
  }

  it('signs with the private key of the platform, then forgets the key', async () => {
    const signer = await Load();
    expect(signer.ready()).toBe(false);

    await EnterKey(signer, platform);
    expect(signer.ready()).toBe(true);
    const signed = await signer.Sign(unsigned);

    const transaction = Transaction.from(Buffer.from(signed, 'base64'));
    expect(transaction.verifySignatures()).toBe(true);
    expect(signer.privateKey()).toBe('');
    expect(signer.signed()).toBe(signed);
    expect(signer.ready()).toBe(true);
  });

  it('refuses the key of another wallet', async () => {
    const signer = await Load();

    await EnterKey(signer, stranger);

    expect(signer.error()).toBe('This is not the wallet of your platform.');
    expect(signer.ready()).toBe(false);
    await expect(signer.Sign(unsigned)).rejects.toThrow(
      'This is not the wallet of your platform.'
    );
  });

  it('forgets what was signed when another way to sign is chosen', async () => {
    const signer = await Load();
    await EnterKey(signer, platform);
    await signer.Sign(unsigned);

    signer.SetMethod('wallet');

    expect(signer.signed()).toBe('');
    expect(signer.ready()).toBe(false);
  });

  it('takes a transaction as it was built in simulated test mode', async () => {
    const signer = await Load(true);

    expect(signer.ready()).toBe(true);
    expect(await signer.Sign('sim_tx')).toBe('sim_tx');
  });
});
