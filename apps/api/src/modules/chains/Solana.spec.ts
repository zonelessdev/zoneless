import {
  AccountInfo,
  Keypair,
  PublicKey,
  SendTransactionError,
  SystemProgram,
  Transaction,
} from '@solana/web3.js';
import {
  ACCOUNT_SIZE,
  AccountLayout,
  AccountState,
  TOKEN_PROGRAM_ID,
} from '@solana/spl-token';
import { Solana, ValidateSponsoredCheckoutTransaction } from './Solana';

jest.mock('@solana/kit', () => ({}));
jest.mock('@solana/kit-plugin-rpc', () => ({}));
jest.mock('@solana/kit-plugin-signer', () => ({}));
jest.mock('@solana-program/token', () => ({}));
jest.mock('@solana/subscriptions', () => ({}));

function BuildTransferTransaction(
  feePayer: PublicKey,
  sender: PublicKey,
  recipient: PublicKey
): Transaction {
  return new Transaction({
    feePayer,
    recentBlockhash: Keypair.generate().publicKey.toBase58(),
  }).add(
    SystemProgram.transfer({
      fromPubkey: sender,
      toPubkey: recipient,
      lamports: 1,
    })
  );
}

function SerializePartiallySignedTransaction(transaction: Transaction): string {
  return transaction
    .serialize({
      requireAllSignatures: false,
      verifySignatures: false,
    })
    .toString('base64');
}

describe('Solana sponsored checkout transactions', () => {
  it('accepts the unchanged transaction signed by the sponsor and customer', () => {
    const sponsor = Keypair.generate();
    const customer = Keypair.generate();
    const transaction = BuildTransferTransaction(
      sponsor.publicKey,
      customer.publicKey,
      Keypair.generate().publicKey
    );
    transaction.partialSign(sponsor, customer);
    const signedTransaction = transaction.serialize().toString('base64');

    expect(
      ValidateSponsoredCheckoutTransaction(signedTransaction, sponsor.publicKey)
    ).toBe(signedTransaction);
  });

  it('rejects an arbitrary transfer from the sponsor wallet', () => {
    const sponsor = Keypair.generate();
    const transaction = BuildTransferTransaction(
      sponsor.publicKey,
      sponsor.publicKey,
      Keypair.generate().publicKey
    );

    expect(() =>
      ValidateSponsoredCheckoutTransaction(
        SerializePartiallySignedTransaction(transaction),
        sponsor.publicKey
      )
    ).toThrow('Sponsored checkout fee payer signature is missing');
  });

  it('rejects a transaction with a different fee payer', () => {
    const sponsor = Keypair.generate();
    const attacker = Keypair.generate();
    const transaction = BuildTransferTransaction(
      attacker.publicKey,
      attacker.publicKey,
      Keypair.generate().publicKey
    );
    transaction.sign(attacker);

    expect(() =>
      ValidateSponsoredCheckoutTransaction(
        transaction.serialize().toString('base64'),
        sponsor.publicKey
      )
    ).toThrow('Sponsored checkout fee payer does not match');
  });

  it('rejects a transaction missing the customer signature', () => {
    const sponsor = Keypair.generate();
    const customer = Keypair.generate();
    const transaction = BuildTransferTransaction(
      sponsor.publicKey,
      customer.publicKey,
      Keypair.generate().publicKey
    );
    transaction.partialSign(sponsor);

    expect(() =>
      ValidateSponsoredCheckoutTransaction(
        SerializePartiallySignedTransaction(transaction),
        sponsor.publicKey
      )
    ).toThrow('Sponsored checkout transaction signatures are invalid');
  });

  it('rejects transaction instructions changed after preparation', () => {
    const sponsor = Keypair.generate();
    const customer = Keypair.generate();
    const transaction = BuildTransferTransaction(
      sponsor.publicKey,
      customer.publicKey,
      Keypair.generate().publicKey
    );
    transaction.partialSign(sponsor, customer);
    transaction.instructions[0].data[0] ^= 1;

    expect(() =>
      ValidateSponsoredCheckoutTransaction(
        SerializePartiallySignedTransaction(transaction),
        sponsor.publicKey
      )
    ).toThrow('Sponsored checkout transaction signatures are invalid');
  });
});

describe('Solana batch payout wallet checks', () => {
  const sender = Keypair.generate().publicKey;
  const recipient = Keypair.generate().publicKey.toBase58();
  const LAMPORTS = 10_000_000;

  function WalletInfo(lamports: number): AccountInfo<Buffer> {
    return {
      data: Buffer.alloc(0),
      executable: false,
      lamports,
      owner: SystemProgram.programId,
    };
  }

  function UsdcInfo(solana: Solana, cents: number): AccountInfo<Buffer> {
    const data = Buffer.alloc(ACCOUNT_SIZE);
    AccountLayout.encode(
      {
        mint: new PublicKey(solana.GetUSDCMintAddress()),
        owner: sender,
        amount: BigInt(cents) * BigInt(10000),
        delegateOption: 0,
        delegate: PublicKey.default,
        state: AccountState.Initialized,
        isNativeOption: 0,
        isNative: BigInt(0),
        delegatedAmount: BigInt(0),
        closeAuthorityOption: 0,
        closeAuthority: PublicKey.default,
      },
      data
    );
    return {
      data,
      executable: false,
      lamports: 2_039_280,
      owner: TOKEN_PROGRAM_ID,
    };
  }

  /** A Solana whose RPC returns the given sender wallet, sender USDC account and recipient account. */
  function StubSolana(
    walletLamports: number | null,
    usdcCents: number | null,
    recipientExists = true
  ) {
    const solana = new Solana();
    const getMultipleAccountsInfo = jest
      .fn()
      .mockResolvedValue([
        walletLamports === null ? null : WalletInfo(walletLamports),
        usdcCents === null ? null : UsdcInfo(solana, usdcCents),
        recipientExists ? UsdcInfo(solana, 0) : null,
      ]);
    Object.assign(solana.connection, {
      getMultipleAccountsInfo,
      getLatestBlockhash: jest.fn().mockResolvedValue({
        blockhash: Keypair.generate().publicKey.toBase58(),
        lastValidBlockHeight: 100,
      }),
      getFeeForMessage: jest.fn().mockResolvedValue({ value: 5000 }),
    });
    return { solana, getMultipleAccountsInfo };
  }

  const Build = (solana: Solana, destinationAddress = recipient) =>
    solana.BuildBatchPayoutTransaction(sender.toBase58(), [
      { destinationAddress, amountInCents: 5800 },
    ]);

  it('builds with a single account read when the wallet can pay', async () => {
    const { solana, getMultipleAccountsInfo } = StubSolana(LAMPORTS, 5821);

    const result = await Build(solana);

    expect(result.recipients_count).toBe(1);
    expect(getMultipleAccountsInfo).toHaveBeenCalledTimes(1);
  });

  it('rejects a destination that is the platform wallet itself', async () => {
    const { solana, getMultipleAccountsInfo } = StubSolana(LAMPORTS, 5821);

    await expect(Build(solana, sender.toBase58())).rejects.toMatchObject({
      statusCode: 400,
      message: expect.stringContaining('is the platform wallet'),
    });
    expect(getMultipleAccountsInfo).not.toHaveBeenCalled();
  });

  it('rejects when the platform wallet holds too little USDC', async () => {
    const { solana } = StubSolana(LAMPORTS, 1000);

    await expect(Build(solana)).rejects.toMatchObject({
      statusCode: 400,
      type: 'invalid_request_error',
      code: 'balance_insufficient',
      message: expect.stringContaining(
        'holds 10.00 USDC, but this payout needs 58.00 USDC'
      ),
    });
  });

  it('rejects when the platform wallet has no USDC account', async () => {
    const { solana } = StubSolana(LAMPORTS, null);

    await expect(Build(solana)).rejects.toMatchObject({
      code: 'balance_insufficient',
    });
  });

  it('rejects when the platform wallet has no SOL for fees', async () => {
    const { solana } = StubSolana(null, 5821);

    await expect(Build(solana)).rejects.toMatchObject({
      statusCode: 400,
      message: expect.stringContaining('needs at least 0.000005 SOL'),
    });
  });

  it('counts the rent for recipient token accounts it must create', async () => {
    const { solana } = StubSolana(1_000_000, 5821, false);

    await expect(Build(solana)).rejects.toMatchObject({
      message: expect.stringContaining('needs at least 0.00204428 SOL'),
    });
  });
});

describe('A transaction that has been sent', () => {
  const LANDED = { value: [{ err: null, confirmationStatus: 'confirmed' }] };
  const NOT_YET = { value: [null] };
  /** The height of the chain when the transaction is sent. */
  const SENT_AT = 1000;
  const EXPIRED = SENT_AT + 151;

  /** A Solana whose chain is at `finalized`, and answers for the transaction in turn. */
  function StubSolana(
    getSignatureStatuses: jest.Mock,
    finalized: number | Error = SENT_AT
  ) {
    const solana = new Solana();
    Object.assign(solana.connection, {
      sendRawTransaction: jest.fn().mockResolvedValue('sig_sent'),
      getSignatureStatuses,
      getBlockHeight: jest.fn(async (commitment: string) => {
        const height = commitment === 'finalized' ? finalized : SENT_AT;
        if (height instanceof Error) {
          throw height;
        }
        return height;
      }),
    });
    return solana;
  }

  async function Broadcast(solana: Solana) {
    const result = solana.BroadcastSignedTransaction('c2lnbmVk');
    await jest.runAllTimersAsync();
    return result;
  }

  /** Answers `NOT_YET` for a number of polls, then `then`. */
  const After = (polls: number, then: unknown) => {
    const statuses = jest.fn().mockResolvedValue(then);
    for (let poll = 0; poll < polls; poll++) {
      statuses.mockResolvedValueOnce(NOT_YET);
    }
    return statuses;
  };

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('is paid when it lands after more than thirty seconds', async () => {
    const result = await Broadcast(StubSolana(After(120, LANDED)));

    expect(result).toMatchObject({ status: 'paid', signature: 'sig_sent' });
  });

  it('has failed once the chain is past the last block it could land in', async () => {
    const statuses = jest.fn().mockResolvedValue(NOT_YET);

    const result = await Broadcast(StubSolana(statuses, EXPIRED));

    expect(result).toMatchObject({
      status: 'failed',
      failure_message: 'Transaction expired before it was confirmed',
    });
  });

  it('has not failed while the chain is at the last block it could land in', async () => {
    const result = await Broadcast(StubSolana(After(120, LANDED), EXPIRED - 1));

    expect(result.status).toBe('paid');
  });

  it('is paid when it landed in the last block it could', async () => {
    // Five polls find nothing, the chain is past it, and one more finds it.
    const result = await Broadcast(StubSolana(After(5, LANDED), EXPIRED));

    expect(result.status).toBe('paid');
  });

  it('is waited for when the node does not answer', async () => {
    const statuses = After(3, LANDED).mockRejectedValueOnce(
      new Error('fetch failed')
    );

    const result = await Broadcast(StubSolana(statuses));

    expect(result.status).toBe('paid');
  });

  it('has not failed because the node did not answer once the chain was past it', async () => {
    const statuses = jest.fn().mockResolvedValue(LANDED);
    for (let poll = 0; poll < 5; poll++) {
      statuses.mockResolvedValueOnce(NOT_YET);
    }
    statuses.mockRejectedValueOnce(new Error('fetch failed'));

    const result = await Broadcast(StubSolana(statuses, EXPIRED));

    expect(result.status).toBe('paid');
  });

  it('is given up on after thirty seconds when the node does not say how far the chain is', async () => {
    const statuses = jest.fn().mockResolvedValue(NOT_YET);
    const solana = StubSolana(statuses);
    Object.assign(solana.connection, {
      getBlockHeight: jest.fn().mockRejectedValue(new Error('fetch failed')),
    });

    const result = await Broadcast(solana);

    expect(result).toMatchObject({
      status: 'failed',
      failure_message: 'Transaction confirmation timed out',
    });
    expect(statuses).toHaveBeenCalledTimes(75);
  });
});

describe('Solana broadcast preflight retries', () => {
  const SIGNATURE = 'sig_broadcast';

  function PreflightError(logs: string[]): SendTransactionError {
    return new SendTransactionError({
      action: 'simulate',
      signature: '',
      transactionMessage: 'Transaction simulation failed',
      logs,
    });
  }

  function StubSolana(sendRawTransaction: jest.Mock) {
    const solana = new Solana();
    Object.assign(solana.connection, {
      sendRawTransaction,
      getSignatureStatuses: jest.fn().mockResolvedValue({
        value: [{ err: null, confirmationStatus: 'confirmed' }],
      }),
      getBlockHeight: jest.fn().mockResolvedValue(1000),
    });
    return solana;
  }

  async function Broadcast(solana: Solana) {
    const result = solana.BroadcastSignedTransaction('c2lnbmVk');
    await jest.runAllTimersAsync();
    return result;
  }

  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('resends a transaction that preflight rejected before it ran', async () => {
    const sendRawTransaction = jest
      .fn()
      .mockRejectedValueOnce(PreflightError([]))
      .mockResolvedValue(SIGNATURE);

    const result = await Broadcast(StubSolana(sendRawTransaction));

    expect(result).toMatchObject({ status: 'paid', signature: SIGNATURE });
    expect(sendRawTransaction).toHaveBeenCalledTimes(2);
  });

  it('fails once the resends run out', async () => {
    const sendRawTransaction = jest.fn().mockRejectedValue(PreflightError([]));

    const result = await Broadcast(StubSolana(sendRawTransaction));

    expect(result.status).toBe('failed');
    expect(sendRawTransaction).toHaveBeenCalledTimes(4);
  });

  it('does not resend a transaction whose program failed in simulation', async () => {
    const sendRawTransaction = jest
      .fn()
      .mockRejectedValue(
        PreflightError(['Program log: Error: insufficient funds'])
      );

    const result = await Broadcast(StubSolana(sendRawTransaction));

    expect(result).toMatchObject({
      status: 'failed',
      failure_message: expect.stringContaining('insufficient funds'),
    });
    expect(sendRawTransaction).toHaveBeenCalledTimes(1);
  });
});

describe('Solana incoming deposits', () => {
  const wallet = Keypair.generate().publicKey.toBase58();
  const payer = Keypair.generate().publicKey.toBase58();

  /** USDC sent to the platform wallet, with whatever memo the sender added. */
  async function Deposits(memo?: string) {
    const solana = new Solana();
    const tokenAccount = (await solana.GetUSDCTokenAccount(wallet)).toBase58();
    const instructions = [
      {
        program: 'spl-token',
        parsed: {
          type: 'transferChecked',
          info: {
            destination: tokenAccount,
            authority: payer,
            tokenAmount: { amount: '25000000' },
          },
        },
      },
      ...(memo ? [{ program: 'spl-memo', parsed: memo }] : []),
    ];
    Object.assign(solana.connection, {
      getSignaturesForAddress: jest.fn().mockResolvedValue([
        {
          signature: 'sig_deposit',
          slot: 1,
          blockTime: 1700000000,
          err: null,
        },
      ]),
      getParsedTransaction: jest.fn().mockResolvedValue({
        meta: { err: null },
        transaction: { message: { instructions } },
      }),
    });
    const deposits = solana.GetIncomingDeposits(wallet, 1);
    await jest.runAllTimersAsync();
    return deposits;
  }

  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('takes USDC sent to the platform wallet as a deposit', async () => {
    const deposits = await Deposits();

    expect(deposits).toEqual([
      expect.objectContaining({ signature: 'sig_deposit', amountCents: 2500 }),
    ]);
  });

  it('takes a deposit whose sender added a memo of its own', async () => {
    const deposits = await Deposits('withdrawal 8812');

    expect(deposits).toHaveLength(1);
  });

  it('takes a deposit whose memo only looks like a Checkout Session ID', async () => {
    const deposits = await Deposits('cs_refund 2024-03');

    expect(deposits).toHaveLength(1);
  });

  it('leaves out the payment of a Checkout Session, which is on the ledger as a payment', async () => {
    const deposits = await Deposits('cs_z_4mQe8TkWn2RbXcVd7LpYs0Ha');

    expect(deposits).toEqual([]);
  });
});
