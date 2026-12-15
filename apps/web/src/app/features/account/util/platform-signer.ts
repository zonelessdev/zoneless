import { computed, inject, signal } from '@angular/core';
import { SolanaWalletService } from '../../../core';
import { ConfigService, TopupService } from '../../../data';

export type SignerMethod = 'wallet' | 'private_key';

/**
 * How a person signs a transaction as the platform's wallet: with a wallet in
 * the browser, or with its private key, which stays in the browser. A dialog
 * that sends money holds one, and `app-platform-signer` shows it. Make it
 * where Angular can inject, such as in a field of a service.
 *
 * Simulated test mode has no wallet, and takes a transaction as it was built.
 */
export class PlatformSigner {
  private readonly walletService = inject(SolanaWalletService);
  private readonly configService = inject(ConfigService);
  private readonly topupService = inject(TopupService);
  private readonly platformWallet = signal('');
  private readonly privateKeyAddress = signal('');

  readonly method = signal<SignerMethod>('wallet');
  readonly privateKey = signal('');
  readonly error = signal('');

  /** What was signed, until something changes about who signs. */
  readonly signed = signal('');

  readonly simulated = computed(() =>
    this.configService.IsSimulatedSettlement()
  );
  readonly walletAddress = computed(() => this.walletService.GetAddress());
  readonly privateKeyValid = computed(() => !!this.privateKeyAddress());

  /** Whether `Sign` can sign, or already has. */
  readonly ready = computed(
    () => this.simulated() || !!this.signed() || this.IsPlatform(this.address())
  );

  private readonly address = computed(() =>
    this.method() === 'wallet' ? this.walletAddress() : this.privateKeyAddress()
  );

  /** Starts afresh, and finds out which wallet has to sign. */
  async Load(): Promise<void> {
    this.Reset();
    const [{ wallet_address }] = await Promise.all([
      this.topupService.GetDepositInfo(),
      this.configService.LoadConfig(),
    ]);
    this.platformWallet.set(wallet_address);
  }

  Reset(): void {
    this.method.set('wallet');
    this.platformWallet.set('');
    this.error.set('');
    this.Forget();
  }

  /** Forgets what was signed, and the key, so that the next one is signed anew. */
  Forget(): void {
    this.signed.set('');
    this.ClearPrivateKey();
  }

  SetMethod(method: SignerMethod): void {
    this.method.set(method);
    this.signed.set('');
    this.error.set('');
  }

  SetPrivateKey(privateKey: string): void {
    this.privateKey.set(privateKey);
    this.privateKeyAddress.set('');
    this.signed.set('');
    this.error.set('');
  }

  async Connect(): Promise<void> {
    await this.Try('Failed to connect wallet.', async () => {
      await this.walletService.Connect();
      this.AssertPlatform(this.walletAddress());
    });
  }

  async ValidatePrivateKey(): Promise<void> {
    this.privateKeyAddress.set('');
    const privateKey = this.privateKey().trim();
    if (!privateKey) return;

    await this.Try('Invalid Solana private key.', async () => {
      const address = await this.walletService.GetSecretKeyAddress(privateKey);
      this.AssertPlatform(address);
      this.privateKeyAddress.set(address);
    });
  }

  /** Signs a transaction, in base64, and forgets the private key once it has. */
  async Sign(unsignedTransaction: string): Promise<string> {
    if (this.simulated()) {
      this.signed.set(unsignedTransaction);
      return unsignedTransaction;
    }

    this.AssertPlatform(this.address());
    const bytes =
      this.method() === 'wallet'
        ? await this.walletService.SignUnsignedTransaction(
            unsignedTransaction,
            this.configService.config()?.livemode
              ? 'solana:mainnet'
              : 'solana:devnet'
          )
        : await this.walletService.SignUnsignedTransactionWithSecretKey(
            unsignedTransaction,
            this.privateKey(),
            this.platformWallet()
          );
    this.ClearPrivateKey();
    this.signed.set(this.walletService.BytesToBase64(bytes));
    return this.signed();
  }

  private ClearPrivateKey(): void {
    this.privateKey.set('');
    this.privateKeyAddress.set('');
  }

  private IsPlatform(address: string): boolean {
    return !!address && address === this.platformWallet();
  }

  private AssertPlatform(address: string): void {
    if (!this.IsPlatform(address)) {
      throw new Error('This is not the wallet of your platform.');
    }
  }

  private async Try(
    fallback: string,
    action: () => Promise<void>
  ): Promise<void> {
    this.error.set('');
    try {
      await action();
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : fallback);
    }
  }
}
