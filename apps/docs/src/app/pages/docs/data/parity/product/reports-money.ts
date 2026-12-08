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
          name: 'Turn on stablecoin payments',
          status: 'supported',
          description:
            'Ask for the crypto payment method in settings and wait for it to go live',
          note: 'USDC on Solana is the only method and is always on; there is nothing to request or review',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          name: 'Crypto offered at checkout without code',
          status: 'partial',
          description:
            'Have the crypto option appear to buyers on payment links and hosted or embedded checkout',
          note: 'Hosted checkout and payment links always offer USDC on Solana; no embedded checkout or payment element',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          name: 'Customer pays from a wallet',
          status: 'supported',
          description:
            'Let a buyer connect a wallet on a hosted page, approve the payment and return to the shop',
          note: "Hosted checkout: connect a Solana wallet and approve USDC, sent straight to the platform's own wallet; no token or chain choice",
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'Accepted tokens and chains for payments',
          status: 'partial',
          description:
            'Take USDC on several chains, plus other dollar stablecoins',
          note: 'USDC on Solana only; no Ethereum, Base, Polygon or Tempo, and no USDP, USDG or OUSD',
          docs: 'stablecoins/availability',
        },
        {
          name: 'Where stablecoin payments are offered',
          status: 'supported',
          description:
            'Accept from buyers worldwide as a business in a country the provider allows',
          note: 'Self-hosted, so no country list or approval; any platform can take USDC from a Solana wallet',
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'Fiat settlement of stablecoin payments',
          status: 'not_applicable',
          description:
            'Receive a stablecoin payment in the balance as local currency',
          note: "Needs a fiat balance and a bank; payments settle as USDC in the platform's own wallet",
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'Stablecoin refunds',
          status: 'missing',
          description:
            'Refund all or part of a payment to the wallet that paid',
          note: 'There are no refunds of any kind',
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'No disputes on stablecoin payments',
          status: 'supported',
          description:
            'Rely on a stablecoin payment never becoming a chargeback',
          note: 'On-chain USDC payments are final; there is no dispute or chargeback path',
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'On-chain details on a payment',
          status: 'supported',
          description:
            'See the transaction hash, paying wallet, chain and token of a payment',
          note: 'Payment detail shows wallet address, network, token and transaction hash, with a Solana Explorer link',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          name: 'Stablecoin payments on platforms',
          status: 'partial',
          description:
            'Take crypto for every way a platform charges on behalf of its connected accounts',
          note: 'The platform takes the USDC payment and moves funds to accounts with transfers; nothing to request, but no direct charges',
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'Stablecoins in invoices and payment links',
          status: 'partial',
          description: 'Offer crypto on hosted invoices and payment links',
          note: 'Payment links take USDC on Solana; there is no hosted invoice page',
          docs: 'payments/stablecoin-payments',
        },
        {
          name: 'Stablecoin subscriptions',
          status: 'supported',
          description:
            'Have a buyer authorise their wallet at checkout so later subscription payments are pulled from it',
          note: "Checkout takes an on-chain USDC authorisation on Solana; later cycles are collected from the buyer's own wallet",
          docs: 'billing/subscriptions/stablecoins',
        },
        {
          name: 'Tax on stablecoin payments',
          status: 'missing',
          description:
            'Work out tax on a stablecoin payment the same way as on a card payment',
          note: 'There is no tax feature',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          name: 'Stablecoins inside Onelink',
          status: 'missing',
          description:
            'Let returning buyers pay from a wallet saved in their consumer wallet account',
          note: 'No saved wallets; the buyer connects a Solana wallet for each one-time payment',
          docs: 'payments/link/stablecoins',
        },
        {
          name: 'Deposit-mode payments',
          status: 'missing',
          description:
            'Show the buyer a deposit address and complete the payment when the exact amount arrives',
          note: 'Buyers pay by signing in a connected wallet; deposit addresses exist only for platform top-ups',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          name: 'Deposit-mode failure rules',
          status: 'missing',
          description:
            'Know that a wrong chain, token or amount, or a late transfer, cannot be matched or returned',
          note: 'No deposit mode for payments, so there are no deposits to match',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          name: 'Deposit-mode refunds',
          status: 'missing',
          description:
            'Refund a deposit payment to the wallet the funds came from',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          name: 'Simulate a crypto deposit',
          status: 'supported',
          description:
            'Complete or fail a test payment with a test helper, not a testnet transfer',
          note: 'Simulated test instances: a test helper completes a checkout session, and checkout has a Test wallet to approve or decline',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          name: 'Testnet testing of wallet payments',
          status: 'supported',
          description:
            'Pay a test checkout with testnet tokens from a real wallet',
          note: 'A test instance set to on-chain settlement uses Solana Devnet, with faucet links for SOL and USDC in the dashboard',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          name: 'Machine payments in stablecoins',
          status: 'missing',
          description:
            'Charge software agents per request in stablecoins over agent payment protocols',
          note: 'No MPP or x402 support',
          docs: 'payments/machine',
        },
        {
          name: 'Supported assets and networks page',
          status: 'partial',
          description:
            'Look up which tokens and chains each product works with, and where',
          note: 'The answer is the same everywhere, USDC on Solana, and the guides say so; no availability page',
          docs: 'stablecoins/availability',
        },
        {
          name: 'Tempo network',
          status: 'missing',
          description:
            'Use a payments blockchain with very low fees across the stablecoin products',
          note: 'Solana is the only chain',
          docs: 'stablecoins/ecosystem/tempo',
        },
        {
          name: 'Open USD (OUSD)',
          status: 'missing',
          description:
            'Accept, hold, pay out and spend a second dollar stablecoin beside USDC',
          note: 'USDC is the only token',
          docs: 'stablecoins/ecosystem/ousd',
        },
        {
          name: 'Privy wallets',
          status: 'missing',
          description:
            'Sign app users in and create embedded wallets for them, with approval rules on wallet actions',
          note: 'No embedded wallets; buyers and payees bring their own Solana wallet',
          docs: 'stablecoins/ecosystem/privy',
        },
        {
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
          name: 'Enable a stablecoin balance',
          status: 'supported',
          description:
            "Add a stablecoin as a currency on the account's stored balance",
          note: "USDC on Solana is the only balance, set up in the first-run wizard with the platform's own wallet",
          docs: 'treasury/stablecoins',
        },
        {
          name: 'Hold a stablecoin balance',
          status: 'supported',
          description:
            'Keep a balance in a stablecoin and see it in the dashboard',
          note: "Balances shows USDC on Solana held in the platform's own wallet: self-custody, not held by Zoneless; no fiat balance",
          docs: 'treasury/store-funds',
        },
        {
          name: 'Stablecoin balance availability',
          status: 'supported',
          description:
            'Use a stablecoin balance in the countries where the provider offers one',
          note: 'No country list or request form; every instance has a USDC balance',
          docs: 'treasury/stablecoins',
        },
        {
          name: 'Storage tokens and chains',
          status: 'partial',
          description: 'Hold a choice of stablecoins on several chains',
          note: 'USDC on Solana only; no OUSD, and no Tempo, Base or Ethereum',
          docs: 'stablecoins/availability',
        },
        {
          name: 'Add funds from a crypto wallet',
          status: 'supported',
          description:
            'Copy a deposit address or scan its code, send from a wallet, and see the funds within minutes',
          note: "Balances > Add funds: copy the platform's Solana address, send USDC and the page confirms receipt; no QR code",
          docs: 'treasury/add-funds',
        },
        {
          name: 'Funding chains',
          status: 'partial',
          description: 'Fund or withdraw with USDC on any of nine chains',
          note: 'Deposits are detected on Solana only',
          docs: 'treasury/transfer',
        },
        {
          name: 'Automatic conversion to the storage token',
          status: 'missing',
          description:
            'Receive a different stablecoin and have it converted to the one the account holds',
          note: 'Only USDC deposits are detected and credited',
          docs: 'treasury/store-funds',
        },
        {
          name: 'Confirm a crypto deposit',
          status: 'supported',
          description:
            'Check the transactions list to see an incoming transfer complete',
          note: 'Add funds shows Funds received, and the Top-ups tab lists the deposit with its sender wallet and explorer link',
          docs: 'treasury/add-funds',
        },
        {
          name: 'Convert between stablecoin and fiat',
          status: 'not_applicable',
          description:
            'Swap between the stablecoin balance and a fiat balance in the same account',
          note: 'Needs a fiat balance; Zoneless holds USDC only and has no off-ramp',
          docs: 'treasury/convert-funds',
        },
        {
          name: 'Transfer to your own crypto wallet',
          status: 'partial',
          description:
            'Send the stored balance out to an external wallet you own, after reviewing the cost',
          note: "The balance already sits in the platform's own Solana wallet, so nothing needs withdrawing; no transfer screen",
          docs: 'treasury/transfer',
        },
        {
          name: 'Pay out a stablecoin balance to your bank',
          status: 'not_applicable',
          description:
            'Send the stablecoin balance to a bank account in local currency',
          note: 'Bank payout; needs an off-ramp',
          docs: 'treasury/transfer',
        },
        {
          name: 'Fee credits on balances',
          status: 'missing',
          description:
            'Earn credits against fees for keeping a balance above a threshold',
          note: 'No rewards scheme',
          docs: 'treasury/balance-rewards',
        },
        {
          name: 'Card backed by the stablecoin balance',
          status: 'not_applicable',
          description:
            "Issue a card that spends the business's own stablecoin balance",
          note: 'Card issuing',
          docs: 'treasury/cards',
        },
        {
          name: 'Payouts to crypto wallets',
          status: 'supported',
          description: "Pay a third party's external wallet from the balance",
          note: "Pays USDC on Solana to a connected account's wallet from the platform's own wallet; the platform signs each payout",
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Payout tokens and chains',
          status: 'partial',
          description: 'Send USDC or a second stablecoin on a choice of chains',
          note: 'USDC on Solana only',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: "Add a recipient's wallet",
          status: 'partial',
          description:
            'Create a recipient, then type in their name, address and wallet',
          note: 'The dashboard creates the account; the wallet is entered by the payee or set through the API, not typed by the platform',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Recipient collects their own wallet',
          status: 'supported',
          description:
            'Send the recipient to a hosted form to submit their own wallet',
          note: 'Hosted onboarding has a payout wallet step where the payee pastes a Solana address; the platform sends the link',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Send a crypto payout',
          status: 'supported',
          description:
            'Choose the recipient, amount and token, confirm, and submit the payout',
          note: 'Pay out account balance on a connected account: enter an amount and sign with the platform wallet; batches need the API',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Token and chain warning',
          status: 'partial',
          description:
            'Be warned before sending that the receiving wallet must accept that token on that chain',
          note: 'The payee is told when entering the wallet that it must take USDC on Solana; the payout dialog has no warning',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Conversion at payout',
          status: 'not_applicable',
          description:
            'Fund a stablecoin payout from a dollar balance, converted on the way out',
          note: 'Needs a fiat balance; balances are USDC only',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Track a crypto payout',
          status: 'supported',
          description: "Watch a payout's status until it lands",
          note: 'Payouts tabs show status; the payout panel has the Solana transaction hash, explorer link and any failure reason',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Crypto payout recipient requirements',
          status: 'partial',
          description:
            'Collect only a few details for a wallet recipient in any country',
          note: 'Onboarding asks the same in every country, but wants date of birth and phone as well as name, email and address',
          docs: 'global-payouts/recipient-requirements',
        },
        {
          name: 'Crypto payouts are final',
          status: 'supported',
          description:
            'Know that a payout to a wallet cannot be reversed once posted',
          note: 'Payouts settle on Solana and cannot be reversed; only a pending payout can be cancelled, through the API',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Test wallet addresses',
          status: 'partial',
          description:
            'Use fixed test addresses to simulate a payout that succeeds, fails or is returned',
          note: 'Test instances simulate payouts or use Solana Devnet; a simulated payout always succeeds, so no failure can be triggered',
          docs: 'global-payouts/testing',
        },
        {
          name: "Stablecoin balance to a third party's bank",
          status: 'not_applicable',
          description:
            "Pay a recipient's bank account in local currency straight from the stablecoin balance",
          note: 'Bank payout; needs an off-ramp',
          docs: 'global-payouts/send-money/stablecoins',
        },
        {
          name: 'Payouts to Onelink users',
          status: 'missing',
          description:
            "Send a payout that lands as stablecoins in the recipient's consumer wallet account, with no address needed",
          note: 'Every payee needs their own Solana wallet address',
          docs: 'global-payouts/send-money/link',
        },
        {
          name: 'Onelink onboarding for recipients',
          status: 'missing',
          description:
            'Let a recipient create or connect a consumer wallet account in a hosted view',
          note: 'No hosted wallet; payees bring their own Solana wallet',
          docs: 'global-payouts/send-money/link',
        },
        {
          name: 'Recipient holds or withdraws',
          status: 'missing',
          description:
            'Let the recipient keep the stablecoins, withdraw to a bank account or send them to a wallet',
          note: "USDC lands in the payee's own wallet; what they do next is outside Zoneless, and there is no bank withdrawal",
          docs: 'global-payouts/send-money/link',
        },
        {
          name: 'Stablecoin payouts for platforms',
          status: 'supported',
          description: 'Pay connected accounts in USDC',
          note: "Connected accounts are paid in USDC on Solana from the platform's own wallet; the platform balance is USDC too, not fiat",
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'Platform onboarding for stablecoin payouts',
          status: 'supported',
          description:
            'Request the feature, answer a due-diligence questionnaire and wait for it to go live',
          note: 'Nothing to request or review; USDC payouts work once the platform wallet is set',
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'Connected account links a wallet',
          status: 'supported',
          description:
            'Let a connected account link a crypto wallet in its own dashboard',
          note: "Onboarding and the account's Settings take one Solana address for USDC payouts; it is pasted, not connected",
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'USDC balance on a connected account',
          status: 'supported',
          description:
            'Show a connected account its balance in USDC, paid out to its wallet',
          note: "The account's Home and Balance pages show its USDC balance; transfers arrive in USDC and payouts go to its wallet",
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'Limits of platform stablecoin payouts',
          status: 'supported',
          description:
            'Know which kinds of account, in which countries, can be paid in stablecoins',
          note: 'No such limits: individuals and companies in any country can be paid',
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'Stablecoin-backed card issuing',
          status: 'not_applicable',
          description:
            'Issue prepaid or debit cards that spend a stablecoin balance',
          note: 'Card issuing',
          docs: 'issuing/stablecoin-cards',
        },
        {
          name: 'Card funding sources',
          status: 'not_applicable',
          description:
            'Fund a card from a custodial wallet, a user-controlled wallet or a stablecoin balance',
          note: 'Card issuing',
          docs: 'issuing/stablecoin-cards',
        },
        {
          name: 'Card tokens and chains',
          status: 'not_applicable',
          description:
            'Back cards with a choice of stablecoins on several chains',
          note: 'Card issuing',
          docs: 'stablecoins/availability',
        },
        {
          name: 'Card program dashboards and statements',
          status: 'not_applicable',
          description:
            'View cards, cardholders and transactions in a dashboard and get monthly statements',
          note: 'Card issuing',
          docs: 'issuing/stablecoin-cards/manage',
        },
        {
          name: 'Bridge orchestration',
          status: 'missing',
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
          name: 'Onramp application',
          status: 'missing',
          description:
            'Apply to offer the fiat-to-crypto onramp and check the status of the request',
          note: 'No fiat on-ramp; buyers must already hold USDC on Solana',
          docs: 'crypto/onramp',
        },
        {
          name: 'Hosted onramp page',
          status: 'missing',
          description:
            'Send a customer to a standalone page to buy crypto, by link or button, with no code',
          note: 'No on-ramp page; buyers must arrive with USDC in a Solana wallet',
          docs: 'crypto/onramp/stripe-hosted',
        },
        {
          name: 'Prefill the hosted onramp',
          status: 'missing',
          description:
            'Build the link with a suggested amount, a default token and chain, or a fixed destination wallet',
          docs: 'crypto/onramp/stripe-hosted',
        },
        {
          name: 'Hosted and embedded onramp assets',
          status: 'missing',
          description:
            'Let customers buy a range of coins and USDC on several chains, in the US and EU',
          docs: 'crypto/onramp/embedded-overview',
        },
        {
          name: 'Embedded onramp widget',
          status: 'missing',
          description:
            'Place the purchase flow inside a website or mobile web view',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp branding and dark mode',
          status: 'missing',
          description:
            'Apply the logo and colours from branding settings to the widget, and a dark theme',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Prefill and lock the destination wallet',
          status: 'missing',
          description:
            "Pass the customer's wallet address, lock it, and preset amounts, tokens and chains",
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Prefill customer identity',
          status: 'missing',
          description:
            'Pass a known email, name, date of birth and address so the customer types less',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Identity collected in the onramp',
          status: 'missing',
          description:
            'Have the customer give their identity details inside the flow, confirmed by a one-time passcode',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp session states',
          status: 'missing',
          description:
            'Follow a purchase from started, through payment and fulfilment, to complete or rejected',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp usage reports',
          status: 'missing',
          description:
            'View reports of how much the onramp integration is used',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp onboarding page',
          status: 'missing',
          description:
            'Update the domains that host the widget and check outstanding onboarding tasks',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp price quotes',
          status: 'missing',
          description:
            'Show estimated prices per token and chain, fees included, before the customer opens the widget',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp supportability and fraud switch-off',
          status: 'missing',
          description:
            'Hide the option where it is unsupported, and expect purchases to pause during a fraud attack',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Resume an onramp session',
          status: 'missing',
          description:
            'Reopen the widget on the same session so a customer carries on where they stopped',
          docs: 'crypto/onramp/embedded',
        },
        {
          name: 'Onramp merchant of record',
          status: 'missing',
          description:
            'Leave fraud, disputes, identity checks and sanctions screening on purchases to the provider',
          docs: 'crypto/onramp',
        },
        {
          name: 'Onramp saved details',
          status: 'missing',
          description:
            'Let returning customers reuse saved payment methods, identity data and wallets',
          docs: 'crypto/onramp',
        },
        {
          name: 'Embedded Components onramp',
          status: 'missing',
          description:
            'Build the whole purchase flow in your own app screens, with one-click checkout for returning customers',
          docs: 'crypto/onramp/embedded-components-overview',
        },
        {
          name: 'Embedded Components assets',
          status: 'missing',
          description:
            'Let customers buy USDC and other dollar stablecoins on a wider set of chains',
          docs: 'crypto/onramp/embedded-components-overview',
        },
        {
          name: 'Embedded Components payment methods',
          status: 'not_applicable',
          description:
            'Let customers pay for crypto by card, phone wallet or bank debit',
          note: 'Cards, phone wallets and bank debits',
          docs: 'crypto/onramp/embedded-components-overview',
        },
        {
          name: 'Wallet login and consent',
          status: 'missing',
          description:
            'Sign a customer in to the consumer wallet inside the app and get consent to use what it has saved',
          docs: 'crypto/onramp/embedded-components-integration-guide',
        },
        {
          name: 'Register destination wallets',
          status: 'missing',
          description:
            "Save wallet addresses per chain to the customer's account and reuse them later",
          docs: 'crypto/onramp/embedded-components-integration-guide',
        },
        {
          name: 'Identity tiers for purchases',
          status: 'missing',
          description:
            'Raise purchase limits in steps as the customer gives more identity information',
          docs: 'crypto/onramp/kyc-integration-guide',
        },
        {
          name: 'Hosted document and selfie step',
          status: 'missing',
          description:
            'Open a hosted flow for the customer to upload an ID and a selfie when a higher tier needs it',
          note: 'Not for buyers; document checks exist only for connected accounts, through Didit',
          docs: 'crypto/onramp/kyc-integration-guide',
        },
        {
          name: 'Wallet pay before login (mobile)',
          status: 'not_applicable',
          description:
            'Take Apple Pay or Google Pay first and use the returned details to prefill sign-up',
          note: 'Apple Pay and Google Pay',
          docs: 'crypto/onramp/kyc-integration-best-practices',
        },
        {
          name: 'EU identity flow',
          status: 'missing',
          description:
            'Collect nationality, country of birth, regulated identifiers and acceptance of terms from EU customers',
          docs: 'crypto/onramp/eu-kyc-integration-guide',
        },
        {
          name: 'Wallet ownership check',
          status: 'missing',
          description:
            'Have the customer sign a challenge to prove they own the destination wallet on large purchases',
          note: 'No ownership proof anywhere: payout wallets are pasted addresses, not signed for',
          docs: 'crypto/onramp/eu-kyc-integration-guide',
        },
        {
          name: 'Onramp fee subsidy',
          status: 'missing',
          description:
            "Pay a customer's network and transaction fees for chosen sessions and be billed afterwards",
          docs: 'crypto/onramp/fee-subsidization',
        },
        {
          name: 'Review subsidized fees',
          status: 'missing',
          description:
            'Find the fees billed for subsidised purchases in the activity list and in the fee reports',
          docs: 'crypto/onramp/fee-subsidization',
        },
        {
          name: 'Onramp errors shown to customers',
          status: 'missing',
          description:
            'Show a generic message when a purchase is blocked for compliance, giving no reason',
          docs: 'crypto/onramp/embedded-components-error-handling-guide',
        },
        {
          name: 'Onramp sandbox values',
          status: 'missing',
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
          name: 'Payouts list',
          status: 'supported',
          description: 'See every payout and when it arrives',
          note: 'Payouts tabs on Balances and Transactions; payouts land on Solana in seconds, so there is no expected date',
          docs: 'payouts',
        },
        {
          name: 'Payout details page',
          status: 'partial',
          description: 'Open one payout and see the transactions it settled',
          note: 'The payout panel shows amount, status, wallet and transaction hash; a payout is a chosen amount, not a batch of payments',
          docs: 'payouts/reconciliation',
        },
        {
          name: 'Payout reconciliation completed event',
          status: 'missing',
          description:
            'Learn when the breakdown of an automatic payout is ready to read',
          docs: 'payouts/reconciliation',
        },
        {
          name: 'Add or edit the payout account',
          status: 'supported',
          description:
            'Add the account payouts are sent to, or edit its details, in payout settings',
          note: 'The destination is a Solana wallet: connected accounts set it in onboarding or Settings, the platform in Settings',
          docs: 'payouts',
        },
        {
          name: 'Payout schedule',
          status: 'missing',
          description: 'Choose daily, weekly, monthly or manual payouts',
          note: 'Each payout is made by hand and signed with the platform wallet',
          docs: 'payouts',
        },
        {
          name: 'Manual payout',
          status: 'partial',
          description: 'Send a chosen amount from the balance on demand',
          note: "The platform pays out a chosen amount of a connected account's balance and signs it; an account cannot start its own",
          docs: 'payouts',
        },
        {
          name: 'First payout delay',
          status: 'missing',
          description:
            'Expect the first payout one to two weeks after the first live payment',
          note: 'No hold; a payout can be sent as soon as there is a balance',
          docs: 'payouts',
        },
        {
          name: 'Settlement timing',
          status: 'supported',
          description:
            "Know how long a payment's funds take to become available",
          note: 'Funds are available as soon as the payment confirms on Solana; there is no settlement delay',
          docs: 'payouts',
        },
        {
          name: 'Payout delay days for connected accounts',
          status: 'missing',
          description:
            "Hold connected accounts' funds for a set number of days before paying out",
          note: 'The account object carries delay_days but nothing acts on it; there are no automatic payouts',
          docs: 'payouts',
        },
        {
          name: 'Country payout restrictions',
          status: 'not_applicable',
          description:
            'Accept the fixed payout schedules that local rules impose in some countries',
          note: 'Bank payout rules by country',
          docs: 'payouts',
        },
        {
          name: 'Minimum payout amount',
          status: 'missing',
          description:
            'Leave a balance below the smallest payable amount in the account until it grows',
          note: 'No minimum; any amount from 0.01 USDC can be paid out',
          docs: 'payouts',
        },
        {
          name: 'Minimum balance for automatic payouts',
          status: 'missing',
          description:
            'Keep a fixed amount back after each automatic payout to cover refunds and fees',
          note: 'There are no automatic payouts',
          docs: 'payouts/minimum-balances-for-automatic-payouts',
        },
        {
          name: 'Negative payouts',
          status: 'not_applicable',
          description:
            'Have a negative balance collected by debiting the bank account',
          note: 'Debits a bank account',
          docs: 'payouts',
        },
        {
          name: 'Failed and returned payouts',
          status: 'partial',
          description:
            'See why a payout failed or came back, fix the destination and send it again',
          note: 'The payout panel shows the failure code and message and the amount returns to the balance; resending is by hand',
          docs: 'payouts',
        },
        {
          name: 'Instant Payouts',
          status: 'supported',
          description:
            'Pay out the balance at once, on any day, without waiting for the standard schedule',
          note: 'Every payout settles on Solana in seconds, on any day; there is no slower standard method',
          docs: 'payouts/instant-payouts',
        },
        {
          name: 'Instant Payout eligibility and limits',
          status: 'not_applicable',
          description:
            'See whether the account qualifies for instant payouts and its daily limits',
          note: 'Limits of card and bank instant rails',
          docs: 'payouts/instant-payouts',
        },
        {
          name: 'Manage payout methods',
          status: 'partial',
          description:
            'Add or remove the cards and accounts that can receive payouts',
          note: 'The dashboard keeps one Solana wallet per account, replaced in Settings; more wallets only through the API',
          docs: 'payouts/instant-payouts',
        },
        {
          name: 'Payouts in the mobile app',
          status: 'missing',
          description: 'Start and watch manual payouts from a phone app',
          note: 'There is no mobile app',
          docs: 'payouts/instant-payouts',
        },
        {
          name: 'Advance funding for Instant Payouts',
          status: 'not_applicable',
          description:
            'Pay out pending funds early as an advance that is reversed if the payout fails',
          note: 'Advances on pending card funds',
          docs: 'payouts/instant-payouts-with-advance-funding',
        },
        {
          name: 'Next-day settlement',
          status: 'not_applicable',
          description:
            'Get funds from eligible payments the next business day, for a fee',
          note: 'Card settlement timing',
          docs: 'payouts/next-day-settlement',
        },
        {
          name: 'Two-day ACH settlement',
          status: 'not_applicable',
          description:
            'Shorten bank-debit settlement from four business days to two',
          note: 'Bank debits',
          docs: 'payouts',
        },
        {
          name: 'Multi-currency settlement',
          status: 'missing',
          description:
            'Hold a balance in several settlement currencies, each with its own payout account',
          note: 'USDC is the only currency',
          docs: 'payouts/multi-currency-settlement',
        },
        {
          name: 'Default settlement currency',
          status: 'missing',
          description: 'Choose which currency other payments convert into',
          note: 'USDC is the only currency',
          docs: 'payouts',
        },
        {
          name: 'Customized start of day',
          status: 'missing',
          description:
            'Set the hour at which a payout day begins, so payouts group a local day of sales',
          note: 'There are no automatic payouts to group by day',
          docs: 'payouts/customized-start-of-day',
        },
        {
          name: 'Account-level payout descriptor',
          status: 'not_applicable',
          description:
            'Set one text that appears on the bank statement for every payout',
          note: 'Bank statement text; a wallet transfer has no statement',
          docs: 'payouts/statement-descriptors',
        },
        {
          name: 'Payout-level descriptor',
          status: 'not_applicable',
          description:
            'Set a different statement text on a single payout when creating it',
          note: 'Bank statement text; the API stores a descriptor but it is not written on-chain',
          docs: 'payouts/statement-descriptors',
        },
        {
          name: 'Payout trace ID',
          status: 'supported',
          description:
            'Copy a reference for a payout to trace it with the receiving side',
          note: 'The payout panel shows the Solana transaction hash, with a View on blockchain button',
          docs: 'payouts/trace-id',
        },
        {
          name: 'Settle into a financial account',
          status: 'missing',
          description:
            'Have payment proceeds land in a stored-value account, not a bank',
          note: "Proceeds stay as USDC in the platform's own wallet; there is no separate stored-value account",
          docs: 'payouts',
        },
        {
          name: 'Financing payouts',
          status: 'not_applicable',
          description:
            'Receive approved business financing into a bank or stored-value account',
          note: 'Business loans paid to a bank',
          docs: 'payouts',
        },
        {
          name: 'Test payouts',
          status: 'partial',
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
          name: 'Reports hub and report chooser',
          status: 'missing',
          description:
            'Open one page that lists the financial reports and pick the right one for a task',
          docs: 'reports/select-a-report',
        },
        {
          name: 'Balance summary report',
          status: 'missing',
          description:
            'See the balance at the start and end of a period, with the activity and payouts between',
          note: 'Balances shows the current USDC balance only, not a statement for a period',
          docs: 'reports/balance',
        },
        {
          name: 'Balance change from activity section',
          status: 'missing',
          description:
            'See totals for a period grouped by category, in summary or one row per transaction',
          docs: 'reports/balance',
        },
        {
          name: 'Payouts section of the Balance report',
          status: 'partial',
          description:
            'See how many payouts left the balance in a period and their total, and download the list',
          note: 'Transactions > Payouts exports every payout as CSV; no period, count or total',
          docs: 'reports/balance',
        },
        {
          name: 'Balance report PDF export',
          status: 'missing',
          description: 'Export the balance report as a summary or itemised PDF',
          docs: 'reports/balance',
        },
        {
          name: 'Per-section CSV export, summary or itemized',
          status: 'partial',
          description:
            'Export one section of a report as CSV, as totals or as every transaction behind them',
          note: 'Transactions exports each tab as an itemised CSV; there are no reports and no summary totals',
          docs: 'reports/balance',
        },
        {
          name: 'Choose exported columns',
          status: 'missing',
          description:
            'Pick which columns a download contains, including extra ones such as product and country',
          note: 'The CSV has fixed columns',
          docs: 'reports/balance',
        },
        {
          name: 'Payout reconciliation report',
          status: 'missing',
          description:
            'Match each automatic payout to the payments, refunds and fees it settled',
          note: 'There are no automatic payouts to reconcile',
          docs: 'reports/payout-reconciliation',
        },
        {
          name: 'Failed payouts section',
          status: 'missing',
          description:
            'See a breakdown of the automatic payouts that failed in a period',
          docs: 'reports/payout-reconciliation',
        },
        {
          name: 'Ending balance reconciliation section',
          status: 'missing',
          description:
            'See the transactions not yet paid out at the end of a period, grouped by category',
          docs: 'reports/payout-reconciliation',
        },
        {
          name: 'Per-category itemized download',
          status: 'missing',
          description:
            "Download only one category's transactions from a report section",
          docs: 'reports/payout-reconciliation',
        },
        {
          name: 'Reconciliation for a single payout',
          status: 'missing',
          description:
            'Get the reconciliation of one named payout, not of a date range',
          docs: 'reports/report-types/payout-reconciliation',
        },
        {
          name: 'Find the transactions in a payout',
          status: 'missing',
          description:
            'Follow a set procedure in the reports to list what one payout contained',
          docs: 'reports/payout-reconciliation',
        },
        {
          name: 'Activity breakdown drill-down',
          status: 'missing',
          description:
            'Click any total in a report to see the transactions behind it on screen',
          docs: 'reports/activity-breakdown',
        },
        {
          name: 'Activity breakdown filters',
          status: 'missing',
          description:
            'Narrow the drilled-down transactions by customer, payment method, country or product',
          docs: 'reports/activity-breakdown',
        },
        {
          name: 'Activity breakdown export',
          status: 'missing',
          description:
            'Download the filtered transactions as CSV, including rows beyond the visible page',
          docs: 'reports/activity-breakdown',
        },
        {
          name: 'Activity breakdown column editor',
          status: 'missing',
          description:
            'Choose which columns the on-screen transaction table shows',
          docs: 'reports/activity-breakdown',
        },
        {
          name: 'Report navigation breadcrumbs and feedback',
          status: 'missing',
          description:
            'Move between a report and its drill-down while keeping the date range, and send feedback',
          docs: 'reports/activity-breakdown',
        },
        {
          name: 'Fees report (All fees)',
          status: 'missing',
          description:
            'See every fee taken from the balance, totalled by product or itemised per transaction',
          note: 'No fees report; the transactions CSV has a fee column',
          docs: 'reports/all-fees',
        },
        {
          name: 'Fees report date basis',
          status: 'missing',
          description:
            'Switch the fees report between the date a fee hit the balance and the date it was incurred',
          docs: 'reports/all-fees',
        },
        {
          name: 'Find the fees for one transaction',
          status: 'partial',
          description:
            'Filter the itemised fees by a payment, payout or transfer ID to see each fee on it',
          note: 'Payment detail shows amount, application fee and net; there is no itemised fees download',
          docs: 'reports/all-fees',
        },
        {
          name: 'Reconcile fee totals against the Balance report',
          status: 'missing',
          description:
            'Use the same dates in the fees and balance reports so their fee totals can be compared',
          docs: 'reports/all-fees',
        },
        {
          name: 'Reconcile a tax invoice for fees',
          status: 'missing',
          description:
            'Pick one tax invoice issued for fees and see the fees that make it up',
          docs: 'reports/report-types/fees',
        },
        {
          name: 'Plans and fees page',
          status: 'missing',
          description: "Look up the rates of the account's pricing plan",
          docs: 'reports/all-fees',
        },
        {
          name: 'Fee invoice history',
          status: 'missing',
          description:
            'Download the tax invoices issued for fees from a history page',
          docs: 'reports/all-fees',
        },
        {
          name: 'Limit a fees export by product',
          status: 'missing',
          description:
            'Cut a fees download that is too large down to chosen products',
          docs: 'reports/all-fees',
        },
        {
          name: 'Report date range',
          status: 'missing',
          description:
            'Run a report for last month, an earlier month, month to date or custom dates',
          note: 'The CSV export always covers all history',
          docs: 'reports/options',
        },
        {
          name: 'Report time zone',
          status: 'missing',
          description:
            "View and filter a report in the account's time zone or in UTC",
          note: 'CSV times are always UTC',
          docs: 'reports/options',
        },
        {
          name: 'Report currency selector',
          status: 'missing',
          description: 'View a report for one settlement currency at a time',
          note: 'USDC is the only currency',
          docs: 'reports/options',
        },
        {
          name: 'Connected accounts filter',
          status: 'missing',
          description:
            'Run a report for the platform only, all connected accounts, a chosen set or one account',
          docs: 'reports/options',
        },
        {
          name: "Reports link on a connected account's page",
          status: 'missing',
          description:
            'Open the financial reports of one connected account from its page',
          docs: 'reports/options',
        },
        {
          name: 'Scheduled reports',
          status: 'missing',
          description:
            'Have a report prepared daily, weekly or monthly and get an email when it is ready',
          docs: 'reports/options',
        },
        {
          name: 'Report data availability',
          status: 'missing',
          description: "Know when a day's data is ready to report on",
          docs: 'reports/options',
        },
        {
          name: 'Metadata as report columns',
          status: 'missing',
          description:
            'Add the metadata keys set on payments, transfers and customers as columns in a download',
          docs: 'reports/metadata',
        },
        {
          name: 'Reports across several accounts',
          status: 'missing',
          description:
            'View one combined report for all the accounts of an organisation',
          docs: 'reports/multiple-accounts',
        },
        {
          name: 'Multi-account download formats',
          status: 'missing',
          description:
            'Download several accounts as one summed report, one joined report or a file per account',
          docs: 'reports/multiple-accounts',
        },
        {
          name: 'Report file size limits',
          status: 'partial',
          description:
            'Know the size cap on a download and bring it under the cap with filters',
          note: 'The CSV export stops at 5,000 rows and says to narrow the filters; the status filter is the only one',
          docs: 'reports/multiple-accounts',
        },
        {
          name: 'Reserve releases report',
          status: 'missing',
          description:
            'See how much reserved money is due for release on each coming date, and export it',
          docs: 'reports/reserves',
        },
        {
          name: 'Financial account report',
          status: 'missing',
          description:
            'Reconcile a stored-value account from its starting balance, activity and ending balance',
          docs: 'reports/report-types/financial-accounts',
        },
        {
          name: 'Tax report',
          status: 'missing',
          description:
            'Export the tax collected on transactions, itemised or summarised',
          docs: 'reports/report-types/tax',
        },
        {
          name: 'Connect report variants',
          status: 'missing',
          description:
            'Run the balance, payout and fee reports for connected accounts, and list those with negative balances',
          docs: 'reports/report-types/connect',
        },
        {
          name: 'Commerce report',
          status: 'missing',
          description:
            'Export a snapshot of the product catalogue feed sent to AI agents',
          docs: 'reports/report-types/commerce',
        },
        {
          name: 'Reporting categories',
          status: 'partial',
          description:
            'Read every balance movement under a finance-friendly category, finer than its raw type',
          note: 'Each balance transaction has a reporting category, included in the CSV; nothing groups or totals by it',
          docs: 'reports/reporting-categories',
        },
        {
          name: 'Run reports from code (v1)',
          status: 'missing',
          description:
            'Start a report run for a type and period, wait for a webhook, and download the CSV',
          docs: 'reports/v1-api',
        },
        {
          name: 'Run reports from code (v2)',
          status: 'missing',
          description:
            'Run a named report or a SQL template and read the rows in the response',
          docs: 'data/api/reports',
        },
        {
          name: 'Marketing analytics',
          status: 'missing',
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
          name: 'Payments analytics page',
          status: 'partial',
          description:
            'Track how payments perform, with filters and a comparison of two periods',
          note: 'Home charts gross volume, net volume and new customers, with a date range and previous-period comparison; no more',
          docs: 'payments/analytics',
        },
        {
          name: 'Acceptance analytics',
          status: 'missing',
          description:
            'See the payment success rate, where payments fail and why',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Success rate versus authorization rate toggle',
          status: 'not_applicable',
          description:
            'Switch every chart between the whole-funnel success rate and the rate at the card network',
          note: 'Card network authorisation',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Raw versus deduplicated rate',
          status: 'missing',
          description:
            'Count every attempt, or collapse retries of the same payment into one',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Processor filter',
          status: 'not_applicable',
          description:
            'Show acceptance for one processor when payments run through several',
          note: 'Several card processors',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Include connected accounts toggle',
          status: 'missing',
          description:
            "Include or leave out connected accounts' own charges in the analytics",
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Organization account picker and display currency',
          status: 'missing',
          description:
            'View acceptance for one account of an organisation and change the display currency',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Key metrics report',
          status: 'partial',
          description:
            'See the headline success rate, payment count and volume over time',
          note: 'Home charts gross volume over time; no success rate or payment count',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Payments breakdown report',
          status: 'missing',
          description: 'Pivot payments by their attributes',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Failed payments report',
          status: 'missing',
          description:
            'See failed payments split by where they failed, with the reasons',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Blocked payments report',
          status: 'missing',
          description:
            'See the payments stopped by fraud rules before they were sent',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Transaction detail page and download',
          status: 'partial',
          description:
            'Open the payments behind any chart and download them with the current filters',
          note: "More details on a Home chart opens Transactions, which exports to CSV; the chart's date range is not carried over",
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Explore in Sigma',
          status: 'missing',
          description:
            'Open the SQL behind a chart as a template for custom analysis',
          docs: 'payments/analytics/acceptance',
        },
        {
          name: 'Authentication analytics',
          status: 'not_applicable',
          description:
            'See how 3D Secure affects payment success, and download the data',
          note: '3D Secure on cards',
          docs: 'payments/analytics/authentication',
        },
        {
          name: 'Disputes analytics',
          status: 'not_applicable',
          description:
            'Monitor dispute and fraud rates, reasons, evidence and win rates',
          note: 'Disputes',
          docs: 'payments/analytics/disputes',
        },
        {
          name: 'Payment methods analytics',
          status: 'missing',
          description:
            'See count, volume, average order value and share for each payment method',
          note: 'USDC on Solana is the only method',
          docs: 'payments/analytics/payment-methods',
        },
        {
          name: 'Optimization page',
          status: 'not_applicable',
          description:
            'See the estimated uplift and savings from card authorisation features',
          note: 'Card authorisation features',
          docs: 'payments/analytics/optimization',
        },
        {
          name: 'Authorization Boost A/B test',
          status: 'not_applicable',
          description:
            'Run and read a 30-day split test of card optimisation features',
          note: 'Card authorisation features',
          docs: 'payments/analytics/optimization/a-b-testing',
        },
        {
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
          name: 'Identity application',
          status: 'partial',
          description:
            'Apply to use identity verification before creating sessions',
          note: 'No application: the platform connects its own Didit account in Settings; there is no built-in verification',
          docs: 'identity',
        },
        {
          name: 'Hosted verification page',
          status: 'partial',
          description:
            'Send a person to a hosted page to photograph an ID, then return them to a chosen URL',
          note: "Connected accounts only: a link or the Start button opens Didit's hosted flow, then returns; not for customers",
          docs: 'identity/verify-identity-documents',
        },
        {
          name: 'Verification modal',
          status: 'missing',
          description: 'Show the capture flow in a pop-up on your own site',
          docs: 'identity/verify-identity-documents',
        },
        {
          name: 'Native verification screens',
          status: 'missing',
          description:
            'Run the capture flow inside an iOS, Android or React Native app',
          docs: 'identity/verify-identity-documents',
        },
        {
          name: 'Document check',
          status: 'partial',
          description:
            'Verify a government ID, with live warnings while it is photographed',
          note: 'Didit checks the ID in its hosted flow for connected accounts; Zoneless records the outcome, not the document',
          docs: 'identity/verification-checks',
        },
        {
          name: 'Selfie check',
          status: 'missing',
          description:
            "Match a live photo of the person's face to the photo on the ID",
          note: "The API accepts a selfie option but does not pass it on; checks are whatever the platform's Didit workflow runs",
          docs: 'identity/verification-checks',
        },
        {
          name: 'ID number check',
          status: 'missing',
          description:
            'Verify a name, date of birth and national ID number against databases',
          note: "The id_number type is accepted, but every session runs the platform's Didit workflow",
          docs: 'identity/verification-checks',
        },
        {
          name: 'Phone, email and address checks',
          status: 'missing',
          description:
            'Confirm that a phone number, email or address belongs to the person',
          note: 'Onboarding flags disposable emails, VOIP phones and country mismatches, but does not confirm ownership',
          docs: 'identity/verification-checks',
        },
        {
          name: 'Consent and refusal',
          status: 'missing',
          description:
            'Ask for consent before biometric capture, and record when the person declines or has no camera',
          note: "Capture happens on Didit's page; Zoneless records no consent or refusal",
          docs: 'identity/verify-identity-documents',
        },
        {
          name: 'Create a verification in the Dashboard',
          status: 'partial',
          description:
            'Create a one-off verification by hand and copy a single-use link to send',
          note: 'Request information on a connected account makes a document-check link to copy; connected accounts only',
          docs: 'identity/verify-identity-documents',
        },
        {
          name: 'Verification flows',
          status: 'partial',
          description: 'Save a named, reusable set of checks and edit it later',
          note: 'Settings hold one Didit KYC and one KYB workflow ID; the checks in them are edited in Didit',
          docs: 'identity/verification-flows',
        },
        {
          name: 'Flow details page',
          status: 'missing',
          description:
            "See a flow's settings and every verification made from it, and switch its link on or off",
          docs: 'identity/verification-flows',
        },
        {
          name: 'Static verification link',
          status: 'missing',
          description:
            'Share one link that never expires and starts a new verification for each person who opens it',
          docs: 'identity/verification-flows',
        },
        {
          name: 'Branding of the verification flow',
          status: 'missing',
          description:
            'Show the company name, logo and colour on the hosted flow',
          note: "The hosted flow is Didit's page, styled in Didit",
          docs: 'identity/before-going-live',
        },
        {
          name: 'Verifications list',
          status: 'missing',
          description:
            'Scan all verifications with their status, document country, name and check results',
          note: 'The API lists sessions; the dashboard shows identity status only on each connected account',
          docs: 'identity/review-tools',
        },
        {
          name: 'Verification detail page',
          status: 'partial',
          description:
            'Inspect the captured images, extracted data and failure reasons of one verification',
          note: "A connected account's page shows identity status, what is due, notes and Didit session IDs; no images or data",
          docs: 'identity/review-tools',
        },
        {
          name: 'Insights panel',
          status: 'missing',
          description:
            'Read the risk signals behind a decision, such as document authenticity and selfie match',
          docs: 'identity/insights',
        },
        {
          name: 'Override a verification status',
          status: 'partial',
          description:
            'Mark a person verified or unverified by hand after review',
          note: 'The platform can dismiss review flags, or reject and unreject an account; it cannot mark a document check passed',
          docs: 'identity/review-tools',
        },
        {
          name: 'Blocklist',
          status: 'missing',
          description:
            'Block a document or a face so later verifications that match it fail',
          docs: 'identity/review-tools',
        },
        {
          name: 'Duplicate face detection',
          status: 'missing',
          description: 'See which other verifications used the same face',
          note: 'Flags accounts that share an email, phone, wallet or signup IP; no face matching',
          docs: 'identity/review-tools',
        },
        {
          name: 'Identity analytics',
          status: 'missing',
          description:
            'See verifications created, started, submitted and passed over time, with completion rates',
          docs: 'identity/review-tools',
        },
        {
          name: 'Find a verification by email or reference',
          status: 'partial',
          description:
            'Search the dashboard for verifications by email or by a reference ID',
          note: 'Search finds a connected account by name, email or ID, and its page shows identity status; no session search',
          docs: 'identity/verification-flows',
        },
        {
          name: 'Redact a verification',
          status: 'partial',
          description:
            "Delete a verification's personal data and images on a deletion request",
          note: "API only: redact clears the session's link and details; no dashboard action, and Didit's copy is not touched",
          docs: 'identity/verification-sessions',
        },
        {
          name: 'Cancel a verification',
          status: 'supported',
          description:
            'Invalidate a verification before it is processed so it cannot be submitted',
          note: 'API: cancel a verification session',
          docs: 'identity/verification-sessions',
        },
        {
          name: 'Retry after failure',
          status: 'partial',
          description:
            'Give the person a fresh link for the same verification, keeping the record of failed attempts',
          note: 'Request information gives a new link, but it opens a new session, not the failed one',
          docs: 'identity/verification-sessions',
        },
        {
          name: 'Restricted access to sensitive results',
          status: 'missing',
          description:
            'Limit who can read ID numbers, dates of birth and images with a restricted key',
          docs: 'identity/access-verification-results',
        },
        {
          name: 'Team access to results',
          status: 'missing',
          description:
            'Let chosen team members view sensitive results in the dashboard',
          docs: 'identity/access-verification-results',
        },
        {
          name: 'Verification events in the Dashboard',
          status: 'missing',
          description: 'Browse the events a verification produced',
          note: 'Identity events go to webhooks; the dashboard has no events browser',
          docs: 'identity/handle-verification-outcomes',
        },
        {
          name: 'Customer-facing explanation text',
          status: 'missing',
          description:
            'Copy ready wording that explains identity checks to your own users',
          docs: 'identity/explaining-identity',
        },
        {
          name: 'Go-live checklist',
          status: 'missing',
          description:
            'Work through a list of things to settle before launching identity checks',
          docs: 'identity/before-going-live',
        },
        {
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
          name: 'Global Payouts overview',
          status: 'partial',
          description:
            'Send money from the balance to people and businesses who are not connected accounts',
          note: 'Pays USDC to Solana wallets only, and each payee must first be made a connected account',
          docs: 'global-payouts',
        },
        {
          name: 'Recipients list and add recipient',
          status: 'supported',
          description: 'Create a recipient and reuse it for later payouts',
          note: 'Connect > Accounts lists payees; Create makes one with a country and business type, reused for later payouts',
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Pay via email',
          status: 'missing',
          description:
            'Have the recipient emailed a link to a hosted form where they enter their own details',
          note: 'No email is sent; the platform copies the link and sends it itself',
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Share the collection link yourself',
          status: 'supported',
          description:
            'Copy the link to the hosted form and send it to the recipient yourself',
          note: 'Creating an account gives a one-time onboarding link, with its expiry, to copy and send',
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Enter recipient details yourself',
          status: 'partial',
          description:
            "Type the recipient's information and payout destination in the dashboard",
          note: "API only: the dashboard shows a payee's details and wallet but cannot edit them",
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Hosted recipient form',
          status: 'supported',
          description:
            'Let a recipient submit identity and payout details on a co-branded hosted page',
          note: "Hosted onboarding: details, payout wallet, review, then back to the platform's return URL; one form for all countries",
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Brand the recipient form',
          status: 'partial',
          description:
            'Put the business name, colour and icon on the hosted form',
          note: "The form shows the platform's name and logo; no colour or icon",
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Recipient readiness banners',
          status: 'supported',
          description:
            "See on a recipient's page whether information is still needed or no payout method is set",
          note: "A connected account's page shows its status, whether payouts are enabled, identity items due and its wallet",
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Recipient payout methods',
          status: 'partial',
          description:
            "Add, enable and set a default payout method on a recipient's page",
          note: "The account's page lists its wallets read-only; the payee sets one Solana wallet in onboarding or Settings",
          docs: 'global-payouts/recipient-creation',
        },
        {
          name: 'Send money flow',
          status: 'partial',
          description:
            'Pick a recipient, enter the amount, choose the method, review rate and fees, and send',
          note: 'Add funds to the account, then Pay out and sign; one method, USDC on Solana, so no rate or fee review',
          docs: 'global-payouts/send-money',
        },
        {
          name: 'Internal note on a payout',
          status: 'partial',
          description: 'Attach a short private note to a payout',
          note: "The API takes a description, shown in the payout panel; the dashboard's payout dialog has no note field",
          docs: 'global-payouts/send-money',
        },
        {
          name: 'Confirmation email to the recipient',
          status: 'missing',
          description: 'Have the recipient emailed when a payout is sent',
          docs: 'global-payouts/send-money',
        },
        {
          name: 'Scheduled payout',
          status: 'missing',
          description:
            'Choose a future send date for a payout and list the scheduled ones',
          docs: 'global-payouts/send-money',
        },
        {
          name: 'Confirmation of Payee (UK)',
          status: 'not_applicable',
          description:
            "Check that the recipient's name matches the bank's record before paying",
          note: 'Bank account name check',
          docs: 'global-payouts/send-money',
        },
        {
          name: 'Verification of Payee (EU)',
          status: 'not_applicable',
          description:
            'See how closely a recipient name matches the IBAN holder before a SEPA payout',
          note: 'Bank account name check',
          docs: 'global-payouts/send-money',
        },
        {
          name: 'Payout status filters',
          status: 'missing',
          description: 'Filter the payouts list by status',
          note: 'The Payouts tab has no status filter',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Itemized payout receipt',
          status: 'missing',
          description: 'Open a receipt that lists the details of one payout',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Payout timeline',
          status: 'partial',
          description:
            'Read the history of status changes on a payout, with any failure reason',
          note: 'The payout panel shows status, completion date and failure reason; no history of status changes',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Payout risk review',
          status: 'partial',
          description:
            'Have a payout held for review, or rejected, before it is sent',
          note: 'Payouts are refused while an account has an identity check due or is paused; single payouts are not reviewed',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Export payouts',
          status: 'partial',
          description:
            'Download payout history as CSV with a chosen time zone, date range and columns',
          note: 'Transactions > Payouts downloads every payout as CSV; fixed columns, UTC, no date range',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Balance summary for the sending account',
          status: 'partial',
          description:
            'Download a balance summary or activity report for the account payouts are sent from',
          note: 'All activity exports every balance transaction as CSV; there is no balance summary',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Cancel a payout',
          status: 'partial',
          description: 'Cancel a payout that has not yet been sent',
          note: 'API only: a pending payout can be cancelled and its amount returns to the balance; no dashboard button',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Reverse a posted payout',
          status: 'not_applicable',
          description:
            'Ask support to pull back a bank payout that has already posted',
          note: 'Bank recall; wallet payouts are final',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Default payout methods setting',
          status: 'missing',
          description:
            'Choose the payout methods that apply by default to new payouts and recipients',
          note: 'One method: USDC to a Solana wallet',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Recipient communication setting',
          status: 'missing',
          description:
            'Choose whether the provider emails recipients for you or you handle all contact',
          note: 'No email is sent to anyone',
          docs: 'global-payouts/manage-payouts',
        },
        {
          name: 'Payout methods and rails',
          status: 'partial',
          description:
            'Pay to bank accounts, debit cards or crypto wallets, each with a stated arrival time',
          note: 'Crypto wallet only: USDC on Solana, landing in seconds; no bank or card rails',
          docs: 'global-payouts/payout-methods',
        },
        {
          name: 'Payout amount limits',
          status: 'missing',
          description:
            'Know the smallest and largest payout for each method and currency',
          note: 'No stated limits; the API takes any amount from 0.01 USDC',
          docs: 'global-payouts/payout-methods',
        },
        {
          name: 'Supported recipient countries',
          status: 'supported',
          description: 'Look up which countries and currencies can be paid',
          note: 'No list needed: a connected account can be in any country and is paid to its wallet',
          docs: 'global-payouts/recipient-countries',
        },
        {
          name: "Reuse a customer's payment method for payouts",
          status: 'missing',
          description:
            'Pay a customer back to the payment method they paid with',
          note: "Payouts go only to a connected account's wallet, not to the wallet a customer paid from",
          docs: 'global-payouts/credential-reuse',
        },
        {
          name: 'Payouts to Apple Pay',
          status: 'not_applicable',
          description:
            "Send an instant payout to a debit card held in the recipient's phone wallet",
          note: 'Debit card in a phone wallet',
          docs: 'global-payouts/send-money/apple-pay',
        },
        {
          name: 'Paper checks',
          status: 'not_applicable',
          description: 'Mail a cheque to a recipient and track it',
          note: 'Bank cheques',
          docs: 'global-payouts/send-money/paper-checks',
        },
        {
          name: 'Tax forms for payout recipients',
          status: 'missing',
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
          name: 'Sigma query editor',
          status: 'missing',
          description:
            'Write and run read-only SQL against account data inside the dashboard',
          note: "No query tool; a self-hosted instance keeps its data in the platform's own MongoDB database",
          docs: 'data/how-sigma-works',
        },
        {
          name: 'Sigma schema browser and templates',
          status: 'missing',
          description:
            'Browse tables and columns beside the editor and load ready-made queries',
          docs: 'data/write-queries',
        },
        {
          name: 'Sigma saved and shared queries',
          status: 'missing',
          description:
            "Save a query, see teammates' queries and share a read-only link",
          docs: 'data/write-queries',
        },
        {
          name: 'Sigma query assistant',
          status: 'missing',
          description:
            'Ask in plain language for new SQL or a change to the SQL in the editor',
          docs: 'data/write-queries',
        },
        {
          name: 'Sigma results table, charts and CSV',
          status: 'missing',
          description:
            'View query results, chart them and download all rows as CSV',
          docs: 'data/write-queries',
        },
        {
          name: 'Sigma scheduled queries',
          status: 'missing',
          description:
            'Run a saved query on a schedule and email the result link to subscribers',
          docs: 'data/schedule-queries',
        },
        {
          name: 'Sigma custom metrics and metric groups',
          status: 'missing',
          description:
            'Turn saved reports into tiles grouped on a metrics page, each with its chart',
          docs: 'data/how-sigma-works',
        },
        {
          name: 'Sigma across an organization',
          status: 'missing',
          description:
            'Run one query over several accounts, with results per account',
          docs: 'data/sigma-organizations',
        },
        {
          name: 'Sigma subscription and sandbox use',
          status: 'missing',
          description:
            'Use the query tool free against test data, and cancel the subscription from settings',
          docs: 'data/how-sigma-works',
        },
        {
          name: 'Data freshness indicator',
          status: 'missing',
          description:
            'See when data was last loaded and use that time in queries',
          docs: 'data/data-freshness',
        },
        {
          name: 'Connect analytical datasets',
          status: 'missing',
          description:
            'Query ready-made tables of volume, fees, payouts and onboarding across all connected accounts',
          docs: 'data/connect-analytical-data',
        },
        {
          name: 'Privy wallet datasets',
          status: 'missing',
          description:
            "Query app users, wallets and wallet balances from the wallet provider's data",
          docs: 'data/privy-analytical-data',
        },
        {
          name: 'Data Pipeline to a warehouse',
          status: 'missing',
          description:
            'Share account data into a data warehouse without code, refreshed every few hours',
          docs: 'data/access-data-in-warehouse/data-warehouses',
        },
        {
          name: 'Data Pipeline to cloud storage',
          status: 'missing',
          description:
            'Have account data delivered as files to a cloud storage bucket',
          docs: 'data/access-data-in-warehouse/cloud-storage',
        },
        {
          name: 'Real-time sync to Postgres',
          status: 'missing',
          description: 'Keep a live copy of API objects in a Postgres database',
          note: 'No sync; a self-hosted instance already holds all its data in its own MongoDB database',
          docs: 'data/data-pipeline/real-time-sync-to-postgres',
        },
        {
          name: 'Pipeline controls',
          status: 'missing',
          description:
            'Pause one table, pick which scheduled loads to receive, or pause the whole pipeline',
          docs: 'data/export-customizations',
        },
        {
          name: 'Send Dashboard reports to the warehouse',
          status: 'missing',
          description:
            'Have the standard financial reports delivered to the pipeline destination as CSV',
          docs: 'data/export-customizations',
        },
        {
          name: 'Financial report views in Snowflake',
          status: 'missing',
          description:
            'Run the financial reports as views inside the warehouse',
          docs: 'data/access-data-in-warehouse/data-warehouses',
        },
        {
          name: 'Pipelines across an organization',
          status: 'missing',
          description:
            'See which accounts share data, and add or remove an account from a pipeline',
          docs: 'data/access-data-in-warehouse',
        },
        {
          name: 'Queries API',
          status: 'missing',
          description:
            'Run ad-hoc SQL from code and page through or download the result',
          docs: 'data/api/queries',
        },
        {
          name: 'Schema browsing',
          status: 'missing',
          description:
            'Explore every table and column on an interactive page, or list them from code',
          docs: 'data/schema',
        },
        {
          name: 'Data search',
          status: 'missing',
          description:
            'Ask a question and get the tables, metrics and reports that could answer it',
          docs: 'data/api/search',
        },
        {
          name: 'Metrics API',
          status: 'missing',
          description:
            'Fetch ready-made metrics such as payment volume and churn as time series for a custom dashboard',
          note: 'A metrics endpoint feeds the Home charts with three metrics; it is not part of the public API',
          docs: 'data/metrics',
        },
        {
          name: 'Analyze data with an AI agent',
          status: 'missing',
          description:
            'Connect an agent with read-only data access and ask it to reconcile payouts or build a dashboard',
          note: 'The CLI installs an agent skill for building on the API; no read-only data tools for agents',
          docs: 'data/analyze-with-ai',
        },
        {
          name: 'Import external data',
          status: 'missing',
          description:
            'Upload or sync outside data for revenue, tax or usage billing, and check import errors',
          docs: 'data/import-external-data',
        },
        {
          name: 'Import connectors',
          status: 'missing',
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
          name: 'Disputes list and dispute page',
          status: 'not_applicable',
          description:
            "See a dispute's reason and deadline, then accept it or upload evidence",
          note: 'Stablecoin payments cannot be disputed',
          docs: 'disputes/responding',
        },
        {
          name: 'Dispute notifications',
          status: 'not_applicable',
          description:
            'Get an email, a dashboard notice and a push notification when a dispute arrives',
          note: 'Disputes',
          docs: 'disputes/responding',
        },
        {
          name: 'Smart Disputes and auto-respond',
          status: 'not_applicable',
          description:
            'Have dispute evidence gathered and submitted automatically before the deadline',
          note: 'Disputes',
          docs: 'disputes/smart-disputes/auto-respond',
        },
        {
          name: 'Dispute prevention',
          status: 'not_applicable',
          description:
            'Auto-refund or deflect disputes through card network programmes',
          note: 'Disputes',
          docs: 'disputes/prevention',
        },
        {
          name: 'Dispute activity and rate',
          status: 'not_applicable',
          description:
            'See dispute rates and watch card network monitoring thresholds',
          note: 'Disputes',
          docs: 'disputes/measuring',
        },
        {
          name: 'Appeals and arbitration',
          status: 'not_applicable',
          description: "Take a lost dispute to the card network's final stages",
          note: 'Disputes',
          docs: 'disputes/arbitration',
        },
        {
          name: 'Fraud review queue and rules',
          status: 'missing',
          description:
            'Place risky payments in a manual review queue and block payments by rule',
          note: 'Payment detail shows a risk level only',
          docs: 'risk/fraud/best-practices',
        },
        {
          name: 'Mark a payment as fraudulent',
          status: 'missing',
          description: 'Flag a payment as fraud to feed back into risk scoring',
          docs: 'risk/fraud/identifying-fraud',
        },
        {
          name: 'Fraud attack alerts',
          status: 'missing',
          description: 'Get an alert when fraud rates jump',
          docs: 'risk/fraud/best-practices',
        },
        {
          name: 'Customer abuse controls',
          status: 'missing',
          description: 'Detect refund, resale and trial abuse',
          docs: 'risk/fraud/abuse',
        },
        {
          name: 'Card checks and card testing defence',
          status: 'not_applicable',
          description:
            'Use card security code and address checks, and guard against card-testing attacks',
          note: 'Card checks',
          docs: 'risk/fraud/verification',
        },
        {
          name: 'Agentic commerce page',
          status: 'missing',
          description:
            'Onboard as a seller to AI agents and switch the connection to each agent on or off',
          docs: 'agentic-commerce/sellers/use-cases/retail/checkout',
        },
        {
          name: 'Catalog feed upload and history',
          status: 'missing',
          description:
            'Upload a product file for AI agents, see feed history and download the rejected rows',
          docs: 'agentic-commerce/sellers/use-cases/retail/checkout',
        },
        {
          name: 'Agentic commerce settings',
          status: 'missing',
          description: 'Switch orders placed by agents to manual capture',
          docs: 'agentic-commerce/sellers/use-cases/retail/checkout/orders',
        },
        {
          name: 'Agent wallet',
          status: 'missing',
          description:
            'Let an agent ask a customer to approve a purchase, or spend from a balance the customer funds',
          docs: 'agentic-commerce/agents/link-agent-wallet',
        },
        {
          name: 'Protocols and paid tools',
          status: 'missing',
          description:
            'Sell through agent checkout protocols and charge for calls to an MCP tool',
          docs: 'agentic-commerce/monetize-mcp',
        },
        {
          name: 'Custom objects pages',
          status: 'missing',
          description:
            'View custom object definitions and their records in the dashboard',
          docs: 'custom-objects/dashboard',
        },
        {
          name: 'Apps and workflows on custom objects',
          status: 'missing',
          description:
            'Build a dashboard page for custom records and automate changes when they change',
          docs: 'custom-objects/apps-and-workflows',
        },
        {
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
