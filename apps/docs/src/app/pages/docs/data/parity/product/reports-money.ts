// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const REPORTS_MONEY_PRODUCT_AREA: ProductArea = {
  name: 'Reports, payouts, identity and stablecoins',
  description:
    "Knowing where the money is, paying it out, checking who someone is, and Stripe's own stablecoin products.",
  groups: [
    {
      name: 'Stablecoin payments',
      features: [
        {
          id: 'money.stablecoin-payments.turn-on-stablecoin-payments',
          name: 'Turn on stablecoin payments',
          status: 'supported',
          description:
            'Ask for the crypto payment method in settings and wait for it to go live',
          note: 'USDC on Solana is the only method and is always on; there is nothing to request or review',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.crypto-offered-at-checkout-without-code',
          name: 'Crypto offered at checkout without code',
          status: 'partial',
          needs: ['embedded-ui'],
          description:
            'Have the crypto option appear to buyers on payment links and hosted or embedded checkout',
          note: 'Hosted checkout and payment links always offer USDC on Solana; no embedded checkout or payment element',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.customer-pays-from-a-wallet',
          name: 'Customer pays from a wallet',
          status: 'supported',
          description:
            'Let a buyer connect a wallet on a hosted page, approve the payment and return to the shop',
          note: "Hosted checkout: connect a Solana wallet and approve USDC, sent straight to the platform's own wallet; no token or chain choice",
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.accepted-tokens-and-chains-for-payments',
          name: 'Accepted tokens and chains for payments',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description:
            'Take USDC on several chains, plus other dollar stablecoins',
          note: 'USDC on Solana only; no Ethereum, Base, Polygon or Tempo, and no USDP, USDG or OUSD',
          docs: 'stablecoins/availability',
        },
        {
          id: 'money.stablecoin-payments.where-stablecoin-payments-are-offered',
          name: 'Where stablecoin payments are offered',
          status: 'supported',
          description:
            'Accept from buyers worldwide as a business in a country the provider allows',
          note: 'Self-hosted, so no country list or approval; any platform can take USDC from a Solana wallet',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.fiat-settlement-of-stablecoin-payments',
          name: 'Fiat settlement of stablecoin payments',
          status: 'not_applicable',
          description:
            'Receive a stablecoin payment in the balance as local currency',
          note: "Needs a fiat balance and a bank; payments settle as USDC in the platform's own wallet",
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.stablecoin-refunds',
          name: 'Stablecoin refunds',
          status: 'missing',
          needs: ['refunds'],
          description:
            'Refund all or part of a payment to the wallet that paid',
          note: 'Refunds are made through the API; the dashboard has no button for one',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.no-disputes-on-stablecoin-payments',
          name: 'No disputes on stablecoin payments',
          status: 'supported',
          description:
            'Rely on a stablecoin payment never becoming a chargeback',
          note: 'On-chain USDC payments are final; there is no dispute or chargeback path',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.on-chain-details-on-a-payment',
          name: 'On-chain details on a payment',
          status: 'supported',
          description:
            'See the transaction hash, paying wallet, chain and token of a payment',
          note: 'Payment detail shows wallet address, network, token and transaction hash, with a Solana Explorer link',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.stablecoin-payments-on-platforms',
          name: 'Stablecoin payments on platforms',
          status: 'partial',
          needs: ['connect-money'],
          description:
            'Take crypto for every way a platform charges on behalf of its connected accounts',
          note: 'The platform takes the USDC payment and moves funds to accounts with transfers; nothing to request, but no direct charges',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.stablecoins-in-invoices-and-payment-links',
          name: 'Stablecoins in invoices and payment links',
          status: 'partial',
          needs: ['hosted-invoice'],
          description: 'Offer crypto on hosted invoices and payment links',
          note: 'Payment links take USDC on Solana; there is no hosted invoice page',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.stablecoin-subscriptions',
          name: 'Stablecoin subscriptions',
          status: 'supported',
          description:
            'Have a buyer authorise their wallet at checkout so later subscription payments are pulled from it',
          note: "Checkout takes an on-chain USDC authorisation on Solana; later cycles are collected from the buyer's own wallet",
          docs: 'billing/subscriptions/stablecoins',
        },
        {
          id: 'money.stablecoin-payments.tax-on-stablecoin-payments',
          name: 'Tax on stablecoin payments',
          status: 'missing',
          needs: ['tax'],
          description:
            'Work out tax on a stablecoin payment the same way as on a card payment',
          note: 'There is no tax feature',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.stablecoins-inside-onelink',
          name: 'Stablecoins inside Onelink',
          status: 'missing',
          needs: ['stablecoin-extras', 'checkout-behaviour'],
          description:
            'Let returning buyers pay from a wallet saved in their consumer wallet account',
          note: 'No saved wallets; the buyer connects a Solana wallet for each one-time payment',
          docs: 'payments/link/stablecoins',
        },
        {
          id: 'money.stablecoin-payments.deposit-mode-payments',
          name: 'Deposit-mode payments',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Show the buyer a deposit address and complete the payment when the exact amount arrives',
          note: 'Buyers pay by signing in a connected wallet; deposit addresses exist only for platform top-ups',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.deposit-mode-failure-rules',
          name: 'Deposit-mode failure rules',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Know that a wrong chain, token or amount, or a late transfer, cannot be matched or returned',
          note: 'No deposit mode for payments, so there are no deposits to match',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.deposit-mode-refunds',
          name: 'Deposit-mode refunds',
          status: 'missing',
          needs: ['refunds', 'stablecoin-extras'],
          description:
            'Refund a deposit payment to the wallet the funds came from',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.simulate-a-crypto-deposit',
          name: 'Simulate a crypto deposit',
          status: 'supported',
          description:
            'Complete or fail a test payment with a test helper, not a testnet transfer',
          note: 'Simulated test instances: a test helper completes a checkout session, and checkout has a Test wallet to approve or decline',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.testnet-testing-of-wallet-payments',
          name: 'Testnet testing of wallet payments',
          status: 'supported',
          description:
            'Pay a test checkout with testnet tokens from a real wallet',
          note: 'A test instance set to on-chain settlement uses Solana Devnet, with faucet links for SOL and USDC in the dashboard',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'money.stablecoin-payments.machine-payments-in-stablecoins',
          name: 'Machine payments in stablecoins',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Charge software agents per request in stablecoins over agent payment protocols',
          note: 'No MPP or x402 support',
          docs: 'payments/machine',
        },
        {
          id: 'money.stablecoin-payments.supported-assets-and-networks-page',
          name: 'Supported assets and networks page',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description:
            'Look up which tokens and chains each product works with, and where',
          note: 'The answer is the same everywhere, USDC on Solana, and the guides say so; no availability page',
          docs: 'stablecoins/availability',
        },
        {
          id: 'money.stablecoin-payments.tempo-network',
          name: 'Tempo network',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Use a payments blockchain with very low fees across the stablecoin products',
          note: 'Solana is the only chain',
          docs: 'stablecoins/ecosystem/tempo',
        },
        {
          id: 'money.stablecoin-payments.open-usd-ousd',
          name: 'Open USD (OUSD)',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Accept, hold, pay out and spend a second dollar stablecoin beside USDC',
          note: 'USDC is the only token',
          docs: 'stablecoins/ecosystem/ousd',
        },
        {
          id: 'money.stablecoin-payments.privy-wallets',
          name: 'Privy wallets',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Sign app users in and create embedded wallets for them, with approval rules on wallet actions',
          note: 'No embedded wallets; buyers and payees bring their own Solana wallet',
          docs: 'stablecoins/ecosystem/privy',
        },
        {
          id: 'money.stablecoin-payments.use-case-chooser',
          name: 'Use-case chooser',
          status: 'partial',
          description:
            'Find the right product for accepting, subscribing, paying out, storing or buying stablecoins',
          note: 'Docs have quickstarts for payments, agent payments and marketplaces; no chooser page',
          docs: 'stablecoins/use-cases',
        },
      ],
    },
    {
      name: 'Stablecoin balances and payouts',
      features: [
        {
          id: 'money.stablecoin-balances-and-payouts.enable-a-stablecoin-balance',
          name: 'Enable a stablecoin balance',
          status: 'supported',
          description:
            "Add a stablecoin as a currency on the account's stored balance",
          note: "USDC on Solana is the only balance, set up in the first-run wizard with the platform's own wallet",
          docs: 'treasury/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.hold-a-stablecoin-balance',
          name: 'Hold a stablecoin balance',
          status: 'supported',
          description:
            'Keep a balance in a stablecoin and see it in the dashboard',
          note: "Balances shows USDC on Solana held in the platform's own wallet: self-custody, not held by Zoneless; no fiat balance",
          docs: 'treasury/store-funds',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.stablecoin-balance-availability',
          name: 'Stablecoin balance availability',
          status: 'supported',
          description:
            'Use a stablecoin balance in the countries where the provider offers one',
          note: 'No country list or request form; every instance has a USDC balance',
          docs: 'treasury/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.storage-tokens-and-chains',
          name: 'Storage tokens and chains',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description: 'Hold a choice of stablecoins on several chains',
          note: 'USDC on Solana only; no OUSD, and no Tempo, Base or Ethereum',
          docs: 'stablecoins/availability',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.add-funds-from-a-crypto-wallet',
          name: 'Add funds from a crypto wallet',
          status: 'supported',
          description:
            'Copy a deposit address or scan its code, send from a wallet, and see the funds within minutes',
          note: "Balances > Add funds: copy the platform's Solana address, send USDC and the page confirms receipt; no QR code",
          docs: 'treasury/add-funds',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.funding-chains',
          name: 'Funding chains',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description: 'Fund or withdraw with USDC on any of nine chains',
          note: 'Deposits are detected on Solana only',
          docs: 'treasury/transfer',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.automatic-conversion-to-the-storage-token',
          name: 'Automatic conversion to the storage token',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Receive a different stablecoin and have it converted to the one the account holds',
          note: 'Only USDC deposits are detected and credited',
          docs: 'treasury/store-funds',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.confirm-a-crypto-deposit',
          name: 'Confirm a crypto deposit',
          status: 'supported',
          description:
            'Check the transactions list to see an incoming transfer complete',
          note: 'Add funds shows Funds received, and the Top-ups tab lists the deposit with its sender wallet and explorer link',
          docs: 'treasury/add-funds',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.convert-between-stablecoin-and-fiat',
          name: 'Convert between stablecoin and fiat',
          status: 'not_applicable',
          description:
            'Swap between the stablecoin balance and a fiat balance in the same account',
          note: 'Needs a fiat balance; Zoneless holds USDC only and has no off-ramp',
          docs: 'treasury/convert-funds',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.transfer-to-your-own-crypto-wallet',
          name: 'Transfer to your own crypto wallet',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description:
            'Send the stored balance out to an external wallet you own, after reviewing the cost',
          note: "The balance already sits in the platform's own Solana wallet, so nothing needs withdrawing; no transfer screen",
          docs: 'treasury/transfer',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.pay-out-a-stablecoin-balance-to-your-bank',
          name: 'Pay out a stablecoin balance to your bank',
          status: 'not_applicable',
          description:
            'Send the stablecoin balance to a bank account in local currency',
          note: 'Bank payout; needs an off-ramp',
          docs: 'treasury/transfer',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.fee-credits-on-balances',
          name: 'Fee credits on balances',
          status: 'missing',
          description:
            'Earn credits against fees for keeping a balance above a threshold',
          note: 'No rewards scheme',
          docs: 'treasury/balance-rewards',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.card-backed-by-the-stablecoin-balance',
          name: 'Card backed by the stablecoin balance',
          status: 'not_applicable',
          description:
            "Issue a card that spends the business's own stablecoin balance",
          note: 'Card issuing',
          docs: 'treasury/cards',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.payouts-to-crypto-wallets',
          name: 'Payouts to crypto wallets',
          status: 'supported',
          description: "Pay a third party's external wallet from the balance",
          note: "Pays USDC on Solana to a connected account's wallet from the platform's own wallet; the platform signs each payout",
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.payout-tokens-and-chains',
          name: 'Payout tokens and chains',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description: 'Send USDC or a second stablecoin on a choice of chains',
          note: 'USDC on Solana only',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.add-a-recipient-s-wallet',
          name: "Add a recipient's wallet",
          status: 'partial',
          needs: ['connect-seller', 'dashboard-crud'],
          description:
            'Create a recipient, then type in their name, address and wallet',
          note: 'The dashboard creates the account; the wallet is entered by the payee or set through the API, not typed by the platform',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.recipient-collects-their-own-wallet',
          name: 'Recipient collects their own wallet',
          status: 'supported',
          description:
            'Send the recipient to a hosted form to submit their own wallet',
          note: 'Hosted onboarding has a payout wallet step where the payee pastes a Solana address; the platform sends the link',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.send-a-crypto-payout',
          name: 'Send a crypto payout',
          status: 'supported',
          description:
            'Choose the recipient, amount and token, confirm, and submit the payout',
          note: 'Pay out account balance on a connected account: enter an amount and sign with the platform wallet; batches need the API',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.token-and-chain-warning',
          name: 'Token and chain warning',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description:
            'Be warned before sending that the receiving wallet must accept that token on that chain',
          note: 'The payee is told when entering the wallet that it must take USDC on Solana; the payout dialog has no warning',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.conversion-at-payout',
          name: 'Conversion at payout',
          status: 'not_applicable',
          description:
            'Fund a stablecoin payout from a dollar balance, converted on the way out',
          note: 'Needs a fiat balance; balances are USDC only',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.track-a-crypto-payout',
          name: 'Track a crypto payout',
          status: 'supported',
          description: "Watch a payout's status until it lands",
          note: 'Payouts tabs show status; the payout panel has the Solana transaction hash, explorer link and any failure reason',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.crypto-payout-recipient-requirements',
          name: 'Crypto payout recipient requirements',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Collect only a few details for a wallet recipient in any country',
          note: 'Onboarding asks the same in every country, but wants date of birth and phone as well as name, email and address',
          docs: 'global-payouts/recipient-requirements',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.crypto-payouts-are-final',
          name: 'Crypto payouts are final',
          status: 'supported',
          description:
            'Know that a payout to a wallet cannot be reversed once posted',
          note: 'Payouts settle on Solana and cannot be reversed; only a pending payout can be cancelled, through the API',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.test-wallet-addresses',
          name: 'Test wallet addresses',
          status: 'partial',
          needs: ['test-tooling'],
          description:
            'Use fixed test addresses to simulate a payout that succeeds, fails or is returned',
          note: 'Test instances simulate payouts or use Solana Devnet; a simulated payout always succeeds, so no failure can be triggered',
          docs: 'global-payouts/testing',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.stablecoin-balance-to-a-third-party-s-bank',
          name: "Stablecoin balance to a third party's bank",
          status: 'not_applicable',
          description:
            "Pay a recipient's bank account in local currency straight from the stablecoin balance",
          note: 'Bank payout; needs an off-ramp',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.payouts-to-onelink-users',
          name: 'Payouts to Onelink users',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            "Send a payout that lands as stablecoins in the recipient's consumer wallet account, with no address needed",
          note: 'Every payee needs their own Solana wallet address',
          docs: 'global-payouts/send-money/link',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.onelink-onboarding-for-recipients',
          name: 'Onelink onboarding for recipients',
          status: 'missing',
          needs: ['stablecoin-extras', 'connect-seller'],
          description:
            'Let a recipient create or connect a consumer wallet account in a hosted view',
          note: 'No hosted wallet; payees bring their own Solana wallet',
          docs: 'global-payouts/send-money/link',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.recipient-holds-or-withdraws',
          name: 'Recipient holds or withdraws',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Let the recipient keep the stablecoins, withdraw to a bank account or send them to a wallet',
          note: "USDC lands in the payee's own wallet; what they do next is outside Zoneless, and there is no bank withdrawal",
          docs: 'global-payouts/send-money/link',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.stablecoin-payouts-for-platforms',
          name: 'Stablecoin payouts for platforms',
          status: 'supported',
          description: 'Pay connected accounts in USDC',
          note: "Connected accounts are paid in USDC on Solana from the platform's own wallet; the platform balance is USDC too, not fiat",
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.platform-onboarding-for-stablecoin-payouts',
          name: 'Platform onboarding for stablecoin payouts',
          status: 'supported',
          description:
            'Request the feature, answer a due-diligence questionnaire and wait for it to go live',
          note: 'Nothing to request or review; USDC payouts work once the platform wallet is set',
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.connected-account-links-a-wallet',
          name: 'Connected account links a wallet',
          status: 'supported',
          description:
            'Let a connected account link a crypto wallet in its own dashboard',
          note: "Onboarding and the account's Settings take one Solana address for USDC payouts; it is pasted, not connected",
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.usdc-balance-on-a-connected-account',
          name: 'USDC balance on a connected account',
          status: 'supported',
          description:
            'Show a connected account its balance in USDC, paid out to its wallet',
          note: "The account's Home and Balance pages show its USDC balance; transfers arrive in USDC and payouts go to its wallet",
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.limits-of-platform-stablecoin-payouts',
          name: 'Limits of platform stablecoin payouts',
          status: 'supported',
          description:
            'Know which kinds of account, in which countries, can be paid in stablecoins',
          note: 'No such limits: individuals and companies in any country can be paid',
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.stablecoin-backed-card-issuing',
          name: 'Stablecoin-backed card issuing',
          status: 'not_applicable',
          description:
            'Issue prepaid or debit cards that spend a stablecoin balance',
          note: 'Card issuing',
          docs: 'issuing/stablecoin-cards',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.card-funding-sources',
          name: 'Card funding sources',
          status: 'not_applicable',
          description:
            'Fund a card from a custodial wallet, a user-controlled wallet or a stablecoin balance',
          note: 'Card issuing',
          docs: 'issuing/stablecoin-cards',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.card-tokens-and-chains',
          name: 'Card tokens and chains',
          status: 'not_applicable',
          description:
            'Back cards with a choice of stablecoins on several chains',
          note: 'Card issuing',
          docs: 'stablecoins/availability',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.card-program-dashboards-and-statements',
          name: 'Card program dashboards and statements',
          status: 'not_applicable',
          description:
            'View cards, cardholders and transactions in a dashboard and get monthly statements',
          note: 'Card issuing',
          docs: 'issuing/stablecoin-cards/manage',
        },
        {
          id: 'money.stablecoin-balances-and-payouts.bridge-orchestration',
          name: 'Bridge orchestration',
          status: 'missing',
          needs: ['stablecoin-extras', 'fiat-ramp'],
          description:
            'Use a separate API to create wallets and virtual accounts, convert fiat, pay out and issue a token',
          note: 'The setup wizard can generate one Solana wallet; no wallet API, virtual accounts, conversion or token issuing',
          docs: 'stablecoins/ecosystem/bridge',
        },
      ],
    },
    {
      name: 'Fiat-to-crypto onramp',
      features: [
        {
          id: 'money.fiat-to-crypto-onramp.onramp-application',
          name: 'Onramp application',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Apply to offer the fiat-to-crypto onramp and check the status of the request',
          note: 'No fiat on-ramp; buyers must already hold USDC on Solana',
          docs: 'crypto/onramp',
        },
        {
          id: 'money.fiat-to-crypto-onramp.hosted-onramp-page',
          name: 'Hosted onramp page',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Send a customer to a standalone page to buy crypto, by link or button, with no code',
          note: 'No on-ramp page; buyers must arrive with USDC in a Solana wallet',
          docs: 'crypto/onramp/stripe-hosted',
        },
        {
          id: 'money.fiat-to-crypto-onramp.prefill-the-hosted-onramp',
          name: 'Prefill the hosted onramp',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Build the link with a suggested amount, a default token and chain, or a fixed destination wallet',
          docs: 'crypto/onramp/stripe-hosted',
        },
        {
          id: 'money.fiat-to-crypto-onramp.hosted-and-embedded-onramp-assets',
          name: 'Hosted and embedded onramp assets',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Let customers buy a range of coins and USDC on several chains, in the US and EU',
          docs: 'crypto/onramp/embedded-overview',
        },
        {
          id: 'money.fiat-to-crypto-onramp.embedded-onramp-widget',
          name: 'Embedded onramp widget',
          status: 'missing',
          needs: ['fiat-ramp', 'embedded-ui'],
          description:
            'Place the purchase flow inside a website or mobile web view',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-branding-and-dark-mode',
          name: 'Onramp branding and dark mode',
          status: 'missing',
          needs: ['fiat-ramp', 'branding'],
          description:
            'Apply the logo and colours from branding settings to the widget, and a dark theme',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.prefill-and-lock-the-destination-wallet',
          name: 'Prefill and lock the destination wallet',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            "Pass the customer's wallet address, lock it, and preset amounts, tokens and chains",
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.prefill-customer-identity',
          name: 'Prefill customer identity',
          status: 'missing',
          needs: ['fiat-ramp', 'identity'],
          description:
            'Pass a known email, name, date of birth and address so the customer types less',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.identity-collected-in-the-onramp',
          name: 'Identity collected in the onramp',
          status: 'missing',
          needs: ['fiat-ramp', 'identity'],
          description:
            'Have the customer give their identity details inside the flow, confirmed by a one-time passcode',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-session-states',
          name: 'Onramp session states',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Follow a purchase from started, through payment and fulfilment, to complete or rejected',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-usage-reports',
          name: 'Onramp usage reports',
          status: 'missing',
          needs: ['fiat-ramp', 'reports-analytics'],
          description:
            'View reports of how much the onramp integration is used',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-onboarding-page',
          name: 'Onramp onboarding page',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Update the domains that host the widget and check outstanding onboarding tasks',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-price-quotes',
          name: 'Onramp price quotes',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Show estimated prices per token and chain, fees included, before the customer opens the widget',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-supportability-and-fraud-switch-off',
          name: 'Onramp supportability and fraud switch-off',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Hide the option where it is unsupported, and expect purchases to pause during a fraud attack',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.resume-an-onramp-session',
          name: 'Resume an onramp session',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Reopen the widget on the same session so a customer carries on where they stopped',
          docs: 'crypto/onramp/embedded',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-merchant-of-record',
          name: 'Onramp merchant of record',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Leave fraud, disputes, identity checks and sanctions screening on purchases to the provider',
          docs: 'crypto/onramp',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-saved-details',
          name: 'Onramp saved details',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Let returning customers reuse saved payment methods, identity data and wallets',
          docs: 'crypto/onramp',
        },
        {
          id: 'money.fiat-to-crypto-onramp.embedded-components-onramp',
          name: 'Embedded Components onramp',
          status: 'missing',
          needs: ['fiat-ramp', 'embedded-ui'],
          description:
            'Build the whole purchase flow in your own app screens, with one-click checkout for returning customers',
          docs: 'crypto/onramp/embedded-components-overview',
        },
        {
          id: 'money.fiat-to-crypto-onramp.embedded-components-assets',
          name: 'Embedded Components assets',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Let customers buy USDC and other dollar stablecoins on a wider set of chains',
          docs: 'crypto/onramp/embedded-components-overview',
        },
        {
          id: 'money.fiat-to-crypto-onramp.embedded-components-payment-methods',
          name: 'Embedded Components payment methods',
          status: 'not_applicable',
          description:
            'Let customers pay for crypto by card, phone wallet or bank debit',
          note: 'Cards, phone wallets and bank debits',
          docs: 'crypto/onramp/embedded-components-overview',
        },
        {
          id: 'money.fiat-to-crypto-onramp.wallet-login-and-consent',
          name: 'Wallet login and consent',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Sign a customer in to the consumer wallet inside the app and get consent to use what it has saved',
          docs: 'crypto/onramp/embedded-components-integration-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.register-destination-wallets',
          name: 'Register destination wallets',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            "Save wallet addresses per chain to the customer's account and reuse them later",
          docs: 'crypto/onramp/embedded-components-integration-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.identity-tiers-for-purchases',
          name: 'Identity tiers for purchases',
          status: 'missing',
          needs: ['fiat-ramp', 'identity'],
          description:
            'Raise purchase limits in steps as the customer gives more identity information',
          docs: 'crypto/onramp/kyc-integration-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.hosted-document-and-selfie-step',
          name: 'Hosted document and selfie step',
          status: 'missing',
          needs: ['identity', 'fiat-ramp'],
          description:
            'Open a hosted flow for the customer to upload an ID and a selfie when a higher tier needs it',
          note: 'Not for buyers; document checks exist only for connected accounts, through Didit',
          docs: 'crypto/onramp/kyc-integration-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.wallet-pay-before-login-mobile',
          name: 'Wallet pay before login (mobile)',
          status: 'not_applicable',
          description:
            'Take Apple Pay or Google Pay first and use the returned details to prefill sign-up',
          note: 'Apple Pay and Google Pay',
          docs: 'crypto/onramp/kyc-integration-best-practices',
        },
        {
          id: 'money.fiat-to-crypto-onramp.eu-identity-flow',
          name: 'EU identity flow',
          status: 'missing',
          needs: ['fiat-ramp', 'identity'],
          description:
            'Collect nationality, country of birth, regulated identifiers and acceptance of terms from EU customers',
          docs: 'crypto/onramp/eu-kyc-integration-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.wallet-ownership-check',
          name: 'Wallet ownership check',
          status: 'missing',
          needs: ['stablecoin-extras', 'fiat-ramp'],
          description:
            'Have the customer sign a challenge to prove they own the destination wallet on large purchases',
          note: 'No ownership proof anywhere: payout wallets are pasted addresses, not signed for',
          docs: 'crypto/onramp/eu-kyc-integration-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-fee-subsidy',
          name: 'Onramp fee subsidy',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            "Pay a customer's network and transaction fees for chosen sessions and be billed afterwards",
          docs: 'crypto/onramp/fee-subsidization',
        },
        {
          id: 'money.fiat-to-crypto-onramp.review-subsidized-fees',
          name: 'Review subsidized fees',
          status: 'missing',
          needs: ['fiat-ramp', 'reports-analytics'],
          description:
            'Find the fees billed for subsidised purchases in the activity list and in the fee reports',
          docs: 'crypto/onramp/fee-subsidization',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-errors-shown-to-customers',
          name: 'Onramp errors shown to customers',
          status: 'missing',
          needs: ['fiat-ramp'],
          description:
            'Show a generic message when a purchase is blocked for compliance, giving no reason',
          docs: 'crypto/onramp/embedded-components-error-handling-guide',
        },
        {
          id: 'money.fiat-to-crypto-onramp.onramp-sandbox-values',
          name: 'Onramp sandbox values',
          status: 'missing',
          needs: ['fiat-ramp', 'test-tooling'],
          description:
            'Complete a test purchase with fixed passcode, ID number, address and card values',
          docs: 'crypto/onramp/embedded-components-integration-guide',
        },
      ],
    },
    {
      name: 'Payouts',
      features: [
        {
          id: 'money.payouts.payouts-list',
          name: 'Payouts list',
          status: 'supported',
          description: 'See every payout and when it arrives',
          note: 'Payouts tabs on Balances and Transactions; payouts land on Solana in seconds, so there is no expected date',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.payout-details-page',
          name: 'Payout details page',
          status: 'partial',
          needs: ['payouts-automation'],
          description: 'Open one payout and see the transactions it settled',
          note: 'The payout panel shows amount, status, wallet and transaction hash; a payout is a chosen amount, not a batch of payments',
          docs: 'payouts/reconciliation',
        },
        {
          id: 'money.payouts.payout-reconciliation-completed-event',
          name: 'Payout reconciliation completed event',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Learn when the breakdown of an automatic payout is ready to read',
          docs: 'payouts/reconciliation',
        },
        {
          id: 'money.payouts.add-or-edit-the-payout-account',
          name: 'Add or edit the payout account',
          status: 'supported',
          description:
            'Add the account payouts are sent to, or edit its details, in payout settings',
          note: 'The destination is a Solana wallet: connected accounts set it in onboarding or Settings, the platform in Settings',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.payout-schedule',
          name: 'Payout schedule',
          status: 'missing',
          needs: ['payouts-automation'],
          description: 'Choose daily, weekly, monthly or manual payouts',
          note: 'Each payout is made by hand and signed with the platform wallet',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.manual-payout',
          name: 'Manual payout',
          status: 'partial',
          needs: ['connect-seller'],
          description: 'Send a chosen amount from the balance on demand',
          note: "The platform pays out a chosen amount of a connected account's balance and signs it; an account cannot start its own",
          docs: 'payouts',
        },
        {
          id: 'money.payouts.first-payout-delay',
          name: 'First payout delay',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Expect the first payout one to two weeks after the first live payment',
          note: 'No hold; a payout can be sent as soon as there is a balance',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.settlement-timing',
          name: 'Settlement timing',
          status: 'supported',
          description:
            "Know how long a payment's funds take to become available",
          note: 'Funds are available as soon as the payment confirms on Solana; there is no settlement delay',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.payout-delay-days-for-connected-accounts',
          name: 'Payout delay days for connected accounts',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            "Hold connected accounts' funds for a set number of days before paying out",
          note: 'The account object carries delay_days but nothing acts on it; there are no automatic payouts',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.country-payout-restrictions',
          name: 'Country payout restrictions',
          status: 'not_applicable',
          description:
            'Accept the fixed payout schedules that local rules impose in some countries',
          note: 'Bank payout rules by country',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.minimum-payout-amount',
          name: 'Minimum payout amount',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Leave a balance below the smallest payable amount in the account until it grows',
          note: 'No minimum; any amount from 0.01 USDC can be paid out',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.minimum-balance-for-automatic-payouts',
          name: 'Minimum balance for automatic payouts',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Keep a fixed amount back after each automatic payout to cover refunds and fees',
          note: 'There are no automatic payouts',
          docs: 'payouts/minimum-balances-for-automatic-payouts',
        },
        {
          id: 'money.payouts.negative-payouts',
          name: 'Negative payouts',
          status: 'not_applicable',
          description:
            'Have a negative balance collected by debiting the bank account',
          note: 'Debits a bank account',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.failed-and-returned-payouts',
          name: 'Failed and returned payouts',
          status: 'partial',
          needs: ['payouts-automation'],
          description:
            'See why a payout failed or came back, fix the destination and send it again',
          note: 'The payout panel shows the failure code and message and the amount returns to the balance; resending is by hand',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.instant-payouts',
          name: 'Instant Payouts',
          status: 'supported',
          description:
            'Pay out the balance at once, on any day, without waiting for the standard schedule',
          note: 'Every payout settles on Solana in seconds, on any day; there is no slower standard method',
          docs: 'payouts/instant-payouts',
        },
        {
          id: 'money.payouts.instant-payout-eligibility-and-limits',
          name: 'Instant Payout eligibility and limits',
          status: 'not_applicable',
          description:
            'See whether the account qualifies for instant payouts and its daily limits',
          note: 'Limits of card and bank instant rails',
          docs: 'payouts/instant-payouts',
        },
        {
          id: 'money.payouts.manage-payout-methods',
          name: 'Manage payout methods',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Add or remove the cards and accounts that can receive payouts',
          note: 'The dashboard keeps one Solana wallet per account, replaced in Settings; more wallets only through the API',
          docs: 'payouts/instant-payouts',
        },
        {
          id: 'money.payouts.payouts-in-the-mobile-app',
          name: 'Payouts in the mobile app',
          status: 'missing',
          needs: ['mobile-app'],
          description: 'Start and watch manual payouts from a phone app',
          note: 'There is no mobile app',
          docs: 'payouts/instant-payouts',
        },
        {
          id: 'money.payouts.advance-funding-for-instant-payouts',
          name: 'Advance funding for Instant Payouts',
          status: 'not_applicable',
          description:
            'Pay out pending funds early as an advance that is reversed if the payout fails',
          note: 'Advances on pending card funds',
          docs: 'payouts/instant-payouts-with-advance-funding',
        },
        {
          id: 'money.payouts.next-day-settlement',
          name: 'Next-day settlement',
          status: 'not_applicable',
          description:
            'Get funds from eligible payments the next business day, for a fee',
          note: 'Card settlement timing',
          docs: 'payouts/next-day-settlement',
        },
        {
          id: 'money.payouts.two-day-ach-settlement',
          name: 'Two-day ACH settlement',
          status: 'not_applicable',
          description:
            'Shorten bank-debit settlement from four business days to two',
          note: 'Bank debits',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.multi-currency-settlement',
          name: 'Multi-currency settlement',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Hold a balance in several settlement currencies, each with its own payout account',
          note: 'USDC is the only currency',
          docs: 'payouts/multi-currency-settlement',
        },
        {
          id: 'money.payouts.default-settlement-currency',
          name: 'Default settlement currency',
          status: 'missing',
          needs: ['fiat-ramp'],
          description: 'Choose which currency other payments convert into',
          note: 'USDC is the only currency',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.customized-start-of-day',
          name: 'Customized start of day',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Set the hour at which a payout day begins, so payouts group a local day of sales',
          note: 'There are no automatic payouts to group by day',
          docs: 'payouts/customized-start-of-day',
        },
        {
          id: 'money.payouts.account-level-payout-descriptor',
          name: 'Account-level payout descriptor',
          status: 'not_applicable',
          description:
            'Set one text that appears on the bank statement for every payout',
          note: 'Bank statement text; a wallet transfer has no statement',
          docs: 'payouts/statement-descriptors',
        },
        {
          id: 'money.payouts.payout-level-descriptor',
          name: 'Payout-level descriptor',
          status: 'not_applicable',
          description:
            'Set a different statement text on a single payout when creating it',
          note: 'Bank statement text; the API stores a descriptor but it is not written on-chain',
          docs: 'payouts/statement-descriptors',
        },
        {
          id: 'money.payouts.payout-trace-id',
          name: 'Payout trace ID',
          status: 'supported',
          description:
            'Copy a reference for a payout to trace it with the receiving side',
          note: 'The payout panel shows the Solana transaction hash, with a View on blockchain button',
          docs: 'payouts/trace-id',
        },
        {
          id: 'money.payouts.settle-into-a-financial-account',
          name: 'Settle into a financial account',
          status: 'missing',
          description:
            'Have payment proceeds land in a stored-value account, not a bank',
          note: "Proceeds stay as USDC in the platform's own wallet; there is no separate stored-value account",
          docs: 'payouts',
        },
        {
          id: 'money.payouts.financing-payouts',
          name: 'Financing payouts',
          status: 'not_applicable',
          description:
            'Receive approved business financing into a bank or stored-value account',
          note: 'Business loans paid to a bank',
          docs: 'payouts',
        },
        {
          id: 'money.payouts.test-payouts',
          name: 'Test payouts',
          status: 'partial',
          needs: ['test-tooling'],
          description: 'Simulate successful and failed payouts in test mode',
          note: 'Test instances pay out with simulated funds or on Solana Devnet; a failed payout cannot be triggered',
          docs: 'payouts',
        },
      ],
    },
    {
      name: 'Financial reports',
      features: [
        {
          id: 'money.financial-reports.reports-hub-and-report-chooser',
          name: 'Reports hub and report chooser',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Open one page that lists the financial reports and pick the right one for a task',
          docs: 'reports/select-a-report',
        },
        {
          id: 'money.financial-reports.balance-summary-report',
          name: 'Balance summary report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See the balance at the start and end of a period, with the activity and payouts between',
          note: 'Balances shows the current USDC balance only, not a statement for a period',
          docs: 'reports/balance',
        },
        {
          id: 'money.financial-reports.balance-change-from-activity-section',
          name: 'Balance change from activity section',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See totals for a period grouped by category, in summary or one row per transaction',
          docs: 'reports/balance',
        },
        {
          id: 'money.financial-reports.payouts-section-of-the-balance-report',
          name: 'Payouts section of the Balance report',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'See how many payouts left the balance in a period and their total, and download the list',
          note: 'Transactions > Payouts exports every payout as CSV; no period, count or total',
          docs: 'reports/balance',
        },
        {
          id: 'money.financial-reports.balance-report-pdf-export',
          name: 'Balance report PDF export',
          status: 'missing',
          needs: ['reports-analytics', 'pdf'],
          description: 'Export the balance report as a summary or itemised PDF',
          docs: 'reports/balance',
        },
        {
          id: 'money.financial-reports.per-section-csv-export-summary-or-itemized',
          name: 'Per-section CSV export, summary or itemized',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Export one section of a report as CSV, as totals or as every transaction behind them',
          note: 'Transactions exports each tab as an itemised CSV; there are no reports and no summary totals',
          docs: 'reports/balance',
        },
        {
          id: 'money.financial-reports.choose-exported-columns',
          name: 'Choose exported columns',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Pick which columns a download contains, including extra ones such as product and country',
          note: 'The CSV has fixed columns',
          docs: 'reports/balance',
        },
        {
          id: 'money.financial-reports.payout-reconciliation-report',
          name: 'Payout reconciliation report',
          status: 'missing',
          needs: ['payouts-automation', 'reports-analytics'],
          description:
            'Match each automatic payout to the payments, refunds and fees it settled',
          note: 'There are no automatic payouts to reconcile',
          docs: 'reports/payout-reconciliation',
        },
        {
          id: 'money.financial-reports.failed-payouts-section',
          name: 'Failed payouts section',
          status: 'missing',
          needs: ['reports-analytics', 'payouts-automation'],
          description:
            'See a breakdown of the automatic payouts that failed in a period',
          docs: 'reports/payout-reconciliation',
        },
        {
          id: 'money.financial-reports.ending-balance-reconciliation-section',
          name: 'Ending balance reconciliation section',
          status: 'missing',
          needs: ['reports-analytics', 'payouts-automation'],
          description:
            'See the transactions not yet paid out at the end of a period, grouped by category',
          docs: 'reports/payout-reconciliation',
        },
        {
          id: 'money.financial-reports.per-category-itemized-download',
          name: 'Per-category itemized download',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Download only one category's transactions from a report section",
          docs: 'reports/payout-reconciliation',
        },
        {
          id: 'money.financial-reports.reconciliation-for-a-single-payout',
          name: 'Reconciliation for a single payout',
          status: 'missing',
          needs: ['payouts-automation', 'reports-analytics'],
          description:
            'Get the reconciliation of one named payout, not of a date range',
          docs: 'reports/report-types/payout-reconciliation',
        },
        {
          id: 'money.financial-reports.find-the-transactions-in-a-payout',
          name: 'Find the transactions in a payout',
          status: 'missing',
          needs: ['payouts-automation', 'reports-analytics'],
          description:
            'Follow a set procedure in the reports to list what one payout contained',
          docs: 'reports/payout-reconciliation',
        },
        {
          id: 'money.financial-reports.activity-breakdown-drill-down',
          name: 'Activity breakdown drill-down',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Click any total in a report to see the transactions behind it on screen',
          docs: 'reports/activity-breakdown',
        },
        {
          id: 'money.financial-reports.activity-breakdown-filters',
          name: 'Activity breakdown filters',
          status: 'missing',
          needs: ['reports-analytics', 'search-filters'],
          description:
            'Narrow the drilled-down transactions by customer, payment method, country or product',
          docs: 'reports/activity-breakdown',
        },
        {
          id: 'money.financial-reports.activity-breakdown-export',
          name: 'Activity breakdown export',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Download the filtered transactions as CSV, including rows beyond the visible page',
          docs: 'reports/activity-breakdown',
        },
        {
          id: 'money.financial-reports.activity-breakdown-column-editor',
          name: 'Activity breakdown column editor',
          status: 'missing',
          needs: ['reports-analytics', 'search-filters'],
          description:
            'Choose which columns the on-screen transaction table shows',
          docs: 'reports/activity-breakdown',
        },
        {
          id: 'money.financial-reports.report-navigation-breadcrumbs-and-feedback',
          name: 'Report navigation breadcrumbs and feedback',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Move between a report and its drill-down while keeping the date range, and send feedback',
          docs: 'reports/activity-breakdown',
        },
        {
          id: 'money.financial-reports.fees-report-all-fees',
          name: 'Fees report (All fees)',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See every fee taken from the balance, totalled by product or itemised per transaction',
          note: 'No fees report; the transactions CSV has a fee column',
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.fees-report-date-basis',
          name: 'Fees report date basis',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Switch the fees report between the date a fee hit the balance and the date it was incurred',
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.find-the-fees-for-one-transaction',
          name: 'Find the fees for one transaction',
          status: 'partial',
          needs: ['reports-analytics', 'search-filters'],
          description:
            'Filter the itemised fees by a payment, payout or transfer ID to see each fee on it',
          note: 'Payment detail shows amount, application fee and net; there is no itemised fees download',
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.reconcile-fee-totals-against-the-balance-report',
          name: 'Reconcile fee totals against the Balance report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Use the same dates in the fees and balance reports so their fee totals can be compared',
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.reconcile-a-tax-invoice-for-fees',
          name: 'Reconcile a tax invoice for fees',
          status: 'missing',
          needs: ['reports-analytics', 'tax'],
          description:
            'Pick one tax invoice issued for fees and see the fees that make it up',
          docs: 'reports/report-types/fees',
        },
        {
          id: 'money.financial-reports.plans-and-fees-page',
          name: 'Plans and fees page',
          status: 'missing',
          description: "Look up the rates of the account's pricing plan",
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.fee-invoice-history',
          name: 'Fee invoice history',
          status: 'missing',
          description:
            'Download the tax invoices issued for fees from a history page',
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.limit-a-fees-export-by-product',
          name: 'Limit a fees export by product',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Cut a fees download that is too large down to chosen products',
          docs: 'reports/all-fees',
        },
        {
          id: 'money.financial-reports.report-date-range',
          name: 'Report date range',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run a report for last month, an earlier month, month to date or custom dates',
          note: 'The CSV export always covers all history',
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.report-time-zone',
          name: 'Report time zone',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "View and filter a report in the account's time zone or in UTC",
          note: 'CSV times are always UTC',
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.report-currency-selector',
          name: 'Report currency selector',
          status: 'missing',
          needs: ['reports-analytics', 'fiat-ramp'],
          description: 'View a report for one settlement currency at a time',
          note: 'USDC is the only currency',
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.connected-accounts-filter',
          name: 'Connected accounts filter',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run a report for the platform only, all connected accounts, a chosen set or one account',
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.reports-link-on-a-connected-account-s-page',
          name: "Reports link on a connected account's page",
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Open the financial reports of one connected account from its page',
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.scheduled-reports',
          name: 'Scheduled reports',
          status: 'missing',
          needs: ['reports-analytics', 'email'],
          description:
            'Have a report prepared daily, weekly or monthly and get an email when it is ready',
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.report-data-availability',
          name: 'Report data availability',
          status: 'missing',
          needs: ['reports-analytics'],
          description: "Know when a day's data is ready to report on",
          docs: 'reports/options',
        },
        {
          id: 'money.financial-reports.metadata-as-report-columns',
          name: 'Metadata as report columns',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Add the metadata keys set on payments, transfers and customers as columns in a download',
          docs: 'reports/metadata',
        },
        {
          id: 'money.financial-reports.reports-across-several-accounts',
          name: 'Reports across several accounts',
          status: 'missing',
          needs: ['reports-analytics', 'team-access'],
          description:
            'View one combined report for all the accounts of an organisation',
          docs: 'reports/multiple-accounts',
        },
        {
          id: 'money.financial-reports.multi-account-download-formats',
          name: 'Multi-account download formats',
          status: 'missing',
          needs: ['reports-analytics', 'team-access'],
          description:
            'Download several accounts as one summed report, one joined report or a file per account',
          docs: 'reports/multiple-accounts',
        },
        {
          id: 'money.financial-reports.report-file-size-limits',
          name: 'Report file size limits',
          status: 'partial',
          needs: ['reports-analytics', 'search-filters'],
          description:
            'Know the size cap on a download and bring it under the cap with filters',
          note: 'The CSV export stops at 5,000 rows and says to narrow the filters; the status filter is the only one',
          docs: 'reports/multiple-accounts',
        },
        {
          id: 'money.financial-reports.reserve-releases-report',
          name: 'Reserve releases report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how much reserved money is due for release on each coming date, and export it',
          docs: 'reports/reserves',
        },
        {
          id: 'money.financial-reports.financial-account-report',
          name: 'Financial account report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Reconcile a stored-value account from its starting balance, activity and ending balance',
          docs: 'reports/report-types/financial-accounts',
        },
        {
          id: 'money.financial-reports.tax-report',
          name: 'Tax report',
          status: 'missing',
          needs: ['tax', 'reports-analytics'],
          description:
            'Export the tax collected on transactions, itemised or summarised',
          docs: 'reports/report-types/tax',
        },
        {
          id: 'money.financial-reports.connect-report-variants',
          name: 'Connect report variants',
          status: 'missing',
          needs: ['reports-analytics', 'connect-money'],
          description:
            'Run the balance, payout and fee reports for connected accounts, and list those with negative balances',
          docs: 'reports/report-types/connect',
        },
        {
          id: 'money.financial-reports.commerce-report',
          name: 'Commerce report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Export a snapshot of the product catalogue feed sent to AI agents',
          docs: 'reports/report-types/commerce',
        },
        {
          id: 'money.financial-reports.reporting-categories',
          name: 'Reporting categories',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Read every balance movement under a finance-friendly category, finer than its raw type',
          note: 'Each balance transaction has a reporting category, included in the CSV; nothing groups or totals by it',
          docs: 'reports/reporting-categories',
        },
        {
          id: 'money.financial-reports.run-reports-from-code-v1',
          name: 'Run reports from code (v1)',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Start a report run for a type and period, wait for a webhook, and download the CSV',
          docs: 'reports/v1-api',
        },
        {
          id: 'money.financial-reports.run-reports-from-code-v2',
          name: 'Run reports from code (v2)',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run a named report or a SQL template and read the rows in the response',
          docs: 'data/api/reports',
        },
        {
          id: 'money.financial-reports.marketing-analytics',
          name: 'Marketing analytics',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Join payment data to ad platform data to see customers and revenue per campaign',
          docs: 'reports/marketing-analytics',
        },
      ],
    },
    {
      name: 'Payments analytics',
      features: [
        {
          id: 'money.payments-analytics.payments-analytics-page',
          name: 'Payments analytics page',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Track how payments perform, with filters and a comparison of two periods',
          note: 'Home charts gross volume, net volume and new customers, with a date range and previous-period comparison; no more',
          docs: 'payments/analytics',
        },
        {
          id: 'money.payments-analytics.acceptance-analytics',
          name: 'Acceptance analytics',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See the payment success rate, where payments fail and why',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.success-rate-versus-authorization-rate-toggle',
          name: 'Success rate versus authorization rate toggle',
          status: 'not_applicable',
          description:
            'Switch every chart between the whole-funnel success rate and the rate at the card network',
          note: 'Card network authorisation',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.raw-versus-deduplicated-rate',
          name: 'Raw versus deduplicated rate',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Count every attempt, or collapse retries of the same payment into one',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.processor-filter',
          name: 'Processor filter',
          status: 'not_applicable',
          description:
            'Show acceptance for one processor when payments run through several',
          note: 'Several card processors',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.include-connected-accounts-toggle',
          name: 'Include connected accounts toggle',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Include or leave out connected accounts' own charges in the analytics",
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.organization-account-picker-and-display-currency',
          name: 'Organization account picker and display currency',
          status: 'missing',
          needs: ['reports-analytics', 'team-access', 'localisation'],
          description:
            'View acceptance for one account of an organisation and change the display currency',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.key-metrics-report',
          name: 'Key metrics report',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'See the headline success rate, payment count and volume over time',
          note: 'Home charts gross volume over time; no success rate or payment count',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.payments-breakdown-report',
          name: 'Payments breakdown report',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Pivot payments by their attributes',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.failed-payments-report',
          name: 'Failed payments report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See failed payments split by where they failed, with the reasons',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.blocked-payments-report',
          name: 'Blocked payments report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See the payments stopped by fraud rules before they were sent',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.transaction-detail-page-and-download',
          name: 'Transaction detail page and download',
          status: 'partial',
          needs: ['reports-analytics', 'search-filters'],
          description:
            'Open the payments behind any chart and download them with the current filters',
          note: "More details on a Home chart opens Transactions, which exports to CSV; the chart's date range is not carried over",
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.explore-in-sigma',
          name: 'Explore in Sigma',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Open the SQL behind a chart as a template for custom analysis',
          docs: 'payments/analytics/acceptance',
        },
        {
          id: 'money.payments-analytics.authentication-analytics',
          name: 'Authentication analytics',
          status: 'not_applicable',
          description:
            'See how 3D Secure affects payment success, and download the data',
          note: '3D Secure on cards',
          docs: 'payments/analytics/authentication',
        },
        {
          id: 'money.payments-analytics.disputes-analytics',
          name: 'Disputes analytics',
          status: 'not_applicable',
          description:
            'Monitor dispute and fraud rates, reasons, evidence and win rates',
          note: 'Disputes',
          docs: 'payments/analytics/disputes',
        },
        {
          id: 'money.payments-analytics.payment-methods-analytics',
          name: 'Payment methods analytics',
          status: 'missing',
          needs: ['reports-analytics', 'stablecoin-extras'],
          description:
            'See count, volume, average order value and share for each payment method',
          note: 'USDC on Solana is the only method',
          docs: 'payments/analytics/payment-methods',
        },
        {
          id: 'money.payments-analytics.optimization-page',
          name: 'Optimization page',
          status: 'not_applicable',
          description:
            'See the estimated uplift and savings from card authorisation features',
          note: 'Card authorisation features',
          docs: 'payments/analytics/optimization',
        },
        {
          id: 'money.payments-analytics.authorization-boost-a-b-test',
          name: 'Authorization Boost A/B test',
          status: 'not_applicable',
          description:
            'Run and read a 30-day split test of card optimisation features',
          note: 'Card authorisation features',
          docs: 'payments/analytics/optimization/a-b-testing',
        },
        {
          id: 'money.payments-analytics.recommendations',
          name: 'Recommendations',
          status: 'not_applicable',
          description:
            'See suggested changes with their estimated effect on acceptance, and dismiss them',
          note: 'Card acceptance advice',
          docs: 'payments/analytics/recommendations',
        },
      ],
    },
    {
      name: 'Identity',
      features: [
        {
          id: 'money.identity.identity-application',
          name: 'Identity application',
          status: 'partial',
          needs: ['identity'],
          description:
            'Apply to use identity verification before creating sessions',
          note: 'No application: the platform connects its own Didit account in Settings; there is no built-in verification',
          docs: 'identity',
        },
        {
          id: 'money.identity.hosted-verification-page',
          name: 'Hosted verification page',
          status: 'partial',
          needs: ['identity'],
          description:
            'Send a person to a hosted page to photograph an ID, then return them to a chosen URL',
          note: "Connected accounts only: a link or the Start button opens Didit's hosted flow, then returns; not for customers",
          docs: 'identity/verify-identity-documents',
        },
        {
          id: 'money.identity.verification-modal',
          name: 'Verification modal',
          status: 'missing',
          needs: ['identity', 'embedded-ui'],
          description: 'Show the capture flow in a pop-up on your own site',
          docs: 'identity/verify-identity-documents',
        },
        {
          id: 'money.identity.native-verification-screens',
          name: 'Native verification screens',
          status: 'missing',
          needs: ['identity', 'embedded-ui'],
          description:
            'Run the capture flow inside an iOS, Android or React Native app',
          docs: 'identity/verify-identity-documents',
        },
        {
          id: 'money.identity.document-check',
          name: 'Document check',
          status: 'partial',
          needs: ['identity'],
          description:
            'Verify a government ID, with live warnings while it is photographed',
          note: 'Didit checks the ID in its hosted flow for connected accounts; Zoneless records the outcome, not the document',
          docs: 'identity/verification-checks',
        },
        {
          id: 'money.identity.selfie-check',
          name: 'Selfie check',
          status: 'missing',
          needs: ['identity'],
          description:
            "Match a live photo of the person's face to the photo on the ID",
          note: "The API accepts a selfie option but does not pass it on; checks are whatever the platform's Didit workflow runs",
          docs: 'identity/verification-checks',
        },
        {
          id: 'money.identity.id-number-check',
          name: 'ID number check',
          status: 'missing',
          needs: ['identity'],
          description:
            'Verify a name, date of birth and national ID number against databases',
          note: "The id_number type is accepted, but every session runs the platform's Didit workflow",
          docs: 'identity/verification-checks',
        },
        {
          id: 'money.identity.phone-email-and-address-checks',
          name: 'Phone, email and address checks',
          status: 'missing',
          needs: ['identity'],
          description:
            'Confirm that a phone number, email or address belongs to the person',
          note: 'Onboarding flags disposable emails, VOIP phones and country mismatches, but does not confirm ownership',
          docs: 'identity/verification-checks',
        },
        {
          id: 'money.identity.consent-and-refusal',
          name: 'Consent and refusal',
          status: 'missing',
          needs: ['identity'],
          description:
            'Ask for consent before biometric capture, and record when the person declines or has no camera',
          note: "Capture happens on Didit's page; Zoneless records no consent or refusal",
          docs: 'identity/verify-identity-documents',
        },
        {
          id: 'money.identity.create-a-verification-in-the-dashboard',
          name: 'Create a verification in the Dashboard',
          status: 'partial',
          needs: ['identity', 'dashboard-crud'],
          description:
            'Create a one-off verification by hand and copy a single-use link to send',
          note: 'Request information on a connected account makes a document-check link to copy; connected accounts only',
          docs: 'identity/verify-identity-documents',
        },
        {
          id: 'money.identity.verification-flows',
          name: 'Verification flows',
          status: 'partial',
          needs: ['identity'],
          description: 'Save a named, reusable set of checks and edit it later',
          note: 'Settings hold one Didit KYC and one KYB workflow ID; the checks in them are edited in Didit',
          docs: 'identity/verification-flows',
        },
        {
          id: 'money.identity.flow-details-page',
          name: 'Flow details page',
          status: 'missing',
          needs: ['identity'],
          description:
            "See a flow's settings and every verification made from it, and switch its link on or off",
          docs: 'identity/verification-flows',
        },
        {
          id: 'money.identity.static-verification-link',
          name: 'Static verification link',
          status: 'missing',
          needs: ['identity'],
          description:
            'Share one link that never expires and starts a new verification for each person who opens it',
          docs: 'identity/verification-flows',
        },
        {
          id: 'money.identity.branding-of-the-verification-flow',
          name: 'Branding of the verification flow',
          status: 'missing',
          needs: ['identity', 'branding'],
          description:
            'Show the company name, logo and colour on the hosted flow',
          note: "The hosted flow is Didit's page, styled in Didit",
          docs: 'identity/before-going-live',
        },
        {
          id: 'money.identity.verifications-list',
          name: 'Verifications list',
          status: 'missing',
          needs: ['identity'],
          description:
            'Scan all verifications with their status, document country, name and check results',
          note: 'The API lists sessions; the dashboard shows identity status only on each connected account',
          docs: 'identity/review-tools',
        },
        {
          id: 'money.identity.verification-detail-page',
          name: 'Verification detail page',
          status: 'partial',
          needs: ['identity'],
          description:
            'Inspect the captured images, extracted data and failure reasons of one verification',
          note: "A connected account's page shows identity status, what is due, notes and Didit session IDs; no images or data",
          docs: 'identity/review-tools',
        },
        {
          id: 'money.identity.insights-panel',
          name: 'Insights panel',
          status: 'missing',
          needs: ['identity'],
          description:
            'Read the risk signals behind a decision, such as document authenticity and selfie match',
          docs: 'identity/insights',
        },
        {
          id: 'money.identity.override-a-verification-status',
          name: 'Override a verification status',
          status: 'partial',
          needs: ['identity'],
          description:
            'Mark a person verified or unverified by hand after review',
          note: 'The platform can dismiss review flags, or reject and unreject an account; it cannot mark a document check passed',
          docs: 'identity/review-tools',
        },
        {
          id: 'money.identity.blocklist',
          name: 'Blocklist',
          status: 'missing',
          needs: ['identity'],
          description:
            'Block a document or a face so later verifications that match it fail',
          docs: 'identity/review-tools',
        },
        {
          id: 'money.identity.duplicate-face-detection',
          name: 'Duplicate face detection',
          status: 'missing',
          needs: ['identity'],
          description: 'See which other verifications used the same face',
          note: 'Flags accounts that share an email, phone, wallet or signup IP; no face matching',
          docs: 'identity/review-tools',
        },
        {
          id: 'money.identity.identity-analytics',
          name: 'Identity analytics',
          status: 'missing',
          needs: ['identity', 'reports-analytics'],
          description:
            'See verifications created, started, submitted and passed over time, with completion rates',
          docs: 'identity/review-tools',
        },
        {
          id: 'money.identity.find-a-verification-by-email-or-reference',
          name: 'Find a verification by email or reference',
          status: 'partial',
          needs: ['search-filters', 'identity'],
          description:
            'Search the dashboard for verifications by email or by a reference ID',
          note: 'Search finds a connected account by name, email or ID, and its page shows identity status; no session search',
          docs: 'identity/verification-flows',
        },
        {
          id: 'money.identity.redact-a-verification',
          name: 'Redact a verification',
          status: 'partial',
          needs: ['identity'],
          description:
            "Delete a verification's personal data and images on a deletion request",
          note: "API only: redact clears the session's link and details; no dashboard action, and Didit's copy is not touched",
          docs: 'identity/verification-sessions',
        },
        {
          id: 'money.identity.cancel-a-verification',
          name: 'Cancel a verification',
          status: 'supported',
          description:
            'Invalidate a verification before it is processed so it cannot be submitted',
          note: 'API: cancel a verification session',
          docs: 'identity/verification-sessions',
        },
        {
          id: 'money.identity.retry-after-failure',
          name: 'Retry after failure',
          status: 'partial',
          needs: ['identity'],
          description:
            'Give the person a fresh link for the same verification, keeping the record of failed attempts',
          note: 'Request information gives a new link, but it opens a new session, not the failed one',
          docs: 'identity/verification-sessions',
        },
        {
          id: 'money.identity.restricted-access-to-sensitive-results',
          name: 'Restricted access to sensitive results',
          status: 'missing',
          needs: ['identity', 'developer-tools'],
          description:
            'Limit who can read ID numbers, dates of birth and images with a restricted key',
          docs: 'identity/access-verification-results',
        },
        {
          id: 'money.identity.team-access-to-results',
          name: 'Team access to results',
          status: 'missing',
          needs: ['team-access', 'identity'],
          description:
            'Let chosen team members view sensitive results in the dashboard',
          docs: 'identity/access-verification-results',
        },
        {
          id: 'money.identity.verification-events-in-the-dashboard',
          name: 'Verification events in the Dashboard',
          status: 'missing',
          needs: ['developer-tools', 'identity'],
          description: 'Browse the events a verification produced',
          note: 'Identity events go to webhooks; the dashboard has no events browser',
          docs: 'identity/handle-verification-outcomes',
        },
        {
          id: 'money.identity.customer-facing-explanation-text',
          name: 'Customer-facing explanation text',
          status: 'missing',
          description:
            'Copy ready wording that explains identity checks to your own users',
          docs: 'identity/explaining-identity',
        },
        {
          id: 'money.identity.go-live-checklist',
          name: 'Go-live checklist',
          status: 'missing',
          description:
            'Work through a list of things to settle before launching identity checks',
          docs: 'identity/before-going-live',
        },
        {
          id: 'money.identity.supported-uses-and-locations',
          name: 'Supported uses and locations',
          status: 'missing',
          description:
            'Check which business countries and purposes may use identity verification',
          docs: 'identity/use-cases',
        },
      ],
    },
    {
      name: 'Global payouts',
      features: [
        {
          id: 'money.global-payouts.global-payouts-overview',
          name: 'Global Payouts overview',
          status: 'partial',
          needs: ['connect-seller', 'fiat-ramp'],
          description:
            'Send money from the balance to people and businesses who are not connected accounts',
          note: 'Pays USDC to Solana wallets only, and each payee must first be made a connected account',
          docs: 'global-payouts',
        },
        {
          id: 'money.global-payouts.recipients-list-and-add-recipient',
          name: 'Recipients list and add recipient',
          status: 'supported',
          description: 'Create a recipient and reuse it for later payouts',
          note: 'Connect > Accounts lists payees; Create makes one with a country and business type, reused for later payouts',
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.pay-via-email',
          name: 'Pay via email',
          status: 'missing',
          needs: ['email'],
          description:
            'Have the recipient emailed a link to a hosted form where they enter their own details',
          note: 'No email is sent; the platform copies the link and sends it itself',
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.share-the-collection-link-yourself',
          name: 'Share the collection link yourself',
          status: 'supported',
          description:
            'Copy the link to the hosted form and send it to the recipient yourself',
          note: 'Creating an account gives a one-time onboarding link, with its expiry, to copy and send',
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.enter-recipient-details-yourself',
          name: 'Enter recipient details yourself',
          status: 'partial',
          needs: ['connect-seller', 'dashboard-crud'],
          description:
            "Type the recipient's information and payout destination in the dashboard",
          note: "API only: the dashboard shows a payee's details and wallet but cannot edit them",
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.hosted-recipient-form',
          name: 'Hosted recipient form',
          status: 'supported',
          description:
            'Let a recipient submit identity and payout details on a co-branded hosted page',
          note: "Hosted onboarding: details, payout wallet, review, then back to the platform's return URL; one form for all countries",
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.brand-the-recipient-form',
          name: 'Brand the recipient form',
          status: 'partial',
          needs: ['branding'],
          description:
            'Put the business name, colour and icon on the hosted form',
          note: "The form shows the platform's name and logo; no colour or icon",
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.recipient-readiness-banners',
          name: 'Recipient readiness banners',
          status: 'supported',
          description:
            "See on a recipient's page whether information is still needed or no payout method is set",
          note: "A connected account's page shows its status, whether payouts are enabled, identity items due and its wallet",
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.recipient-payout-methods',
          name: 'Recipient payout methods',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            "Add, enable and set a default payout method on a recipient's page",
          note: "The account's page lists its wallets read-only; the payee sets one Solana wallet in onboarding or Settings",
          docs: 'global-payouts/recipient-creation',
        },
        {
          id: 'money.global-payouts.send-money-flow',
          name: 'Send money flow',
          status: 'partial',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Pick a recipient, enter the amount, choose the method, review rate and fees, and send',
          note: 'Add funds to the account, then Pay out and sign; one method, USDC on Solana, so no rate or fee review',
          docs: 'global-payouts/send-money',
        },
        {
          id: 'money.global-payouts.internal-note-on-a-payout',
          name: 'Internal note on a payout',
          status: 'partial',
          needs: ['dashboard-crud'],
          description: 'Attach a short private note to a payout',
          note: "The API takes a description, shown in the payout panel; the dashboard's payout dialog has no note field",
          docs: 'global-payouts/send-money',
        },
        {
          id: 'money.global-payouts.confirmation-email-to-the-recipient',
          name: 'Confirmation email to the recipient',
          status: 'missing',
          needs: ['email'],
          description: 'Have the recipient emailed when a payout is sent',
          docs: 'global-payouts/send-money',
        },
        {
          id: 'money.global-payouts.scheduled-payout',
          name: 'Scheduled payout',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Choose a future send date for a payout and list the scheduled ones',
          docs: 'global-payouts/send-money',
        },
        {
          id: 'money.global-payouts.confirmation-of-payee-uk',
          name: 'Confirmation of Payee (UK)',
          status: 'not_applicable',
          description:
            "Check that the recipient's name matches the bank's record before paying",
          note: 'Bank account name check',
          docs: 'global-payouts/send-money',
        },
        {
          id: 'money.global-payouts.verification-of-payee-eu',
          name: 'Verification of Payee (EU)',
          status: 'not_applicable',
          description:
            'See how closely a recipient name matches the IBAN holder before a SEPA payout',
          note: 'Bank account name check',
          docs: 'global-payouts/send-money',
        },
        {
          id: 'money.global-payouts.payout-status-filters',
          name: 'Payout status filters',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Filter the payouts list by status',
          note: 'The Payouts tab has no status filter',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.itemized-payout-receipt',
          name: 'Itemized payout receipt',
          status: 'missing',
          needs: ['pdf'],
          description: 'Open a receipt that lists the details of one payout',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.payout-timeline',
          name: 'Payout timeline',
          status: 'partial',
          needs: ['dashboard-crud'],
          description:
            'Read the history of status changes on a payout, with any failure reason',
          note: 'The payout panel shows status, completion date and failure reason; no history of status changes',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.payout-risk-review',
          name: 'Payout risk review',
          status: 'partial',
          description:
            'Have a payout held for review, or rejected, before it is sent',
          note: 'Payouts are refused while an account has an identity check due or is paused; single payouts are not reviewed',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.export-payouts',
          name: 'Export payouts',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Download payout history as CSV with a chosen time zone, date range and columns',
          note: 'Transactions > Payouts downloads every payout as CSV; fixed columns, UTC, no date range',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.balance-summary-for-the-sending-account',
          name: 'Balance summary for the sending account',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Download a balance summary or activity report for the account payouts are sent from',
          note: 'All activity exports every balance transaction as CSV; there is no balance summary',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.cancel-a-payout',
          name: 'Cancel a payout',
          status: 'partial',
          needs: ['dashboard-crud'],
          description: 'Cancel a payout that has not yet been sent',
          note: 'API only: a pending payout can be cancelled and its amount returns to the balance; no dashboard button',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.reverse-a-posted-payout',
          name: 'Reverse a posted payout',
          status: 'not_applicable',
          description:
            'Ask support to pull back a bank payout that has already posted',
          note: 'Bank recall; wallet payouts are final',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.default-payout-methods-setting',
          name: 'Default payout methods setting',
          status: 'missing',
          needs: ['fiat-ramp', 'stablecoin-extras'],
          description:
            'Choose the payout methods that apply by default to new payouts and recipients',
          note: 'One method: USDC to a Solana wallet',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.recipient-communication-setting',
          name: 'Recipient communication setting',
          status: 'missing',
          needs: ['email'],
          description:
            'Choose whether the provider emails recipients for you or you handle all contact',
          note: 'No email is sent to anyone',
          docs: 'global-payouts/manage-payouts',
        },
        {
          id: 'money.global-payouts.payout-methods-and-rails',
          name: 'Payout methods and rails',
          status: 'partial',
          needs: ['fiat-ramp'],
          description:
            'Pay to bank accounts, debit cards or crypto wallets, each with a stated arrival time',
          note: 'Crypto wallet only: USDC on Solana, landing in seconds; no bank or card rails',
          docs: 'global-payouts/payout-methods',
        },
        {
          id: 'money.global-payouts.payout-amount-limits',
          name: 'Payout amount limits',
          status: 'missing',
          needs: ['payouts-automation', 'fiat-ramp'],
          description:
            'Know the smallest and largest payout for each method and currency',
          note: 'No stated limits; the API takes any amount from 0.01 USDC',
          docs: 'global-payouts/payout-methods',
        },
        {
          id: 'money.global-payouts.supported-recipient-countries',
          name: 'Supported recipient countries',
          status: 'supported',
          description: 'Look up which countries and currencies can be paid',
          note: 'No list needed: a connected account can be in any country and is paid to its wallet',
          docs: 'global-payouts/recipient-countries',
        },
        {
          id: 'money.global-payouts.reuse-a-customer-s-payment-method-for-payouts',
          name: "Reuse a customer's payment method for payouts",
          status: 'missing',
          needs: ['stablecoin-extras', 'refunds'],
          description:
            'Pay a customer back to the payment method they paid with',
          note: "Payouts go only to a connected account's wallet, not to the wallet a customer paid from",
          docs: 'global-payouts/credential-reuse',
        },
        {
          id: 'money.global-payouts.payouts-to-apple-pay',
          name: 'Payouts to Apple Pay',
          status: 'not_applicable',
          description:
            "Send an instant payout to a debit card held in the recipient's phone wallet",
          note: 'Debit card in a phone wallet',
          docs: 'global-payouts/send-money/apple-pay',
        },
        {
          id: 'money.global-payouts.paper-checks',
          name: 'Paper checks',
          status: 'not_applicable',
          description: 'Mail a cheque to a recipient and track it',
          note: 'Bank cheques',
          docs: 'global-payouts/send-money/paper-checks',
        },
        {
          id: 'money.global-payouts.tax-forms-for-payout-recipients',
          name: 'Tax forms for payout recipients',
          status: 'missing',
          needs: ['tax'],
          description:
            'Get draft US 1099 forms built from payouts, fill in missing tax IDs and file them',
          docs: 'global-payouts/tax-reporting',
        },
      ],
    },
    {
      name: 'Data products',
      features: [
        {
          id: 'money.data-products.sigma-query-editor',
          name: 'Sigma query editor',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Write and run read-only SQL against account data inside the dashboard',
          note: "No query tool; a self-hosted instance keeps its data in the platform's own MongoDB database",
          docs: 'data/how-sigma-works',
        },
        {
          id: 'money.data-products.sigma-schema-browser-and-templates',
          name: 'Sigma schema browser and templates',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Browse tables and columns beside the editor and load ready-made queries',
          docs: 'data/write-queries',
        },
        {
          id: 'money.data-products.sigma-saved-and-shared-queries',
          name: 'Sigma saved and shared queries',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Save a query, see teammates' queries and share a read-only link",
          docs: 'data/write-queries',
        },
        {
          id: 'money.data-products.sigma-query-assistant',
          name: 'Sigma query assistant',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Ask in plain language for new SQL or a change to the SQL in the editor',
          docs: 'data/write-queries',
        },
        {
          id: 'money.data-products.sigma-results-table-charts-and-csv',
          name: 'Sigma results table, charts and CSV',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'View query results, chart them and download all rows as CSV',
          docs: 'data/write-queries',
        },
        {
          id: 'money.data-products.sigma-scheduled-queries',
          name: 'Sigma scheduled queries',
          status: 'missing',
          needs: ['reports-analytics', 'email'],
          description:
            'Run a saved query on a schedule and email the result link to subscribers',
          docs: 'data/schedule-queries',
        },
        {
          id: 'money.data-products.sigma-custom-metrics-and-metric-groups',
          name: 'Sigma custom metrics and metric groups',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Turn saved reports into tiles grouped on a metrics page, each with its chart',
          docs: 'data/how-sigma-works',
        },
        {
          id: 'money.data-products.sigma-across-an-organization',
          name: 'Sigma across an organization',
          status: 'missing',
          needs: ['reports-analytics', 'team-access'],
          description:
            'Run one query over several accounts, with results per account',
          docs: 'data/sigma-organizations',
        },
        {
          id: 'money.data-products.sigma-subscription-and-sandbox-use',
          name: 'Sigma subscription and sandbox use',
          status: 'missing',
          needs: ['reports-analytics', 'developer-tools'],
          description:
            'Use the query tool free against test data, and cancel the subscription from settings',
          docs: 'data/how-sigma-works',
        },
        {
          id: 'money.data-products.data-freshness-indicator',
          name: 'Data freshness indicator',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See when data was last loaded and use that time in queries',
          docs: 'data/data-freshness',
        },
        {
          id: 'money.data-products.connect-analytical-datasets',
          name: 'Connect analytical datasets',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Query ready-made tables of volume, fees, payouts and onboarding across all connected accounts',
          docs: 'data/connect-analytical-data',
        },
        {
          id: 'money.data-products.privy-wallet-datasets',
          name: 'Privy wallet datasets',
          status: 'missing',
          needs: ['stablecoin-extras', 'reports-analytics'],
          description:
            "Query app users, wallets and wallet balances from the wallet provider's data",
          docs: 'data/privy-analytical-data',
        },
        {
          id: 'money.data-products.data-pipeline-to-a-warehouse',
          name: 'Data Pipeline to a warehouse',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Share account data into a data warehouse without code, refreshed every few hours',
          docs: 'data/access-data-in-warehouse/data-warehouses',
        },
        {
          id: 'money.data-products.data-pipeline-to-cloud-storage',
          name: 'Data Pipeline to cloud storage',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Have account data delivered as files to a cloud storage bucket',
          docs: 'data/access-data-in-warehouse/cloud-storage',
        },
        {
          id: 'money.data-products.real-time-sync-to-postgres',
          name: 'Real-time sync to Postgres',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Keep a live copy of API objects in a Postgres database',
          note: 'No sync; a self-hosted instance already holds all its data in its own MongoDB database',
          docs: 'data/data-pipeline/real-time-sync-to-postgres',
        },
        {
          id: 'money.data-products.pipeline-controls',
          name: 'Pipeline controls',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Pause one table, pick which scheduled loads to receive, or pause the whole pipeline',
          docs: 'data/export-customizations',
        },
        {
          id: 'money.data-products.send-dashboard-reports-to-the-warehouse',
          name: 'Send Dashboard reports to the warehouse',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Have the standard financial reports delivered to the pipeline destination as CSV',
          docs: 'data/export-customizations',
        },
        {
          id: 'money.data-products.financial-report-views-in-snowflake',
          name: 'Financial report views in Snowflake',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run the financial reports as views inside the warehouse',
          docs: 'data/access-data-in-warehouse/data-warehouses',
        },
        {
          id: 'money.data-products.pipelines-across-an-organization',
          name: 'Pipelines across an organization',
          status: 'missing',
          needs: ['reports-analytics', 'team-access'],
          description:
            'See which accounts share data, and add or remove an account from a pipeline',
          docs: 'data/access-data-in-warehouse',
        },
        {
          id: 'money.data-products.queries-api',
          name: 'Queries API',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run ad-hoc SQL from code and page through or download the result',
          docs: 'data/api/queries',
        },
        {
          id: 'money.data-products.schema-browsing',
          name: 'Schema browsing',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Explore every table and column on an interactive page, or list them from code',
          docs: 'data/schema',
        },
        {
          id: 'money.data-products.data-search',
          name: 'Data search',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Ask a question and get the tables, metrics and reports that could answer it',
          docs: 'data/api/search',
        },
        {
          id: 'money.data-products.metrics-api',
          name: 'Metrics API',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Fetch ready-made metrics such as payment volume and churn as time series for a custom dashboard',
          note: 'A metrics endpoint feeds the Home charts with three metrics; it is not part of the public API',
          docs: 'data/metrics',
        },
        {
          id: 'money.data-products.analyze-data-with-an-ai-agent',
          name: 'Analyze data with an AI agent',
          status: 'missing',
          needs: ['reports-analytics', 'developer-tools'],
          description:
            'Connect an agent with read-only data access and ask it to reconcile payouts or build a dashboard',
          note: 'The CLI installs an agent skill for building on the API; no read-only data tools for agents',
          docs: 'data/analyze-with-ai',
        },
        {
          id: 'money.data-products.import-external-data',
          name: 'Import external data',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Upload or sync outside data for revenue, tax or usage billing, and check import errors',
          docs: 'data/import-external-data',
        },
        {
          id: 'money.data-products.import-connectors',
          name: 'Import connectors',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Connect a storage bucket or app store as a data source and map its files to a template',
          docs: 'data/import-external-data/connectors/s3',
        },
      ],
    },
    {
      name: 'Other',
      features: [
        {
          id: 'money.other.disputes-list-and-dispute-page',
          name: 'Disputes list and dispute page',
          status: 'not_applicable',
          description:
            "See a dispute's reason and deadline, then accept it or upload evidence",
          note: 'Stablecoin payments cannot be disputed',
          docs: 'disputes/responding',
        },
        {
          id: 'money.other.dispute-notifications',
          name: 'Dispute notifications',
          status: 'not_applicable',
          description:
            'Get an email, a dashboard notice and a push notification when a dispute arrives',
          note: 'Disputes',
          docs: 'disputes/responding',
        },
        {
          id: 'money.other.smart-disputes-and-auto-respond',
          name: 'Smart Disputes and auto-respond',
          status: 'not_applicable',
          description:
            'Have dispute evidence gathered and submitted automatically before the deadline',
          note: 'Disputes',
          docs: 'disputes/smart-disputes/auto-respond',
        },
        {
          id: 'money.other.dispute-prevention',
          name: 'Dispute prevention',
          status: 'not_applicable',
          description:
            'Auto-refund or deflect disputes through card network programmes',
          note: 'Disputes',
          docs: 'disputes/prevention',
        },
        {
          id: 'money.other.dispute-activity-and-rate',
          name: 'Dispute activity and rate',
          status: 'not_applicable',
          description:
            'See dispute rates and watch card network monitoring thresholds',
          note: 'Disputes',
          docs: 'disputes/measuring',
        },
        {
          id: 'money.other.appeals-and-arbitration',
          name: 'Appeals and arbitration',
          status: 'not_applicable',
          description: "Take a lost dispute to the card network's final stages",
          note: 'Disputes',
          docs: 'disputes/arbitration',
        },
        {
          id: 'money.other.fraud-review-queue-and-rules',
          name: 'Fraud review queue and rules',
          status: 'missing',
          description:
            'Place risky payments in a manual review queue and block payments by rule',
          note: 'Payment detail shows a risk level only',
          docs: 'risk/fraud/best-practices',
        },
        {
          id: 'money.other.mark-a-payment-as-fraudulent',
          name: 'Mark a payment as fraudulent',
          status: 'missing',
          description: 'Flag a payment as fraud to feed back into risk scoring',
          docs: 'risk/fraud/identifying-fraud',
        },
        {
          id: 'money.other.fraud-attack-alerts',
          name: 'Fraud attack alerts',
          status: 'missing',
          description: 'Get an alert when fraud rates jump',
          docs: 'risk/fraud/best-practices',
        },
        {
          id: 'money.other.customer-abuse-controls',
          name: 'Customer abuse controls',
          status: 'missing',
          description: 'Detect refund, resale and trial abuse',
          docs: 'risk/fraud/abuse',
        },
        {
          id: 'money.other.card-checks-and-card-testing-defence',
          name: 'Card checks and card testing defence',
          status: 'not_applicable',
          description:
            'Use card security code and address checks, and guard against card-testing attacks',
          note: 'Card checks',
          docs: 'risk/fraud/verification',
        },
        {
          id: 'money.other.agentic-commerce-page',
          name: 'Agentic commerce page',
          status: 'missing',
          description:
            'Onboard as a seller to AI agents and switch the connection to each agent on or off',
          docs: 'agentic-commerce/sellers/use-cases/retail/checkout',
        },
        {
          id: 'money.other.catalog-feed-upload-and-history',
          name: 'Catalog feed upload and history',
          status: 'missing',
          description:
            'Upload a product file for AI agents, see feed history and download the rejected rows',
          docs: 'agentic-commerce/sellers/use-cases/retail/checkout',
        },
        {
          id: 'money.other.agentic-commerce-settings',
          name: 'Agentic commerce settings',
          status: 'missing',
          description: 'Switch orders placed by agents to manual capture',
          docs: 'agentic-commerce/sellers/use-cases/retail/checkout/orders',
        },
        {
          id: 'money.other.agent-wallet',
          name: 'Agent wallet',
          status: 'missing',
          description:
            'Let an agent ask a customer to approve a purchase, or spend from a balance the customer funds',
          docs: 'agentic-commerce/agents/link-agent-wallet',
        },
        {
          id: 'money.other.protocols-and-paid-tools',
          name: 'Protocols and paid tools',
          status: 'missing',
          description:
            'Sell through agent checkout protocols and charge for calls to an MCP tool',
          docs: 'agentic-commerce/monetize-mcp',
        },
        {
          id: 'money.other.custom-objects-pages',
          name: 'Custom objects pages',
          status: 'missing',
          description:
            'View custom object definitions and their records in the dashboard',
          docs: 'custom-objects/dashboard',
        },
        {
          id: 'money.other.apps-and-workflows-on-custom-objects',
          name: 'Apps and workflows on custom objects',
          status: 'missing',
          needs: ['automation'],
          description:
            'Build a dashboard page for custom records and automate changes when they change',
          docs: 'custom-objects/apps-and-workflows',
        },
        {
          id: 'money.other.define-objects-in-code',
          name: 'Define objects in code',
          status: 'missing',
          description:
            'Describe typed objects in code and get API endpoints, search and a generated SDK for them',
          docs: 'custom-objects',
        },
      ],
    },
  ],
};
