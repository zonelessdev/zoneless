import {
  AccountInfo,
  Keypair,
  PublicKey,
  SendTransactionError,
  SystemProgram,
  Transaction,
  TransactionInstruction,
} from '@solana/web3.js';
import {
  ACCOUNT_SIZE,
  AccountLayout,
  AccountState,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  createTransferCheckedInstruction,
  createTransferInstruction,
  TOKEN_PROGRAM_ID,
} from '@solana/spl-token';
import bs58 from 'bs58';
import { GetCheckoutFeePayerSecretKey } from '../AppConfig';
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

describe('Solana checkout payment', () => {
  const sponsor = Keypair.generate();

  beforeEach(() => {
    jest
      .mocked(GetCheckoutFeePayerSecretKey)
      .mockReturnValue(bs58.encode(sponsor.secretKey));
  });

  async function Programs(feeSponsored: boolean): Promise<string[]> {
    const solana = new Solana();
    Object.assign(solana.connection, {
      getLatestBlockhashAndContext: jest.fn().mockResolvedValue({
        context: { slot: 1 },
        value: {
          blockhash: Keypair.generate().publicKey.toBase58(),
          lastValidBlockHeight: 100,
        },
      }),
      getFeeForMessage: jest.fn().mockResolvedValue({ value: 10_000 }),
    });
    const built = await solana.BuildCheckoutPaymentTransaction(
      Keypair.generate().publicKey.toBase58(),
      Keypair.generate().publicKey.toBase58(),
      1000,
      'cs_z_1',
      { feeSponsored }
    );
    expect(built.cost_lamports).toBe(10_000);
    return Transaction.from(
      Buffer.from(built.unsigned_transaction, 'base64')
    ).instructions.map(({ programId }) => programId.toBase58());
  }

  it('opens no account at the cost of the sponsor', async () => {
    expect(await Programs(true)).not.toContain(
      ASSOCIATED_TOKEN_PROGRAM_ID.toBase58()
    );
  });

  it('lets a buyer who pays the costs open the account of the merchant', async () => {
    expect(await Programs(false)).toContain(
      ASSOCIATED_TOKEN_PROGRAM_ID.toBase58()
    );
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
      // What mainnet asks for now: 329,600 lamports for an account with no
      // data, and 754,475 for a token account.
      getMinimumBalanceForRentExemption: jest.fn(
        async (bytes: number) => (128 + bytes) * 2575
      ),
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
      message: expect.stringContaining('needs at least 0.0003346 SOL'),
    });
  });

  it('rejects when paying the fee would leave the platform wallet below its own deposit', async () => {
    const { solana } = StubSolana(334_599, 5821);

    await expect(Build(solana)).rejects.toMatchObject({
      message: expect.stringContaining('needs at least 0.0003346 SOL'),
    });
  });

  it('counts the deposit the network asks for each token account it opens', async () => {
    const { solana } = StubSolana(1_000_000, 5821, false);

    await expect(Build(solana)).rejects.toMatchObject({
      message: expect.stringContaining('needs at least 0.001089075 SOL'),
    });
  });

  it('builds when the wallet can pay the deposit the network asks for a token account', async () => {
    const { solana } = StubSolana(1_089_075, 5821, false);

    const result = await Build(solana);

    expect(result.recipients_count).toBe(1);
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

describe('A signed transaction, checked before it is sent', () => {
  const platform = Keypair.generate();
  const customer = Keypair.generate().publicKey.toBase58();
  const other = Keypair.generate().publicKey.toBase58();
  const solana = new Solana();
  const refused = { statusCode: 400 };
  /** What a wallet may add to a transaction it signs. */
  const priorityFee = new TransactionInstruction({
    programId: new PublicKey('ComputeBudget111111111111111111111111111111'),
    keys: [],
    data: Buffer.from([3, 0, 0, 0, 0, 0, 0, 0, 0]),
  });

  /** A transfer of USDC from the platform's wallet, as `build` writes it. */
  async function Transfer(wallet: string, cents: number, checked = false) {
    const [source, destination] = await Promise.all(
      [platform.publicKey.toBase58(), wallet].map((owner) =>
        solana.GetUSDCTokenAccount(owner)
      )
    );
    return checked
      ? createTransferCheckedInstruction(
          source,
          new PublicKey(solana.GetUSDCMintAddress()),
          destination,
          platform.publicKey,
          cents * 10_000,
          6
        )
      : createTransferInstruction(
          source,
          destination,
          platform.publicKey,
          cents * 10_000
        );
  }

  function Unsigned(instructions: TransactionInstruction[]): Transaction {
    return new Transaction({
      feePayer: platform.publicKey,
      recentBlockhash: Keypair.generate().publicKey.toBase58(),
    }).add(...instructions);
  }

  function Signed(...instructions: TransactionInstruction[]): string {
    const transaction = Unsigned(instructions);
    transaction.sign(platform);
    return transaction.serialize().toString('base64');
  }

  const Verify = (
    signed: string,
    recipients = [{ destinationAddress: customer, amountInCents: 1800 }]
  ) =>
    solana.VerifySignedTransfers(
      signed,
      platform.publicKey.toBase58(),
      recipients
    );

  it('passes with the transfers it was built with, and gives its signature', async () => {
    const signed = Signed(
      await Transfer(customer, 1800),
      await Transfer(other, 250)
    );
    const { signature } = Transaction.from(Buffer.from(signed, 'base64'));

    expect(
      await Verify(signed, [
        { destinationAddress: other, amountInCents: 250 },
        { destinationAddress: customer, amountInCents: 1800 },
      ])
    ).toBe(bs58.encode(signature as Buffer));
  });

  it('passes with an instruction a wallet added that moves no USDC', async () => {
    const signed = Signed(priorityFee, await Transfer(customer, 1800));

    await expect(Verify(signed)).resolves.toEqual(expect.any(String));
  });

  it.each([
    ['pays less', () => [Transfer(customer, 1799)]],
    ['pays another wallet', () => [Transfer(other, 1800)]],
    ['pays nobody', () => [priorityFee]],
    [
      'pays another wallet as well',
      () => [Transfer(customer, 1800), Transfer(other, 1, true)],
    ],
    [
      'pays the customer twice',
      () => [Transfer(customer, 1800), Transfer(customer, 1800)],
    ],
  ])('is refused when it %s', async (_title, Transfers) => {
    const signed = Signed(...(await Promise.all(Transfers())));

    await expect(Verify(signed)).rejects.toMatchObject(refused);
  });

  it('is refused when two refunds are paid by one transfer', async () => {
    const refund = { destinationAddress: customer, amountInCents: 1800 };

    await expect(
      Verify(Signed(await Transfer(customer, 1800)), [refund, refund])
    ).rejects.toMatchObject(refused);
  });

  it('is refused when it is not signed', async () => {
    const transaction = Unsigned([await Transfer(customer, 1800)]);

    await expect(
      Verify(SerializePartiallySignedTransaction(transaction))
    ).rejects.toMatchObject(refused);
  });

  it('is refused when it would never expire', async () => {
    const signed = Signed(
      SystemProgram.nonceAdvance({
        noncePubkey: Keypair.generate().publicKey,
        authorizedPubkey: platform.publicKey,
      }),
      await Transfer(customer, 1800)
    );

    await expect(Verify(signed)).rejects.toMatchObject(refused);
  });

  it('is refused when it cannot be read', async () => {
    await expect(Verify('sim_tx')).rejects.toMatchObject(refused);
  });
});

describe('A transaction that is sent to be settled', () => {
  const LANDED = { value: [{ err: null, confirmationStatus: 'confirmed' }] };
  const SENT_AT = 1000;

  /** What becomes of a transaction, given how the node answers. */
  async function Settle(
    sendRawTransaction: jest.Mock,
    {
      statuses = { value: [null] } as object | Error,
      finalized = SENT_AT as number | Error,
      sentBefore = false,
    }
  ) {
    const solana = new Solana();
    const Answer = async <T>(answer: T | Error) => {
      if (answer instanceof Error) {
        throw answer;
      }
      return answer;
    };
    Object.assign(solana.connection, {
      sendRawTransaction,
      getSignatureStatuses: jest.fn(() => Answer(statuses)),
      getBlockHeight: jest.fn((commitment: string) =>
        Answer(commitment === 'finalized' ? finalized : SENT_AT)
      ),
    });
    const settled = solana.SettleTransaction(
      'c2lnbmVk',
      'sig_refund',
      sentBefore
    );
    await jest.runAllTimersAsync();
    return (await settled).status;
  }

  const Sends = () => jest.fn().mockResolvedValue('sig_refund');
  const Rejects = (transactionMessage: string, logs = ['Program log: ran']) =>
    jest.fn().mockRejectedValue(
      new SendTransactionError({
        action: 'simulate',
        signature: '',
        transactionMessage,
        logs,
      })
    );
  const Unreachable = () => jest.fn().mockRejectedValue(new Error('timeout'));
  const EXPIRED = SENT_AT + 151;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('is paid when it lands', async () => {
    expect(await Settle(Sends(), { statuses: LANDED })).toBe('paid');
  });

  it('has failed when the node rejects it', async () => {
    expect(await Settle(Rejects('insufficient funds'), {})).toBe('failed');
  });

  it('is paid when the wallet sent it by itself, and the node rejects it as too old', async () => {
    expect(
      await Settle(Rejects('Blockhash not found', []), { statuses: LANDED })
    ).toBe('paid');
  });

  it('is unknown when the node rejects it and cannot say whether it landed', async () => {
    expect(
      await Settle(Rejects('insufficient funds'), {
        statuses: new Error('timeout'),
      })
    ).toBe('unknown');
  });

  it('is unknown when the node gives an error that is not of the transaction', async () => {
    const send = jest.fn().mockRejectedValue(
      new SendTransactionError({
        action: 'simulate',
        signature: '',
        transactionMessage: 'Internal error',
      })
    );

    expect(await Settle(send, {})).toBe('unknown');
  });

  it('has failed when it expires', async () => {
    expect(await Settle(Sends(), { finalized: EXPIRED })).toBe('failed');
  });

  it('is unknown, and has not failed, when nothing is heard of it', async () => {
    expect(await Settle(Sends(), {})).toBe('unknown');
  });

  it('is unknown when the node cannot be reached', async () => {
    const down = new Error('timeout');

    expect(
      await Settle(Unreachable(), { statuses: down, finalized: down })
    ).toBe('unknown');
  });

  it('is paid when it lands though the node did not answer the request that sent it', async () => {
    expect(await Settle(Unreachable(), { statuses: LANDED })).toBe('paid');
  });

  it('is paid when the node says it has landed already', async () => {
    expect(
      await Settle(Rejects('This transaction has already been processed'), {
        statuses: LANDED,
      })
    ).toBe('paid');
  });

  it('is paid when it is sent again after it landed, and the node rejects it as too old', async () => {
    expect(
      await Settle(Rejects('Blockhash not found'), {
        statuses: LANDED,
        sentBefore: true,
      })
    ).toBe('paid');
  });

  it('has failed when it is sent again and expires', async () => {
    expect(
      await Settle(Rejects('Blockhash not found'), {
        finalized: EXPIRED,
        sentBefore: true,
      })
    ).toBe('failed');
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

describe('A payment of a Checkout Session whose price has changed', () => {
  const merchant = Keypair.generate().publicKey.toBase58();
  const payer = Keypair.generate().publicKey.toBase58();
  const checkoutSessionId = 'cs_z_4mQe8TkWn2RbXcVd7LpYs0Ha';
  const LANDED = 1700000000;

  /** Verifies a transfer of some cents, for a session that is 40 USDC now. */
  async function Verify(
    cents: number,
    quotes: { amountInCents: number; expiresAt: number }[] = []
  ) {
    const solana = new Solana();
    const destination = await solana.GetUSDCTokenAccount(merchant);
    const transfer = {
      type: 'transferChecked',
      info: {
        destination: destination.toBase58(),
        authority: payer,
        tokenAmount: { amount: String(cents * 10_000) },
      },
    };
    Object.assign(solana.connection, {
      getParsedTransaction: jest.fn().mockResolvedValue({
        blockTime: LANDED,
        meta: { err: null },
        transaction: {
          message: {
            instructions: [
              { program: 'spl-token', parsed: transfer },
              { program: 'spl-memo', parsed: checkoutSessionId },
            ],
          },
        },
      }),
    });
    return solana.VerifyCheckoutPayment('sig_payment', {
      merchantWalletAddress: merchant,
      amountInCents: 4000,
      checkoutSessionId,
      quotes,
    });
  }

  it('is taken at a price that stood when it landed, and says when that was', async () => {
    const quotes = [{ amountInCents: 3000, expiresAt: LANDED }];
    expect(await Verify(3000, quotes)).toEqual({
      verified: true,
      amount_cents: 3000,
      payer_address: payer,
      paid_at: LANDED,
    });
  });

  it('is refused at a price that no longer stood', async () => {
    const quotes = [{ amountInCents: 3000, expiresAt: LANDED - 1 }];
    expect(await Verify(3000, quotes)).toMatchObject({ verified: false });
  });

  it('is refused at a price the buyer was not given', async () => {
    const quotes = [{ amountInCents: 3000, expiresAt: LANDED }];
    expect(await Verify(2999, quotes)).toMatchObject({ verified: false });
    expect(await Verify(3000)).toMatchObject({ verified: false });
  });

  it('is taken at the price there is now, whatever was quoted', async () => {
    const quotes = [{ amountInCents: 3000, expiresAt: LANDED }];
    expect(await Verify(4000, quotes)).toMatchObject({
      verified: true,
      amount_cents: 4000,
    });
  });
});
