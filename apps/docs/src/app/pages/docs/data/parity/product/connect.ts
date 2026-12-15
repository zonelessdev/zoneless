// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const CONNECT_PRODUCT_AREA: ProductArea = {
  name: 'Connect: platforms and their sellers',
  description:
    'Onboarding sellers, what they and the platform see, and paying them out.',
  groups: [
    {
      name: 'Hosted onboarding',
      features: [
        {
          id: 'connect.hosted-onboarding.hosted-onboarding-form',
          name: 'Hosted onboarding form',
          status: 'supported',
          description:
            'Send a seller to a hosted form that collects their business and identity details',
          note: 'An account link opens three steps: details, payout wallet, then review and agree',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.prefill-and-confirm',
          name: 'Prefill and confirm',
          status: 'supported',
          description:
            'Show the seller what the platform already knows about them so they can confirm or correct it',
          note: 'Details set through the API are filled into the form and shown again on the review step',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.up-front-or-incremental-collection',
          name: 'Up-front or incremental collection',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Choose between asking for everything at signup and asking for more only as the seller earns more',
          note: 'An identity document is asked for only past a payout volume the platform sets; the form itself has no such option',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.collect-future-requirements-early',
          name: 'Collect future requirements early',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Ask now for details that an announced rule change will require later',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.save-for-later-and-return',
          name: 'Save for later and return',
          status: 'supported',
          description:
            'Let a seller stop part-way, go back to the platform and pick up again later',
          note: 'Each step saves; "Return to platform" goes to the return URL and a new link resumes at the first unfinished step',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.expired-or-reused-link-handling',
          name: 'Expired or reused link handling',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Send a seller whose link is stale to a platform page that gives them a new one',
          note: 'Links are single use and last an hour, but a stale one shows a "no longer valid" page; the refresh URL is stored, not used',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.seller-initiated-updates',
          name: 'Seller-initiated updates',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Open a hosted form of the details already given so the seller can change them',
          note: 'An account_update link opens the same flow, which ends at once for an onboarded seller; edits are made in Express Settings',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.re-entry-for-new-requirements',
          name: 'Re-entry for new requirements',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Send the seller back to the same form to give only what has newly become due',
          note: 'A new link resumes unfinished steps; an identity document that falls due is handled in Express Settings, not the form',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.document-upload-and-live-validation',
          name: 'Document upload and live validation',
          status: 'partial',
          needs: ['connect-seller', 'identity'],
          description:
            'Take documents in the form and check what the seller types as they go',
          note: "Fields are checked as entered and against requirement errors; documents go to the identity provider's page, not the form",
          docs: 'connect/onboarding',
        },
        {
          id: 'connect.hosted-onboarding.localised-form',
          name: 'Localised form',
          status: 'missing',
          needs: ['localisation', 'connect-seller'],
          description:
            "Show the form in the seller's language with the fields their country needs",
          note: 'English only, same fields for every country',
          docs: 'connect/onboarding',
        },
        {
          id: 'connect.hosted-onboarding.country-choice-during-onboarding',
          name: 'Country choice during onboarding',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Let the seller pick their country from a list the platform allows',
          note: 'The platform sets the country when it creates the account',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.service-agreement-acceptance',
          name: 'Service agreement acceptance',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Present the right agreement to the seller and record that they accepted it',
          note: '"Agree and submit" records date, IP and browser beside links to the platform\'s terms; there is one agreement type',
          docs: 'connect/service-agreement-types',
        },
        {
          id: 'connect.hosted-onboarding.seller-login-during-onboarding',
          name: 'Seller login during onboarding',
          status: 'missing',
          needs: ['connect-seller', 'team-access'],
          description:
            'Have the seller set up a login so only they can come back and change their details',
          note: 'The one-time link is the only credential',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          id: 'connect.hosted-onboarding.networked-onboarding',
          name: 'Networked onboarding',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            "Let a seller verified elsewhere reuse that business's details instead of typing them again",
          docs: 'connect/networked-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.synchronised-details-on-networked-accounts',
          name: 'Synchronised details on networked accounts',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Keep accounts of the same legal entity in step when one of them changes its details',
          docs: 'connect/networked-onboarding',
        },
        {
          id: 'connect.hosted-onboarding.oauth-connection-for-existing-accounts',
          name: 'OAuth connection for existing accounts',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Let a seller who already has their own account connect it to the platform with one click',
          docs: 'connect/oauth-standard-accounts',
        },
      ],
    },
    {
      name: 'Onboarding steps',
      features: [
        {
          id: 'connect.onboarding-steps.business-type-step',
          name: 'Business type step',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Ask whether the seller is an individual, a company, a non-profit or a government body',
          note: 'Individual or company, which adds a legal business name; no non-profit or government types',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.business-details-steps',
          name: 'Business details steps',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Collect the details of the business and anything extra its country requires',
          note: 'Legal business name only; no business address, tax ID, website or industry',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.representative-details',
          name: 'Representative details',
          status: 'supported',
          description:
            'Collect the identity details of the person opening the account',
          note: 'Legal name, email, date of birth, home address and phone',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.owners-directors-and-executives',
          name: 'Owners, directors and executives',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'List the people who own or run a company and confirm the list is right',
          note: 'One person per account',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.identity-document-and-selfie-check',
          name: 'Identity document and selfie check',
          status: 'partial',
          needs: ['identity', 'connect-seller'],
          description:
            'Have a person photograph a government ID, and themselves if asked',
          note: "Done on a third-party provider's page (Didit), opened from Express Settings or a link the platform sends; not in onboarding",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.business-and-ownership-documents',
          name: 'Business and ownership documents',
          status: 'partial',
          needs: ['identity', 'connect-seller'],
          description: 'Take proof that the business exists and of who owns it',
          note: "A company is sent to the provider's business check when the platform sets one up; nothing is uploaded to Zoneless",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.proof-of-authority-and-delegated-authoriser',
          name: 'Proof of authority and delegated authoriser',
          status: 'missing',
          needs: ['connect-seller', 'identity'],
          description:
            'Prove the person may open the account, or have someone with that authority approve it',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.legal-guardian-consent',
          name: 'Legal guardian consent',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            "Collect a guardian's consent when a minor opens an account",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.public-and-support-details',
          name: 'Public and support details',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            "Set the name and support contact that the seller's customers will see",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.payout-account-step',
          name: 'Payout account step',
          status: 'supported',
          description: 'Have the seller say where their payouts should go',
          note: 'Step two takes the Solana wallet address that USDC payouts are sent to',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.bank-account-ownership-documents',
          name: 'Bank account ownership documents',
          status: 'not_applicable',
          description:
            'Take documents proving the payout bank account belongs to the business',
          note: 'Bank accounts only',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.crypto-terms-of-service-steps',
          name: 'Crypto terms of service steps',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Have the seller accept separate terms for each crypto product they will use',
          note: "One agreement at submit, linking the platform's own terms; no separate terms per product",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.risk-questions-during-onboarding',
          name: 'Risk questions during onboarding',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Walk a seller with an open risk review through resolving it before anything else',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.tax-certification-step',
          name: 'Tax certification step',
          status: 'not_applicable',
          description:
            'Collect and sign a W-8 or W-9 as one of the onboarding steps',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
        {
          id: 'connect.onboarding-steps.optional-product-opt-ins',
          name: 'Optional product opt-ins',
          status: 'missing',
          needs: ['connect-seller', 'tax'],
          description:
            'Offer the seller extra steps to opt in to tax calculation, climate giving or a fraud plan',
          docs: 'connect/standard-accounts',
        },
        {
          id: 'connect.onboarding-steps.platform-fee-payment-method-step',
          name: 'Platform fee payment method step',
          status: 'not_applicable',
          description:
            "Have the seller add a bank account that the platform's monthly fees are taken from",
          note: 'Bank debits only',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.summary-and-review',
          name: 'Summary and review',
          status: 'supported',
          description:
            'End on a screen that lists everything entered, with a way to edit each part and the legal links',
          note: 'The review step shows details and wallet with edit panels and the terms and privacy links',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.onboarding-steps.seller-statement-text',
          name: 'Seller statement text',
          status: 'not_applicable',
          description:
            "Set the text a seller's customers see on their card or bank statement",
          note: 'Card and bank statements',
          docs: 'connect/statement-descriptors',
        },
        {
          id: 'connect.onboarding-steps.automatic-merchant-category',
          name: 'Automatic merchant category',
          status: 'not_applicable',
          description:
            'Give each seller a merchant category code from their industry or website',
          note: 'Card network codes',
          docs: 'connect/setting-mcc',
        },
      ],
    },
    {
      name: 'Onboarding settings',
      features: [
        {
          id: 'connect.onboarding-settings.onboarding-branding',
          name: 'Onboarding branding',
          status: 'partial',
          needs: ['branding'],
          description:
            'Set the name, colour and icon that appear on the hosted onboarding form',
          note: 'Business name and logo URL from Settings show on onboarding; no colour and no separate icon',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.onboarding-settings.copy-platform-branding-to-new-accounts',
          name: 'Copy platform branding to new accounts',
          status: 'missing',
          needs: ['branding', 'connect-seller'],
          description:
            "Apply the platform's branding to every account created from then on",
          docs: 'connect/dashboard',
        },
        {
          id: 'connect.onboarding-settings.countries-open-for-onboarding',
          name: 'Countries open for onboarding',
          status: 'missing',
          needs: ['connect-seller'],
          description: 'Choose, country by country, where sellers may sign up',
          docs: 'connect/express-accounts',
        },
        {
          id: 'connect.onboarding-settings.default-capabilities-per-country',
          name: 'Default capabilities per country',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Choose which capabilities a new account in each country asks for',
          note: 'Transfers is the only capability and is chosen per account at creation',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.onboarding-settings.recipient-agreement-by-configuration',
          name: 'Recipient agreement by configuration',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Put sellers who only receive money on a lighter agreement through a setting',
          docs: 'connect/service-agreement-types',
        },
        {
          id: 'connect.onboarding-settings.collect-extra-public-details',
          name: 'Collect extra public details',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Make onboarding always ask for chosen public fields such as a support phone or email',
          docs: 'connect/hosted-onboarding',
        },
        {
          id: 'connect.onboarding-settings.networked-onboarding-switch',
          name: 'Networked onboarding switch',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Turn off the reuse of existing business details for new accounts',
          docs: 'connect/networked-onboarding',
        },
        {
          id: 'connect.onboarding-settings.payout-account-collection-for-platform-managed-a',
          name: 'Payout account collection for platform-managed accounts',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Decide whether hosted onboarding asks for payout details or the platform collects them itself',
          note: 'The wallet step is always shown',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.onboarding-settings.debit-cards-as-payout-accounts',
          name: 'Debit cards as payout accounts',
          status: 'not_applicable',
          description:
            'Allow or stop sellers adding a debit card to be paid out to',
          note: 'Cards only',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.onboarding-settings.require-a-bank-account-first',
          name: 'Require a bank account first',
          status: 'not_applicable',
          description:
            'Insist on a bank account before any other payout destination',
          note: 'Bank accounts only',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.onboarding-settings.several-payout-accounts-per-currency',
          name: 'Several payout accounts per currency',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Decide whether a seller may keep more than one payout destination in a currency',
          note: 'The dashboard holds one wallet per seller',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.onboarding-settings.bank-account-collection-method',
          name: 'Bank account collection method',
          status: 'not_applicable',
          description:
            'Pick between linking a bank by login and typing account numbers',
          note: 'Bank accounts only',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.onboarding-settings.name-and-date-of-birth-matching-for-document-che',
          name: 'Name and date-of-birth matching for document checks',
          status: 'missing',
          needs: ['identity'],
          description:
            'Opt out of matching the name and birth date given against the uploaded ID',
          docs: 'connect/additional-verifications/identity-document',
        },
        {
          id: 'connect.onboarding-settings.oauth-settings',
          name: 'OAuth settings',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Turn on OAuth onboarding and register the addresses sellers come back to',
          docs: 'connect/oauth-standard-accounts',
        },
      ],
    },
    {
      name: 'Express Dashboard',
      features: [
        {
          id: 'connect.express-dashboard.hosted-seller-dashboard',
          name: 'Hosted seller dashboard',
          status: 'supported',
          description:
            "Give sellers a light hosted dashboard, in the platform's branding, to follow their money",
          note: "Express-style dashboard with Home, Balance and Settings under the platform's name and logo",
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.transactions-and-activity-list',
          name: 'Transactions and activity list',
          status: 'supported',
          description:
            'Show the seller everything that changed their balance, by type, date and amount',
          note: 'Home shows the last five; Balance lists transfers and payouts with All and Payouts tabs. Refunds are paid by the platform, so a seller has none to list',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.earnings-chart',
          name: 'Earnings chart',
          status: 'missing',
          needs: ['reports-analytics', 'connect-seller'],
          description:
            "Chart the seller's net volume over a period they choose",
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.payments-list-and-details',
          name: 'Payments list and details',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Show the seller each payment, or just the amount passed on to them when the platform is the merchant',
          note: "Sellers see the transfers they received, with a detail panel; nothing about the buyer's payment",
          docs: 'connect/express-dashboard/payments',
        },
        {
          id: 'connect.express-dashboard.payment-filters',
          name: 'Payment filters',
          status: 'missing',
          needs: ['search-filters', 'connect-seller'],
          description:
            "Filter the seller's payments by amount, customer email and date",
          docs: 'connect/express-dashboard/payments',
        },
        {
          id: 'connect.express-dashboard.issue-refunds',
          name: 'Issue refunds',
          status: 'missing',
          needs: ['refunds', 'connect-seller'],
          description: 'Let the seller refund a payment themselves',
          note: 'Only the platform can refund a payment, through the API',
          docs: 'connect/express-dashboard/payments',
        },
        {
          id: 'connect.express-dashboard.manage-disputes',
          name: 'Manage disputes',
          status: 'not_applicable',
          description: 'Let the seller see disputes and send evidence',
          note: 'Card disputes',
          docs: 'connect/express-dashboard/payments',
        },
        {
          id: 'connect.express-dashboard.balance-view',
          name: 'Balance view',
          status: 'partial',
          needs: ['payouts-automation', 'connect-seller'],
          description:
            'Show the seller their balance, what is on the way and when the next payout lands',
          note: 'Total balance and "Available to pay out"; no next payout date, as payouts are not scheduled',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.change-payout-account',
          name: 'Change payout account',
          status: 'supported',
          description:
            'Let the seller replace the destination their payouts go to',
          note: 'Settings > Payout wallet changes the Solana address',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.switch-payout-schedule',
          name: 'Switch payout schedule',
          status: 'missing',
          needs: ['payouts-automation', 'connect-seller'],
          description:
            'Let the seller choose between automatic and manual payouts',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.pay-out-manually',
          name: 'Pay out manually',
          status: 'missing',
          needs: ['payouts-automation', 'connect-seller'],
          description:
            'Let the seller send their available balance to themselves on demand',
          note: 'Only the platform can start a payout',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.add-money-against-refunds-and-disputes',
          name: 'Add money against refunds and disputes',
          status: 'missing',
          needs: ['connect-money', 'connect-seller'],
          description:
            'Let the seller top up a balance in advance so refunds do not take them negative',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.manage-currencies-and-convert',
          name: 'Manage currencies and convert',
          status: 'not_applicable',
          description:
            'Let the seller choose which currencies to hold and convert between them',
          note: 'Fiat settlement currencies',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.reports',
          name: 'Reports',
          status: 'missing',
          needs: ['reports-analytics', 'connect-seller'],
          description:
            'Let the seller download a balance summary and a payout reconciliation report',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.financing',
          name: 'Financing',
          status: 'missing',
          description:
            'Let an eligible seller apply for financing and follow it',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.notification-banner',
          name: 'Notification banner',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Show a banner listing what the seller owes and let them deal with it there',
          note: 'One banner for rejected, in review, action required or payouts paused; "View task" opens the identity task only',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.account-settings',
          name: 'Account settings',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Let the seller see and edit their personal, business and public details and payout accounts',
          note: 'Account type, legal business name, personal details and payout wallet; no public details',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.display-name-and-account-switcher',
          name: 'Display name and account switcher',
          status: 'missing',
          needs: ['connect-seller', 'team-access'],
          description:
            'Let a seller name each account and switch between several on one platform',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.one-login-across-platforms',
          name: 'One login across platforms',
          status: 'missing',
          needs: ['connect-seller', 'team-access'],
          description:
            'Give a seller paid by several platforms one login for all of them',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          id: 'connect.express-dashboard.close-own-account',
          name: 'Close own account',
          status: 'missing',
          needs: ['connect-seller'],
          description: 'Let the seller close their account themselves',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.activity-hub',
          name: 'Activity hub',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Show notifications of upcoming payouts, settings changes and refunds',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.task-list',
          name: 'Task list',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'List what the seller still has to do, such as supplying information needed later',
          note: 'Settings shows an identity verification task when a document is due; no other tasks',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.dark-mode-and-language',
          name: 'Dark mode and language',
          status: 'missing',
          needs: ['localisation', 'branding', 'connect-seller'],
          description:
            'Let the seller pick a language and a light or dark theme',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.transfer-ownership',
          name: 'Transfer ownership',
          status: 'missing',
          needs: ['connect-seller', 'team-access'],
          description:
            'Let the owner hand the account to another person themselves',
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          id: 'connect.express-dashboard.tax-forms-page',
          name: 'Tax forms page',
          status: 'not_applicable',
          description:
            'Let the seller confirm tax details, download yearly tax forms and sign certifications',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          id: 'connect.express-dashboard.login-from-the-platform',
          name: 'Login from the platform',
          status: 'partial',
          needs: ['connect-seller', 'email'],
          description:
            'Create a single-use link that takes the seller to their dashboard, confirmed by a code',
          note: 'A single-use login link signs the seller straight in; no code by SMS or email',
          docs: 'connect/integrate-express-dashboard',
        },
        {
          id: 'connect.express-dashboard.direct-login',
          name: 'Direct login',
          status: 'missing',
          needs: ['connect-seller', 'email'],
          description:
            'Let a seller sign in at a public page with their email and a code',
          note: 'A seller needs a new link from the platform each time',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.express-dashboard.lost-phone-recovery',
          name: 'Lost phone recovery',
          status: 'missing',
          needs: ['connect-seller', 'email'],
          description:
            'Let a seller who lost their phone number verify by email and set a new one',
          docs: 'connect/integrate-express-dashboard',
        },
        {
          id: 'connect.express-dashboard.payout-account-change-without-identity-check',
          name: 'Payout account change without identity check',
          status: 'missing',
          needs: ['email', 'connect-seller'],
          description:
            'Email the owner a one-off code to change their payout destination when they cannot verify',
          docs: 'connect/payouts-bank-accounts',
        },
      ],
    },
    {
      name: 'Express Dashboard settings',
      features: [
        {
          id: 'connect.express-dashboard-settings.express-branding',
          name: 'Express branding',
          status: 'partial',
          needs: ['branding'],
          description:
            'Set the name, icon and theme sellers see in their dashboard',
          note: "The platform's name and logo show in the seller's dashboard; no theme or colour",
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.express-dashboard-settings.feature-switches',
          name: 'Feature switches',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Turn individual seller features on or off, such as refunds, manual payouts or reports',
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.express-dashboard-settings.features-that-cannot-be-turned-off',
          name: 'Features that cannot be turned off',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Keep some seller features always on when the operator carries the losses',
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.express-dashboard-settings.collect-information-that-is-not-due-yet',
          name: 'Collect information that is not due yet',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Let sellers see and give information that will only be required later',
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.express-dashboard-settings.custom-transaction-descriptions',
          name: 'Custom transaction descriptions',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            "Replace the generic text sellers see on a transaction with the platform's own",
          note: "A transfer's description, set through the API, shows in the seller's transfer detail panel",
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.express-dashboard-settings.first-payout-sms-switch',
          name: 'First-payout SMS switch',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Turn the text message sellers get on their first payout on or off',
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.express-dashboard-settings.automatic-dispute-responses',
          name: 'Automatic dispute responses',
          status: 'not_applicable',
          description:
            'Choose whether disputes are contested automatically for sellers',
          note: 'Card disputes',
          docs: 'connect/supported-embedded-components/disputes-for-a-payment',
        },
      ],
    },
    {
      name: 'Platform Dashboard: accounts list',
      features: [
        {
          id: 'connect.platform-dashboard-accounts-list.connected-accounts-list',
          name: 'Connected accounts list',
          status: 'supported',
          description:
            'See every seller with status, country, connection date, balance and volume',
          note: 'Connect > Accounts shows all of these; the status tabs carry no counts',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.status-badges',
          name: 'Status badges',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Mark each account Restricted, Restricted soon, In review, Enabled or Rejected',
          note: 'Restricted, In review, Enabled and Rejected are shown; there is no "Restricted soon"',
          docs: 'connect/dashboard',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.restricted-tab',
          name: 'Restricted tab',
          status: 'partial',
          needs: ['connect-seller', 'search-filters'],
          description:
            'List accounts with a paused capability, when it happened and what would lift it',
          note: "A Restricted filter lists the accounts; what is due is on each account's page",
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.restricted-soon-tab',
          name: 'Restricted soon tab',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'List accounts about to lose a capability, with the earliest due date',
          note: 'Requirements have no deadlines',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.in-review-tab',
          name: 'In review tab',
          status: 'partial',
          needs: ['connect-seller', 'search-filters'],
          description: 'List accounts whose information is being checked',
          note: 'An In review filter lists the accounts; no column for what is waiting on it',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.rejected-tab',
          name: 'Rejected tab',
          status: 'partial',
          needs: ['connect-seller', 'search-filters'],
          description:
            'List rejected accounts with who rejected them, when and why',
          note: 'A Rejected filter lists the accounts; who and when are not recorded on the list',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.enabled-tab',
          name: 'Enabled tab',
          status: 'partial',
          needs: ['connect-seller', 'search-filters'],
          description:
            'List accounts in good standing and anything they will need to give later',
          note: 'An Enabled filter lists the accounts; nothing about what will be needed later',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.accounts-to-review-tab',
          name: 'Accounts to review tab',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Work through one queue of restricted and soon-to-be-restricted accounts',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.radar-rule-matches-tab',
          name: 'Radar rule matches tab',
          status: 'not_applicable',
          description: "List accounts that match the platform's fraud rules",
          note: 'Card fraud scoring',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.balance-and-volume-columns',
          name: 'Balance and volume columns',
          status: 'supported',
          description:
            "Show each seller's balance and total volume in the list",
          note: 'Payment balance and volume columns, in USDC',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.sort-and-edit-columns',
          name: 'Sort and edit columns',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Sort by a column and add, remove or reorder columns',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.saved-custom-views',
          name: 'Saved custom views',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Save a set of columns, filters and sorting as a named tab',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.account-filters',
          name: 'Account filters',
          status: 'partial',
          needs: ['search-filters'],
          description:
            'Filter by name, country, status, account type, business type and connection date',
          note: 'Status only; a name is found through search',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.property-filters',
          name: 'Property filters',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Filter by dashboard access, fee payer, liability and who collects requirements',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.requirement-filters',
          name: 'Requirement filters',
          status: 'missing',
          needs: ['search-filters', 'connect-seller'],
          description:
            'Filter by a specific requirement, its status and its due date',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.capability-filters',
          name: 'Capability filters',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Filter by the capabilities asked for and their status',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.activity-filters',
          name: 'Activity filters',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Filter by last activity, last payout or last transaction to find quiet accounts',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.money-filters',
          name: 'Money filters',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Filter by balance, processed volume and payout schedule',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.risk-filters',
          name: 'Risk filters',
          status: 'partial',
          needs: ['search-filters'],
          description:
            'Filter by rejection, liens, fraud risk and accounts the platform has paused',
          note: 'Rejected accounts can be filtered; paused ones cannot',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.tax-filters',
          name: 'Tax filters',
          status: 'missing',
          needs: ['search-filters', 'tax'],
          description:
            'Filter by tax registration, tax settings and threshold status',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.metadata-filters',
          name: 'Metadata filters',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Filter by the metadata keys set on accounts',
          docs: 'connect/dashboard/filters',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.export-accounts-to-csv',
          name: 'Export accounts to CSV',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Download the filtered list as a CSV',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.search-for-an-account',
          name: 'Search for an account',
          status: 'partial',
          needs: ['search-filters'],
          description:
            'Find an account by name, email or metadata from the search box',
          note: 'Top-bar search by name, email or account ID; not by metadata',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.accounts-across-several-platforms',
          name: 'Accounts across several platforms',
          status: 'missing',
          needs: ['team-access'],
          description: 'See the sellers of several platforms in one list',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          id: 'connect.platform-dashboard-accounts-list.query-accounts-with-open-requirements',
          name: 'Query accounts with open requirements',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run a SQL query in the dashboard for accounts with open requirements',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
      ],
    },
    {
      name: 'Platform Dashboard: account detail',
      features: [
        {
          id: 'connect.platform-dashboard-account-detai.create-an-account-without-code',
          name: 'Create an account without code',
          status: 'supported',
          description:
            'Create a seller from the dashboard and get a one-time onboarding link to send them',
          note: 'Create on Connect > Accounts, then copy the onboarding link and its expiry',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.actions-required-list',
          name: 'Actions required list',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'See every open requirement on an account, in priority order with due dates',
          note: 'The account page shows identity requirements due and in review; no due dates or ordering',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.requirement-detail-page',
          name: 'Requirement detail page',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Open a requirement to see what was given, what is wrong and how to fix it',
          note: 'The identity requirement opens to what is needed and the capabilities it affects; not what was submitted',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.submit-information-for-a-seller',
          name: 'Submit information for a seller',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            "Fill in a form on the seller's behalf to satisfy a requirement",
          note: 'The profile is read-only for the platform',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.view-submitted-identity-documents',
          name: 'View submitted identity documents',
          status: 'missing',
          needs: ['identity'],
          description: 'Open the document files a seller uploaded',
          note: 'Documents stay with the identity provider',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.respond-to-a-risk-review-for-a-seller',
          name: 'Respond to a risk review for a seller',
          status: 'missing',
          needs: ['connect-seller'],
          description: "Answer a risk review on the seller's behalf",
          docs: 'connect/custom/onboarding',
        },
        {
          id: 'connect.platform-dashboard-account-detai.view-the-dashboard-as-a-seller',
          name: 'View the Dashboard as a seller',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            "Switch the dashboard into a seller's account to see and act on its data",
          note: '"View dashboard as account" gives a login link to open in a private window; not in place',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.edit-profile',
          name: 'Edit profile',
          status: 'missing',
          needs: ['connect-seller', 'dashboard-crud'],
          description: "Edit a seller's account, contact and business details",
          note: 'Only metadata can be edited',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.manage-people',
          name: 'Manage people',
          status: 'missing',
          needs: ['connect-seller'],
          description: "Add, edit or remove the people on a seller's account",
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.manage-capabilities',
          name: 'Manage capabilities',
          status: 'partial',
          needs: ['connect-seller'],
          description: 'Request or remove capabilities for an account',
          note: 'Transfers can be switched when creating an account; there is no edit afterwards',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.send-funds',
          name: 'Send funds',
          status: 'supported',
          description:
            'Move money from the platform balance to a seller from their page',
          note: '"Add funds" on the account page moves USDC to the seller\'s balance, with an optional transfer group',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.pay-out-to-a-seller-s-bank-or-card',
          name: "Pay out to a seller's bank or card",
          status: 'supported',
          description:
            "Send money from a seller's balance straight to their payout destination",
          note: '"Pay out account balance" pays the seller\'s wallet once signed with a browser wallet or the platform key',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.pull-funds',
          name: 'Pull funds',
          status: 'supported',
          description:
            "Move money from a seller's balance back to the platform",
          note: '"Pull funds" on the account page moves USDC back to the platform balance',
          docs: 'connect/account-debits',
        },
        {
          id: 'connect.platform-dashboard-account-detai.reverse-a-transfer',
          name: 'Reverse a transfer',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Take back a specific transfer, for example after a refund',
          note: 'Pull funds makes a new transfer back; it is not tied to the original',
          docs: 'connect/disputes',
        },
        {
          id: 'connect.platform-dashboard-account-detai.reject-an-account',
          name: 'Reject an account',
          status: 'supported',
          description:
            'Close off an account believed to be fraudulent or abandoned',
          note: 'Reject with a reason and an option to pause payouts; it can be undone',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.mark-an-inactive-account-active',
          name: 'Mark an inactive account active',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Resume verification that was paused because an account went quiet',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.appeal-a-rejection',
          name: 'Appeal a rejection',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            "Appeal when the operator will not support a seller's business",
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.remove-an-account',
          name: 'Remove an account',
          status: 'missing',
          needs: ['connect-seller'],
          description: 'Disconnect a seller who has their own full account',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.transfer-account-ownership',
          name: 'Transfer account ownership',
          status: 'missing',
          needs: ['connect-seller', 'email'],
          description:
            "Name a new owner for a seller's account and invite them by email",
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          id: 'connect.platform-dashboard-account-detai.cancel-an-ownership-transfer',
          name: 'Cancel an ownership transfer',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Cancel an ownership invitation that has not been accepted',
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          id: 'connect.platform-dashboard-account-detai.email-history-for-an-account',
          name: 'Email history for an account',
          status: 'missing',
          needs: ['email'],
          description:
            'See each email sent to a seller and whether it was delivered and opened',
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.platform-dashboard-account-detai.support-cases-for-an-account',
          name: 'Support cases for an account',
          status: 'missing',
          description:
            "Read a seller's recent support conversations and add context for the support team",
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.contact-support-about-a-requirement',
          name: 'Contact support about a requirement',
          status: 'missing',
          description:
            'Open a prefilled support ticket about a problem with a requirement',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.platform-dashboard-account-detai.view-an-account-s-financial-reports',
          name: "View an account's financial reports",
          status: 'missing',
          needs: ['reports-analytics'],
          description: "Open a seller's financial reports from their page",
          docs: 'connect/risk-management/best-practices',
        },
        {
          id: 'connect.platform-dashboard-account-detai.per-account-payment-methods',
          name: 'Per-account payment methods',
          status: 'not_applicable',
          description:
            'Turn individual payment methods on or off for one seller',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          id: 'connect.platform-dashboard-account-detai.send-a-verification-request',
          name: 'Send a verification request',
          status: 'not_applicable',
          description:
            'Send one seller a W-8 or W-9 request and get a link to share',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          id: 'connect.platform-dashboard-account-detai.set-a-minimum-balance-for-a-seller',
          name: 'Set a minimum balance for a seller',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            "Set an amount that payouts always leave behind in a seller's balance",
          docs: 'connect/saas/tasks/service-fee',
        },
        {
          id: 'connect.platform-dashboard-account-detai.create-a-payment-link-for-a-seller',
          name: 'Create a payment link for a seller',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Create a payment link whose proceeds go to a seller, with an optional platform fee',
          note: 'Payment links cannot be split with a connected account',
          docs: 'connect/payment-links',
        },
      ],
    },
    {
      name: 'Payouts',
      features: [
        {
          id: 'connect.payouts.automatic-payout-schedule',
          name: 'Automatic payout schedule',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            "Pay a seller's balance out daily, weekly, monthly or only on request",
          note: 'No payout is scheduled or automatic: the platform signs each one',
          docs: 'connect/manage-payout-schedule',
        },
        {
          id: 'connect.payouts.edit-a-seller-s-payout-schedule',
          name: "Edit a seller's payout schedule",
          status: 'missing',
          needs: ['payouts-automation'],
          description: "Change a seller's payout schedule from their page",
          docs: 'connect/marketplace/tasks/payout',
        },
        {
          id: 'connect.payouts.payout-delay',
          name: 'Payout delay',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Lengthen the wait between a payment and its funds becoming payable',
          docs: 'connect/manage-payout-schedule',
        },
        {
          id: 'connect.payouts.manual-payouts-and-holding-limit',
          name: 'Manual payouts and holding limit',
          status: 'supported',
          description:
            "Hold funds in the seller's balance until someone pays them out",
          note: 'This is the only mode: funds wait in the balance until the platform pays them out, with no time limit',
          docs: 'connect/manual-payouts',
        },
        {
          id: 'connect.payouts.payout-status',
          name: 'Payout status',
          status: 'supported',
          description:
            'Follow a payout through pending, in transit, paid, failed or canceled',
          note: 'The payout panel shows status, failure code and message, and links the Solana transaction',
          docs: 'connect/manage-connected-account-payouts',
        },
        {
          id: 'connect.payouts.instant-payouts',
          name: 'Instant payouts',
          status: 'not_applicable',
          description:
            'Get funds to a seller within minutes at any hour, to a debit card or bank account',
          note: 'Card and bank rails; a wallet payout settles in seconds',
          docs: 'connect/instant-payouts',
        },
        {
          id: 'connect.payouts.instant-payout-fee',
          name: 'Instant payout fee',
          status: 'not_applicable',
          description: 'Charge sellers a fee for instant payouts',
          note: 'Card and bank rails',
          docs: 'connect/instant-payouts',
        },
        {
          id: 'connect.payouts.payout-reversal',
          name: 'Payout reversal',
          status: 'not_applicable',
          description: "Pull a payout back from a seller's bank account",
          note: 'Bank payouts only; on-chain payouts are final',
          docs: 'connect/payout-reversals',
        },
        {
          id: 'connect.payouts.default-payout-statement-text',
          name: 'Default payout statement text',
          status: 'not_applicable',
          description:
            'Set the text sellers see on their bank statement for a payout',
          note: 'Bank statements only',
          docs: 'connect/payout-statement-descriptors',
        },
        {
          id: 'connect.payouts.multi-currency-settlement-switch',
          name: 'Multi-currency settlement switch',
          status: 'not_applicable',
          description: 'Let sellers hold and be paid in many currencies',
          note: 'Fiat currencies',
          docs: 'connect/multi-currency-settlement',
        },
        {
          id: 'connect.payouts.add-a-settlement-currency-account-for-a-seller',
          name: 'Add a settlement currency account for a seller',
          status: 'not_applicable',
          description: 'Add a payout account in another currency for a seller',
          note: 'Fiat currencies',
          docs: 'connect/multi-currency-settlement',
        },
        {
          id: 'connect.payouts.cross-border-payouts',
          name: 'Cross-border payouts',
          status: 'not_applicable',
          description: 'Pay sellers in another region in their local currency',
          note: 'Bank corridors; USDC goes to any wallet',
          docs: 'connect/connect-cross-border-payouts',
        },
        {
          id: 'connect.payouts.custom-start-of-day',
          name: 'Custom start of day',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            "Group a seller's payments for payout by a day that starts at a chosen local hour",
          docs: 'connect/customized-start-of-day',
        },
      ],
    },
    {
      name: 'Stablecoin payouts',
      features: [
        {
          id: 'connect.stablecoin-payouts.turn-on-stablecoin-payouts-for-the-platform',
          name: 'Turn on stablecoin payouts for the platform',
          status: 'supported',
          description: 'Get wallet payouts in USDC switched on for a platform',
          note: "On from setup with nothing to request: the setup wizard creates or takes the platform's Solana wallet",
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'connect.stablecoin-payouts.link-a-crypto-wallet-for-payouts',
          name: 'Link a crypto wallet for payouts',
          status: 'supported',
          description:
            'Let a seller link a wallet in their dashboard so their balance is paid out to it in USDC',
          note: 'A Solana address is pasted in onboarding and changed in Express Settings; it is not connected or proven to be theirs',
          docs: 'connect/stablecoin-payouts',
        },
        {
          id: 'connect.stablecoin-payouts.seller-usdc-balance-from-transfers',
          name: 'Seller USDC balance from transfers',
          status: 'partial',
          needs: ['fiat-ramp'],
          description:
            'Hold what the platform transfers to a seller as USDC and pay it to their wallet',
          note: 'Transfers credit a USDC balance that is paid on-chain when the platform signs; the platform funds in USDC, not dollars',
          docs: 'connect/stablecoin-payouts',
        },
      ],
    },
    {
      name: 'Payout accounts',
      features: [
        {
          id: 'connect.payout-accounts.view-and-manage-payout-accounts',
          name: 'View and manage payout accounts',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            "See each seller's payout destinations and add, change or remove them for the seller",
          note: "The account page shows a seller's wallets; only the seller changes theirs, in Settings",
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.payout-accounts.default-account-per-currency',
          name: 'Default account per currency',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Keep one default among several payout destinations in a currency',
          note: 'Payouts go to the wallet marked default; the dashboard manages a single wallet and more need the API',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          id: 'connect.payout-accounts.debit-card-payout-destinations',
          name: 'Debit card payout destinations',
          status: 'not_applicable',
          description: 'Pay sellers out to a debit card',
          note: 'Cards only',
          docs: 'connect/payouts-bank-accounts',
        },
      ],
    },
    {
      name: 'Balances and funds',
      features: [
        {
          id: 'connect.balances-and-funds.negative-balance-recovery-from-the-seller-s-bank',
          name: "Negative balance recovery from the seller's bank",
          status: 'not_applicable',
          description:
            "Debit a seller's bank account when their balance goes negative",
          note: 'Bank debits only',
          docs: 'connect/account-balances',
        },
        {
          id: 'connect.balances-and-funds.platform-reserve-for-negative-seller-balances',
          name: 'Platform reserve for negative seller balances',
          status: 'missing',
          needs: ['connect-money'],
          description:
            "Hold part of the platform's balance while a seller's balance is negative",
          docs: 'connect/account-balances',
        },
        {
          id: 'connect.balances-and-funds.add-funds-to-the-platform-balance',
          name: 'Add funds to the platform balance',
          status: 'supported',
          description:
            'Top up the platform balance so there is money to pay sellers',
          note: "Balances > Add funds: send USDC on Solana to the platform's deposit address and the balance is credited",
          docs: 'connect/top-ups',
        },
        {
          id: 'connect.balances-and-funds.verify-the-funding-bank-account',
          name: 'Verify the funding bank account',
          status: 'not_applicable',
          description:
            'Confirm the bank account used to add funds with two small deposits',
          note: 'Bank accounts only',
          docs: 'connect/top-ups',
        },
        {
          id: 'connect.balances-and-funds.top-ups-list',
          name: 'Top-ups list',
          status: 'supported',
          description:
            'See each top-up in its own tab with an ID and detail view',
          note: 'A Top-ups tab on Balances and Transactions, with a detail panel and explorer link',
          docs: 'connect/top-ups',
        },
      ],
    },
    {
      name: 'Verification and remediation',
      features: [
        {
          id: 'connect.verification-and-remediation.remediation-link-for-one-account',
          name: 'Remediation link for one account',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Get a link from a requirement on the account page to send to the seller',
          note: '"Request information" on a due identity document gives a link to the provider\'s check; no other requirement has one',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.remediation-links-in-bulk',
          name: 'Remediation links in bulk',
          status: 'missing',
          needs: ['connect-seller'],
          description: 'Export a link per account for a mail merge',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.long-lived-reusable-links',
          name: 'Long-lived, reusable links',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Use a link that works for 90 days and can be opened more than once',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.roles-allowed-to-create-links',
          name: 'Roles allowed to create links',
          status: 'missing',
          needs: ['team-access', 'connect-seller'],
          description: 'Limit who on the team can generate remediation links',
          note: 'No team members or roles',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.link-destination-by-account-setup',
          name: 'Link destination by account setup',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Open the right page for each seller, depending on what dashboard they have',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.remediation-flow-for-sellers-with-no-dashboard',
          name: 'Remediation flow for sellers with no dashboard',
          status: 'missing',
          needs: ['connect-seller', 'identity'],
          description:
            'Take a seller with no login through a code, identity questions and the forms they owe',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.remediation-flow-for-express-sellers',
          name: 'Remediation flow for Express sellers',
          status: 'partial',
          needs: ['connect-seller', 'email'],
          description:
            'Sign an Express seller in with a code and land them on what is outstanding',
          note: 'A login link opens the dashboard, where a banner leads to the identity task; no code and no summary',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.co-branded-remediation-pages',
          name: 'Co-branded remediation pages',
          status: 'missing',
          needs: ['branding', 'connect-seller'],
          description:
            "Show the platform's name, logo and colours on the pages a remediation link opens",
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.reset-a-locked-remediation-link',
          name: 'Reset a locked remediation link',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Reset a link after a seller fails the identity questions',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.verification-and-remediation.tax-id-change-and-agreement-re-acceptance',
          name: 'Tax ID change and agreement re-acceptance',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Take a seller who changes a verified tax ID through editing it and agreeing again',
          docs: 'connect/update-verified-information',
        },
        {
          id: 'connect.verification-and-remediation.extra-identity-document-check',
          name: 'Extra identity document check',
          status: 'supported',
          description:
            'Require a government ID check and block payouts until it passes',
          note: "Settings > Identity verification: a document check, through the platform's own Didit account, past a set payout volume",
          docs: 'connect/additional-verifications',
        },
        {
          id: 'connect.verification-and-remediation.tax-id-verification-with-enforcement',
          name: 'Tax ID verification with enforcement',
          status: 'not_applicable',
          description:
            'Require a verified taxpayer ID and stop payouts without one',
          note: 'Checked against the US tax authority',
          docs: 'connect/connect-tax-id-onboarding',
        },
        {
          id: 'connect.verification-and-remediation.notice-of-upcoming-requirement-changes',
          name: 'Notice of upcoming requirement changes',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Hear ahead of time when verification rules will change and who is affected',
          docs: 'connect/handle-verification-updates',
        },
      ],
    },
    {
      name: 'Risk controls',
      features: [
        {
          id: 'connect.risk-controls.pause-payments',
          name: 'Pause payments',
          status: 'partial',
          needs: ['connect-money', 'connect-seller'],
          description: 'Block a seller from taking payments until unpaused',
          note: 'Pause and resume buttons set charges_enabled, but nothing checks it when a payment is taken',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          id: 'connect.risk-controls.pause-payouts',
          name: 'Pause payouts',
          status: 'supported',
          description: 'Block new payouts to a seller until unpaused',
          note: 'Pause and resume on the account page; a payout is refused while paused',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          id: 'connect.risk-controls.filter-paused-accounts',
          name: 'Filter paused accounts',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Filter the accounts list to those the platform has paused',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          id: 'connect.risk-controls.seller-notice-of-a-pause',
          name: 'Seller notice of a pause',
          status: 'supported',
          description:
            'Tell the seller in their dashboard that the platform paused them',
          note: 'The seller\'s dashboard shows a "Payouts paused" banner saying to contact the platform',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          id: 'connect.risk-controls.reserves-one-off-hold',
          name: 'Reserves: one-off hold',
          status: 'missing',
          needs: ['connect-money'],
          description:
            "Hold back a fixed amount of a seller's balance until a date",
          docs: 'connect/connected-account-reserves',
        },
        {
          id: 'connect.risk-controls.reserves-fixed-or-rolling-plan',
          name: 'Reserves: fixed or rolling plan',
          status: 'missing',
          needs: ['connect-money'],
          description: 'Hold back a share of each payment for a set time',
          docs: 'connect/connected-account-reserves',
        },
        {
          id: 'connect.risk-controls.managed-risk',
          name: 'Managed risk',
          status: 'missing',
          description:
            'Have the operator screen and monitor sellers and absorb their losses',
          docs: 'connect/risk-management/managed-risk',
        },
        {
          id: 'connect.risk-controls.managed-risk-visibility',
          name: 'Managed risk visibility',
          status: 'missing',
          description:
            "See the risk assessments and interventions made on the platform's accounts",
          docs: 'connect/risk-management/managed-risk',
        },
        {
          id: 'connect.risk-controls.risk-interventions-on-sellers',
          name: 'Risk interventions on sellers',
          status: 'missing',
          description:
            'Slow or pause a seller under review, after notice and a deadline',
          docs: 'connect/risk-management/managed-risk',
        },
        {
          id: 'connect.risk-controls.sanctions-screening-hold',
          name: 'Sanctions screening hold',
          status: 'missing',
          description:
            'Pause payouts for an account flagged in sanctions screening and ask for more information',
          note: 'Payout wallets are checked against a list that is empty today; no hold or notice',
          docs: 'connect/risk-management/best-practices',
        },
        {
          id: 'connect.risk-controls.fraud-rules-for-sellers-and-their-payments',
          name: 'Fraud rules for sellers and their payments',
          status: 'not_applicable',
          description: 'Apply fraud rules to payments and to accounts',
          note: 'Card fraud scoring',
          docs: 'connect/radar',
        },
        {
          id: 'connect.risk-controls.instant-payout-eligibility-tools',
          name: 'Instant payout eligibility tools',
          status: 'not_applicable',
          description: 'Set which sellers are offered instant payouts',
          note: 'Card and bank rails',
          docs: 'connect/instant-payouts',
        },
      ],
    },
    {
      name: 'Emails to connected accounts',
      features: [
        {
          id: 'connect.emails-to-connected-accounts.account-emails',
          name: 'Account emails',
          status: 'missing',
          needs: ['email'],
          description:
            'Email sellers to confirm changes to their email, phone or payout account',
          note: 'Zoneless sends no email',
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.emails-to-connected-accounts.compliance-emails',
          name: 'Compliance emails',
          status: 'missing',
          needs: ['email', 'connect-seller'],
          description:
            'Email sellers when they must provide information, with a link to do it',
          note: 'The platform has to send every link itself',
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.emails-to-connected-accounts.risk-emails',
          name: 'Risk emails',
          status: 'missing',
          needs: ['email'],
          description:
            'Email a seller under review what to do, by when and what happens otherwise',
          docs: 'connect/embedded-risk',
        },
        {
          id: 'connect.emails-to-connected-accounts.tax-document-emails',
          name: 'Tax document emails',
          status: 'missing',
          needs: ['email', 'tax'],
          description:
            'Tell sellers billed directly when a tax invoice or form is ready',
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.emails-to-connected-accounts.email-settings-by-category',
          name: 'Email settings by category',
          status: 'missing',
          needs: ['email'],
          description:
            'See emails grouped by category and how many sellers get each',
          docs: 'connect/account-emails-config',
        },
        {
          id: 'connect.emails-to-connected-accounts.email-branding',
          name: 'Email branding',
          status: 'missing',
          needs: ['email', 'branding'],
          description:
            'Set the name, logo and colours used in emails to sellers',
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.emails-to-connected-accounts.custom-sending-domain',
          name: 'Custom sending domain',
          status: 'missing',
          needs: ['custom-domains', 'email'],
          description: "Send emails to sellers from the platform's own domain",
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.emails-to-connected-accounts.preview-and-test-send',
          name: 'Preview and test send',
          status: 'missing',
          needs: ['email'],
          description: 'Preview an email and send a test to an address',
          docs: 'connect/account-emails-config',
        },
        {
          id: 'connect.emails-to-connected-accounts.bulk-update-recipient-addresses',
          name: 'Bulk update recipient addresses',
          status: 'missing',
          needs: ['email', 'connect-seller'],
          description:
            "Change many sellers' email addresses at once from a CSV",
          docs: 'connect/account-emails-config',
        },
        {
          id: 'connect.emails-to-connected-accounts.links-to-the-platform-s-pages',
          name: "Links to the platform's pages",
          status: 'missing',
          needs: ['email'],
          description:
            "Point the buttons in emails at the platform's own pages for that seller",
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.emails-to-connected-accounts.ownership-invitation-email',
          name: 'Ownership invitation email',
          status: 'missing',
          needs: ['email', 'connect-seller'],
          description:
            'Invite a proposed new owner by email to take over an account',
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          id: 'connect.emails-to-connected-accounts.first-payout-sms',
          name: 'First-payout SMS',
          status: 'missing',
          needs: ['payouts-automation'],
          description: 'Text a seller when their first payout is sent',
          docs: 'connect/customize-express-dashboard',
        },
        {
          id: 'connect.emails-to-connected-accounts.login-codes',
          name: 'Login codes',
          status: 'missing',
          needs: ['email', 'connect-seller'],
          description:
            'Send a one-time code by SMS or email to sign a seller in',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.emails-to-connected-accounts.pre-filing-tax-confirmation-email',
          name: 'Pre-filing tax confirmation email',
          status: 'not_applicable',
          description:
            'Ask sellers before tax season to confirm tax details and choose paperless delivery',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          id: 'connect.emails-to-connected-accounts.tax-form-ready-email',
          name: 'Tax form ready email',
          status: 'not_applicable',
          description:
            'Tell sellers their tax form is ready, with a link to download it',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          id: 'connect.emails-to-connected-accounts.signed-tax-certification-email',
          name: 'Signed tax certification email',
          status: 'not_applicable',
          description: 'Email a seller a link to the W-8 or W-9 they signed',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
        {
          id: 'connect.emails-to-connected-accounts.fee-billing-receipt-or-invoice',
          name: 'Fee billing receipt or invoice',
          status: 'missing',
          needs: ['connect-money', 'email', 'pdf'],
          description:
            'Send a seller a receipt, or an invoice, for the platform fees billed each month',
          docs: 'connect/saas/tasks/app-fees',
        },
        {
          id: 'connect.emails-to-connected-accounts.tax-threshold-notices',
          name: 'Tax threshold notices',
          status: 'missing',
          needs: ['tax', 'email'],
          description:
            'Notify sellers when they cross a tax registration threshold',
          docs: 'connect/standard-accounts',
        },
      ],
    },
    {
      name: 'Emails to the platform',
      features: [
        {
          id: 'connect.emails-to-the-platform.account-connected-email',
          name: 'Account connected email',
          status: 'missing',
          needs: ['email'],
          description:
            'Email the platform when a seller it created finishes connecting',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.emails-to-the-platform.account-rejected-email',
          name: 'Account rejected email',
          status: 'missing',
          needs: ['email'],
          description:
            "Email the platform's administrators when an account is rejected",
          docs: 'connect/risk-management/best-practices',
        },
        {
          id: 'connect.emails-to-the-platform.sanctions-information-request',
          name: 'Sanctions information request',
          status: 'missing',
          needs: ['email'],
          description:
            'Email the platform for more information when a seller is flagged',
          docs: 'connect/risk-management/best-practices',
        },
        {
          id: 'connect.emails-to-the-platform.tax-outreach-started-notice',
          name: 'Tax outreach started notice',
          status: 'not_applicable',
          description:
            'Tell the platform when pre-filing tax emails start going to its sellers',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-communication',
        },
      ],
    },
    {
      name: 'Onboarding tracking',
      features: [
        {
          id: 'connect.onboarding-tracking.onboarding-status-in-the-accounts-list',
          name: 'Onboarding status in the accounts list',
          status: 'supported',
          description:
            'See which sellers have not finished onboarding and what each still needs',
          note: 'The list shows a status per account with a Restricted filter; the account page shows what is due',
          docs: 'connect/track-account-onboarding',
        },
        {
          id: 'connect.onboarding-tracking.conversion-metrics',
          name: 'Conversion metrics',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See what share of sellers submit, get enabled and take a first payment or payout in time',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          id: 'connect.onboarding-tracking.onboarding-funnel-chart',
          name: 'Onboarding funnel chart',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how many sellers reach each stage of onboarding and how many drop off',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          id: 'connect.onboarding-tracking.drop-off-by-onboarding-step',
          name: 'Drop-off by onboarding step',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'See which page of the form loses sellers',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          id: 'connect.onboarding-tracking.insight-filters',
          name: 'Insight filters',
          status: 'missing',
          needs: ['reports-analytics', 'search-filters'],
          description:
            'Narrow the funnel by date, country, business type and kind of onboarding',
          docs: 'connect/dashboard/onboarding-insights',
        },
      ],
    },
    {
      name: 'Platform Dashboard: overview and compliance',
      features: [
        {
          id: 'connect.platform-dashboard-overview-and.volume-charts',
          name: 'Volume charts',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Chart the payment volume sellers processed and the volume transferred to them',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-overview-and.performance-metrics',
          name: 'Performance metrics',
          status: 'missing',
          needs: ['reports-analytics', 'connect-money'],
          description: 'See monthly revenue, margin and take rate',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-overview-and.account-growth',
          name: 'Account growth',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Chart new accounts over time beside the top sellers and biggest movers',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-overview-and.platform-tasks',
          name: 'Platform tasks',
          status: 'missing',
          description:
            'See cards for things the platform itself has to complete',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-overview-and.opportunities',
          name: 'Opportunities',
          status: 'missing',
          description:
            'See suggestions of products the platform could offer its sellers',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-overview-and.requirement-updates-section',
          name: 'Requirement updates section',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Read a write-up of each upcoming rule change with the accounts it affects',
          docs: 'connect/dashboard/review-compliance-information',
        },
        {
          id: 'connect.platform-dashboard-overview-and.account-restrictions-section',
          name: 'Account restrictions section',
          status: 'missing',
          needs: ['connect-seller', 'reports-analytics'],
          description:
            'See the restricted and soon-to-be-restricted accounts holding the largest balances',
          docs: 'connect/dashboard/review-compliance-information',
        },
        {
          id: 'connect.platform-dashboard-overview-and.top-requirements-section',
          name: 'Top requirements section',
          status: 'missing',
          needs: ['connect-seller', 'reports-analytics'],
          description:
            'See restrictions broken down by the requirement behind them',
          docs: 'connect/dashboard/review-compliance-information',
        },
        {
          id: 'connect.platform-dashboard-overview-and.collected-fees-view',
          name: 'Collected fees view',
          status: 'missing',
          needs: ['connect-money'],
          description: 'See every platform fee collected and refund one',
          note: 'No platform fee is taken on payments',
          docs: 'connect/saas/tasks/app-fees',
        },
        {
          id: 'connect.platform-dashboard-overview-and.disputes-across-sellers',
          name: 'Disputes across sellers',
          status: 'not_applicable',
          description:
            'See disputes against the platform and its sellers in one place',
          note: 'Card disputes',
          docs: 'connect/disputes',
        },
        {
          id: 'connect.platform-dashboard-overview-and.consolidated-reporting',
          name: 'Consolidated reporting',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run reports and queries across all the accounts the platform controls',
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
      ],
    },
    {
      name: 'Embedded components: setup',
      features: [
        {
          id: 'connect.embedded-components-setup.delegated-sessions',
          name: 'Delegated sessions',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            "Open a short-lived session for one seller so components on the platform's site act as them",
          note: 'There are no embedded components',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.appearance-options',
          name: 'Appearance options',
          status: 'missing',
          needs: ['embedded-ui', 'branding'],
          description:
            "Match components to the platform's site with colours, fonts, spacing and corners",
          docs: 'connect/embedded-appearance-options',
        },
        {
          id: 'connect.embedded-components-setup.theme-playground',
          name: 'Theme playground',
          status: 'missing',
          needs: ['embedded-ui', 'branding'],
          description:
            'Try appearance values on a docs page and copy the snippet',
          docs: 'connect/customize-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.design-kit',
          name: 'Design kit',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Mock up pages with a design file of every component',
          docs: 'connect/embedded-appearance-options',
        },
        {
          id: 'connect.embedded-components-setup.dark-mode',
          name: 'Dark mode',
          status: 'missing',
          needs: ['embedded-ui', 'branding'],
          description:
            "Switch components to dark values when the platform's site does",
          docs: 'connect/embedded-appearance-support-dark-mode',
        },
        {
          id: 'connect.embedded-components-setup.change-appearance-and-language-at-runtime',
          name: 'Change appearance and language at runtime',
          status: 'missing',
          needs: ['embedded-ui', 'branding', 'localisation'],
          description:
            'Change appearance and locale without reloading the page',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.localisation',
          name: 'Localisation',
          status: 'missing',
          needs: ['embedded-ui', 'localisation'],
          description: "Render components in the site's language",
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.show-object-ids',
          name: 'Show object IDs',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Show the IDs of payments and other objects inside components',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.seller-authentication-popup',
          name: 'Seller authentication popup',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Make the seller sign in through a popup before sensitive changes',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.log-out',
          name: 'Log out',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            "End the seller's session in every component when they log out of the platform",
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.loading-and-error-hooks',
          name: 'Loading and error hooks',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Know when a component starts to show or fails to load',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.mobile-sdks',
          name: 'Mobile SDKs',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Use onboarding, payments and payouts components in iOS, Android and React Native apps',
          docs: 'connect/supported-embedded-components',
        },
        {
          id: 'connect.embedded-components-setup.site-links',
          name: 'Site links',
          status: 'missing',
          needs: ['embedded-ui', 'email'],
          description:
            "Register where each component lives on the platform's site so emails can link there",
          docs: 'connect/embedded-comms',
        },
        {
          id: 'connect.embedded-components-setup.required-set-for-a-fully-embedded-platform',
          name: 'Required set for a fully embedded platform',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Run sellers with no hosted dashboard on a required set of components',
          docs: 'connect/build-full-embedded-integration',
        },
      ],
    },
    {
      name: 'Embedded components',
      features: [
        {
          id: 'connect.embedded-components.account-onboarding',
          name: 'Account onboarding',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller'],
          description:
            "Run the onboarding form inside the platform's site, with options for what it collects",
          note: 'Onboarding is a hosted page only',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          id: 'connect.embedded-components.account-management',
          name: 'Account management',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller'],
          description:
            "Let the seller view and edit their details and payout accounts inside the platform's site",
          docs: 'connect/supported-embedded-components/account-management',
        },
        {
          id: 'connect.embedded-components.notification-banner',
          name: 'Notification banner',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller'],
          description:
            "Show a banner on the platform's site only when the seller owes something, with a way to do it",
          docs: 'connect/supported-embedded-components/notification-banner',
        },
        {
          id: 'connect.embedded-components.payments',
          name: 'Payments',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller', 'refunds'],
          description:
            "Show a filterable list of the seller's payments, with details, refunds and export",
          docs: 'connect/supported-embedded-components/payments',
        },
        {
          id: 'connect.embedded-components.payment-details',
          name: 'Payment details',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller'],
          description:
            "Show the detail of one payment from the platform's own list",
          docs: 'connect/supported-embedded-components/payment-details',
        },
        {
          id: 'connect.embedded-components.disputes-for-a-payment',
          name: 'Disputes for a payment',
          status: 'not_applicable',
          description:
            'Show the disputes on one payment and let the seller respond',
          note: 'Card disputes',
          docs: 'connect/supported-embedded-components/disputes-for-a-payment',
        },
        {
          id: 'connect.embedded-components.disputes-list',
          name: 'Disputes list',
          status: 'not_applicable',
          description: "List all of a seller's disputes with ways to respond",
          note: 'Card disputes',
          docs: 'connect/supported-embedded-components/disputes-list',
        },
        {
          id: 'connect.embedded-components.payment-method-settings',
          name: 'Payment method settings',
          status: 'not_applicable',
          description: 'Let the seller choose which payment methods to offer',
          note: 'USDC is the only payment method',
          docs: 'connect/supported-embedded-components/payment-method-settings',
        },
        {
          id: 'connect.embedded-components.payouts',
          name: 'Payouts',
          status: 'missing',
          needs: ['embedded-ui', 'payouts-automation'],
          description:
            'Show balance, schedule and payouts, and let the seller pay out or change the schedule',
          docs: 'connect/supported-embedded-components/payouts',
        },
        {
          id: 'connect.embedded-components.balances',
          name: 'Balances',
          status: 'missing',
          needs: ['embedded-ui', 'payouts-automation'],
          description:
            'Show the balance summary and next payout on their own, with the payout actions',
          docs: 'connect/supported-embedded-components/balances',
        },
        {
          id: 'connect.embedded-components.payouts-list',
          name: 'Payouts list',
          status: 'missing',
          needs: ['embedded-ui', 'search-filters'],
          description: 'Show a filterable list of payouts on its own',
          docs: 'connect/supported-embedded-components/payouts-list',
        },
        {
          id: 'connect.embedded-components.payout-details',
          name: 'Payout details',
          status: 'missing',
          needs: ['embedded-ui', 'payouts-automation'],
          description: 'Show the detail of one payout and what made it up',
          docs: 'connect/supported-embedded-components/payout-details',
        },
        {
          id: 'connect.embedded-components.instant-payouts-promotion',
          name: 'Instant payouts promotion',
          status: 'not_applicable',
          description: 'Show a tile offering the seller an instant payout',
          note: 'Card and bank rails',
          docs: 'connect/supported-embedded-components/instant-payouts-promotion',
        },
        {
          id: 'connect.embedded-components.documents',
          name: 'Documents',
          status: 'missing',
          needs: ['embedded-ui', 'pdf', 'tax'],
          description:
            'List documents the seller can download, such as tax invoices',
          docs: 'connect/supported-embedded-components/documents',
        },
        {
          id: 'connect.embedded-components.balance-report',
          name: 'Balance report',
          status: 'missing',
          needs: ['embedded-ui', 'reports-analytics'],
          description:
            'Let the seller reconcile their balance over a period, with downloads',
          docs: 'connect/supported-embedded-components/balance-report',
        },
        {
          id: 'connect.embedded-components.payout-reconciliation-report',
          name: 'Payout reconciliation report',
          status: 'missing',
          needs: ['embedded-ui', 'reports-analytics', 'payouts-automation'],
          description:
            'Let the seller match each automatic payout to the transactions it settled',
          docs: 'connect/supported-embedded-components/payout-reconciliation-report',
        },
        {
          id: 'connect.embedded-components.reporting-chart',
          name: 'Reporting chart',
          status: 'missing',
          needs: ['embedded-ui', 'reports-analytics'],
          description:
            'Show a chart such as net or gross volume for an interval',
          docs: 'connect/supported-embedded-components/reporting-chart',
        },
        {
          id: 'connect.embedded-components.tax-settings',
          name: 'Tax settings',
          status: 'missing',
          needs: ['embedded-ui', 'tax'],
          description:
            'Let the seller set a head office address and default tax code',
          docs: 'connect/supported-embedded-components/tax-settings',
        },
        {
          id: 'connect.embedded-components.tax-registrations',
          name: 'Tax registrations',
          status: 'missing',
          needs: ['embedded-ui', 'tax'],
          description:
            'Let the seller add or end the tax registrations that decide where tax applies',
          docs: 'connect/supported-embedded-components/tax-registrations',
        },
        {
          id: 'connect.embedded-components.tax-threshold-monitoring',
          name: 'Tax threshold monitoring',
          status: 'missing',
          needs: ['embedded-ui', 'tax'],
          description:
            'Show the seller their sales by tax location against registration thresholds',
          docs: 'connect/supported-embedded-components/tax-threshold-monitoring',
        },
        {
          id: 'connect.embedded-components.export-tax-transactions',
          name: 'Export tax transactions',
          status: 'missing',
          needs: ['embedded-ui', 'tax', 'reports-analytics'],
          description: 'Let the seller download a tax summary for a date range',
          docs: 'connect/supported-embedded-components/export-tax-transactions',
        },
        {
          id: 'connect.embedded-components.product-tax-code-selector',
          name: 'Product tax code selector',
          status: 'missing',
          needs: ['embedded-ui', 'tax'],
          description: 'Let the seller pick a tax category for a product',
          docs: 'connect/supported-embedded-components/product-tax-code-selector',
        },
        {
          id: 'connect.embedded-components.capital-financing-promotion',
          name: 'Capital financing promotion',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Show an eligible seller a financing offer and start the application',
          docs: 'connect/supported-embedded-components/capital-financing-promotion',
        },
        {
          id: 'connect.embedded-components.capital-financing-application',
          name: 'Capital financing application',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Let the seller choose terms and apply for financing',
          docs: 'connect/supported-embedded-components/capital-financing-application',
        },
        {
          id: 'connect.embedded-components.capital-financing',
          name: 'Capital financing',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Let the seller follow repayment of their financing',
          docs: 'connect/supported-embedded-components/capital-financing',
        },
        {
          id: 'connect.embedded-components.capital-financing-manual-payment',
          name: 'Capital financing manual payment',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Let the seller make an extra repayment',
          docs: 'connect/supported-embedded-components/capital-financing-manual-payment',
        },
        {
          id: 'connect.embedded-components.business-profile-management',
          name: 'Business profile management',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller'],
          description:
            'Let the seller create or edit a public business profile',
          docs: 'connect/supported-embedded-components/business-profile-management',
        },
        {
          id: 'connect.embedded-components.agentic-commerce-settings',
          name: 'Agentic commerce settings',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Let the seller turn on selling through AI agents',
          docs: 'connect/saas/tasks/enable-in-context-selling-on-ai-agents',
        },
        {
          id: 'connect.embedded-components.terminal-hardware-shop',
          name: 'Terminal hardware shop',
          status: 'not_applicable',
          description: 'Let the seller browse and order card readers',
          note: 'Card readers',
          docs: 'connect/supported-embedded-components/terminal-hardware-shop',
        },
        {
          id: 'connect.embedded-components.terminal-hardware-orders',
          name: 'Terminal hardware orders',
          status: 'not_applicable',
          description: 'Let the seller track reader orders and start returns',
          note: 'Card readers',
          docs: 'connect/supported-embedded-components/terminal-hardware-orders',
        },
        {
          id: 'connect.embedded-components.financial-account',
          name: 'Financial account',
          status: 'not_applicable',
          description:
            'Show a stored-value account and let the seller move money',
          note: 'Bank-like accounts',
          docs: 'connect/supported-embedded-components/financial-account',
        },
        {
          id: 'connect.embedded-components.financial-account-transactions',
          name: 'Financial account transactions',
          status: 'not_applicable',
          description: 'List the transactions on a financial account',
          note: 'Bank-like accounts',
          docs: 'connect/supported-embedded-components/financial-account-transactions',
        },
        {
          id: 'connect.embedded-components.financial-account-rewards',
          name: 'Financial account rewards',
          status: 'not_applicable',
          description: 'Show the rewards earned on a financial account',
          note: 'Bank-like accounts',
          docs: 'connect/supported-embedded-components/financial-account-rewards',
        },
        {
          id: 'connect.embedded-components.issuing-card',
          name: 'Issuing card',
          status: 'not_applicable',
          description: 'Show one issued card with its limits and number',
          note: 'Card issuing',
          docs: 'connect/supported-embedded-components/issuing-card',
        },
        {
          id: 'connect.embedded-components.issuing-cards-list',
          name: 'Issuing cards list',
          status: 'not_applicable',
          description: 'List the cards issued to a seller',
          note: 'Card issuing',
          docs: 'connect/supported-embedded-components/issuing-cards-list',
        },
        {
          id: 'connect.embedded-components.app-install',
          name: 'App install',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Let the seller install an approved third-party app',
          docs: 'connect/supported-embedded-components/app-install',
        },
        {
          id: 'connect.embedded-components.app-viewport',
          name: 'App viewport',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Show a view from an installed third-party app',
          docs: 'connect/supported-embedded-components/app-viewport',
        },
        {
          id: 'connect.embedded-components.network-cost-passthrough-report',
          name: 'Network cost passthrough report',
          status: 'not_applicable',
          description:
            'Show the seller the card-network costs passed on to them',
          note: 'Card network costs',
          docs: 'connect/supported-embedded-components/network-cost-passthrough-report',
        },
      ],
    },
    {
      name: 'Full Dashboard for sellers',
      features: [
        {
          id: 'connect.full-dashboard-for-sellers.full-hosted-dashboard',
          name: 'Full hosted dashboard',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Give sellers with their own login the whole dashboard: payments, customers, balances and settings',
          note: 'The API takes a "full" dashboard type, but the pages behind it work for the platform only',
          docs: 'connect/stripe-dashboard',
        },
        {
          id: 'connect.full-dashboard-for-sellers.developer-tools-and-team-roles',
          name: 'Developer tools and team roles',
          status: 'missing',
          needs: ['connect-seller', 'developer-tools', 'team-access'],
          description:
            'Let these sellers manage their own API keys, webhooks and team members',
          note: 'API keys and webhook endpoints are for the platform only',
          docs: 'connect/saas/tasks/dashboard',
        },
        {
          id: 'connect.full-dashboard-for-sellers.account-status-page',
          name: 'Account status page',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Show the seller every task needed to keep the account open on one page',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          id: 'connect.full-dashboard-for-sellers.co-branding',
          name: 'Co-branding',
          status: 'missing',
          needs: ['branding', 'connect-seller'],
          description:
            "Show the platform's icon and colour inside the seller's own dashboard",
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
        {
          id: 'connect.full-dashboard-for-sellers.third-party-extension-access',
          name: 'Third-party extension access',
          status: 'missing',
          description:
            'Decide whether sellers may install extensions and with what access',
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
        {
          id: 'connect.full-dashboard-for-sellers.payout-schedule-control',
          name: 'Payout schedule control',
          status: 'missing',
          needs: ['payouts-automation', 'connect-seller'],
          description:
            'Decide whether sellers may change their own payout schedule',
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
        {
          id: 'connect.full-dashboard-for-sellers.sellers-manage-their-own-payment-methods',
          name: 'Sellers manage their own payment methods',
          status: 'not_applicable',
          description:
            'Let the seller turn payment methods on or off in their settings',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          id: 'connect.full-dashboard-for-sellers.risk-notices-in-the-dashboard',
          name: 'Risk notices in the dashboard',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Tell the seller of a risk intervention on their home page and let them respond',
          docs: 'connect/risk-management/managed-risk',
        },
      ],
    },
    {
      name: 'Integration planning',
      features: [
        {
          id: 'connect.integration-planning.interactive-platform-guide',
          name: 'Interactive platform guide',
          status: 'missing',
          description:
            'Answer a few questions and get a recommended setup with a preview of what sellers see',
          docs: 'connect/interactive-platform-guide',
        },
        {
          id: 'connect.integration-planning.dashboard-choice-per-account',
          name: 'Dashboard choice per account',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Decide whether a seller gets the full dashboard, the light one or none',
          note: 'Accounts made in the dashboard always get the Express-style one; another type can only be set through the API',
          docs: 'connect/accounts-v2/connected-account-configuration',
        },
        {
          id: 'connect.integration-planning.responsibility-settings',
          name: 'Responsibility settings',
          status: 'missing',
          needs: ['connect-seller', 'connect-money'],
          description:
            "Decide who pays fees, who covers a seller's negative balance and who collects verification details",
          note: 'The create dialog shows fixed values: the platform is liable and Zoneless collects requirements',
          docs: 'connect/accounts-v2/connected-account-configuration',
        },
        {
          id: 'connect.integration-planning.platform-profile',
          name: 'Platform profile',
          status: 'missing',
          description:
            "Answer a questionnaire about the platform's business before creating accounts",
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          id: 'connect.integration-planning.express-dashboard-demo',
          name: 'Express Dashboard demo',
          status: 'missing',
          description:
            'Click through a demo of what a seller sees before building',
          docs: 'connect/express-dashboard',
        },
        {
          id: 'connect.integration-planning.embedded-components-demo-site',
          name: 'Embedded components demo site',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'See a sample platform with the components working together',
          docs: 'connect/build-full-embedded-integration',
        },
      ],
    },
    {
      name: 'Support',
      features: [
        {
          id: 'connect.support.hosted-support-site-for-embedded-sellers',
          name: 'Hosted support site for embedded sellers',
          status: 'missing',
          description:
            'Give sellers with no hosted dashboard a self-serve help site',
          docs: 'connect/embedded-support',
        },
        {
          id: 'connect.support.chat-and-email-support-for-sellers',
          name: 'Chat and email support for sellers',
          status: 'missing',
          description:
            'Let a signed-in seller chat with or email a support team',
          docs: 'connect/embedded-support',
        },
        {
          id: 'connect.support.contact-support-links-in-components',
          name: 'Contact support links in components',
          status: 'missing',
          needs: ['connect-seller', 'embedded-ui'],
          description:
            'Carry a link to support in onboarding, account management and the banner',
          note: 'Onboarding says to contact the platform, with no link',
          docs: 'connect/embedded-support',
        },
        {
          id: 'connect.support.express-support-site',
          name: 'Express support site',
          status: 'missing',
          description:
            'Point Express sellers to a help page that routes them to a specialist team',
          docs: 'connect/express-dashboard-taxes',
        },
      ],
    },
    {
      name: 'Platform reports',
      features: [
        {
          id: 'connect.platform-reports.margin-reports',
          name: 'Margin reports',
          status: 'missing',
          needs: ['reports-analytics', 'connect-money'],
          description:
            'Download monthly volume, revenue and fees in total, per seller and per transaction',
          docs: 'connect/margin-reports',
        },
        {
          id: 'connect.platform-reports.platform-earnings-report',
          name: 'Platform earnings report',
          status: 'missing',
          needs: ['reports-analytics', 'connect-money'],
          description:
            'Download a monthly report of volume, revenue and fees across every seller',
          docs: 'connect/platform-earnings-report',
        },
        {
          id: 'connect.platform-reports.fees-report',
          name: 'Fees report',
          status: 'missing',
          needs: ['reports-analytics', 'connect-money'],
          description:
            'See every fee charged to the platform and every fee it collected, item by item',
          docs: 'connect/direct-charge-buy-rate-reporting-overview',
        },
        {
          id: 'connect.platform-reports.report-access-by-role',
          name: 'Report access by role',
          status: 'missing',
          needs: ['team-access', 'reports-analytics'],
          description:
            'Open these reports with an administrator, analyst or view-only role',
          docs: 'connect/margin-reports',
        },
      ],
    },
    {
      name: 'Payment method settings',
      features: [
        {
          id: 'connect.payment-method-settings.default-payment-methods-for-sellers',
          name: 'Default payment methods for sellers',
          status: 'not_applicable',
          description:
            'Set each payment method on, off or blocked by default for sellers',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          id: 'connect.payment-method-settings.several-payment-method-configurations',
          name: 'Several payment method configurations',
          status: 'not_applicable',
          description:
            'Keep named sets of payment methods for different kinds of sale',
          note: 'USDC is the only payment method',
          docs: 'connect/multiple-payment-method-configurations',
        },
        {
          id: 'connect.payment-method-settings.let-sellers-customise',
          name: 'Let sellers customise',
          status: 'not_applicable',
          description: 'Let sellers turn methods on or off themselves',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          id: 'connect.payment-method-settings.eligibility-list',
          name: 'Eligibility list',
          status: 'not_applicable',
          description:
            'See which sellers can and cannot use a payment method, and why',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
      ],
    },
    {
      name: 'Platform Dashboard: growth tools',
      features: [
        {
          id: 'connect.platform-dashboard-growth-tools.margin-recommendations',
          name: 'Margin recommendations',
          status: 'not_applicable',
          description:
            "Get a monthly ranked list of ways to raise the platform's margin",
          note: 'Card and payment-method costs',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-growth-tools.expansion-recommendations',
          name: 'Expansion recommendations',
          status: 'not_applicable',
          description:
            'See how many sellers have not adopted a payment method and what it would add',
          note: 'More payment methods',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-growth-tools.pricing-recommendations-and-simulation',
          name: 'Pricing recommendations and simulation',
          status: 'missing',
          needs: ['connect-money', 'reports-analytics'],
          description:
            'Find segments that earn nothing, compare with peers and try a new price on past volume',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-growth-tools.integration-recommendations',
          name: 'Integration recommendations',
          status: 'missing',
          needs: ['connect-money', 'reports-analytics', 'refunds'],
          description:
            'See fees the platform failed to keep on refunds and transfers it did not reverse',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-growth-tools.promotional-pricing-campaigns',
          name: 'Promotional pricing campaigns',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Schedule lower fees for chosen sellers for a limited time',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-growth-tools.campaign-account-selection-and-validation',
          name: 'Campaign account selection and validation',
          status: 'missing',
          needs: ['connect-money'],
          description:
            "Choose a campaign's accounts from a group or CSV and see which were enrolled",
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          id: 'connect.platform-dashboard-growth-tools.cancel-a-campaign-and-campaign-statuses',
          name: 'Cancel a campaign and campaign statuses',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Follow a campaign from draft to completed and cancel it',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
      ],
    },
    {
      name: 'Platform pricing tools',
      features: [
        {
          id: 'connect.platform-pricing-tools.pricing-scheme-editor',
          name: 'Pricing scheme editor',
          status: 'missing',
          needs: ['connect-money'],
          description:
            "Write rules, without code, that set the platform's fee from properties of a payment",
          note: 'No platform fee is taken on payments',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          id: 'connect.platform-pricing-tools.fallback-rule-and-fee-modifier',
          name: 'Fallback rule and fee modifier',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Apply a catch-all fee when no rule matches and adjust the result by a percentage',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          id: 'connect.platform-pricing-tools.enable-now-schedule-or-save-disabled',
          name: 'Enable now, schedule or save disabled',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Start a scheme at once, at a set time, or save it without applying',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          id: 'connect.platform-pricing-tools.per-account-override',
          name: 'Per-account override',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Give one seller its own pricing from their page and revert it later',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          id: 'connect.platform-pricing-tools.pricing-groups',
          name: 'Pricing groups',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Put sellers into named groups that each have their own pricing',
          docs: 'connect/platform-pricing-tools/pricing-groups',
        },
        {
          id: 'connect.platform-pricing-tools.add-accounts-to-a-group-by-csv',
          name: 'Add accounts to a group by CSV',
          status: 'missing',
          needs: ['connect-money'],
          description: 'Upload a file that maps accounts to pricing groups',
          docs: 'connect/platform-pricing-tools/pricing-groups',
        },
        {
          id: 'connect.platform-pricing-tools.several-schemes-per-product',
          name: 'Several schemes per product',
          status: 'missing',
          needs: ['connect-money'],
          description: 'Keep many schemes with one active per seller',
          docs: 'connect/platform-pricing-tools/pricing-groups',
        },
        {
          id: 'connect.platform-pricing-tools.export-schemes',
          name: 'Export schemes',
          status: 'missing',
          needs: ['connect-money', 'reports-analytics'],
          description: 'Download a scheme or override as a CSV',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          id: 'connect.platform-pricing-tools.test-against-past-payments',
          name: 'Test against past payments',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Compare the fee on past payments before and after a change',
          docs: 'connect/platform-pricing-tools/testing',
        },
        {
          id: 'connect.platform-pricing-tools.sandbox-copy-of-pricing',
          name: 'Sandbox copy of pricing',
          status: 'missing',
          needs: ['connect-money', 'developer-tools'],
          description:
            'Try pricing changes in a sandbox that copies the live setup',
          docs: 'connect/platform-pricing-tools/testing',
        },
        {
          id: 'connect.platform-pricing-tools.card-specific-rule-conditions',
          name: 'Card-specific rule conditions',
          status: 'not_applicable',
          description:
            'Make a rule depend on card brand, funding type or region',
          note: 'Cards only',
          docs: 'connect/platform-pricing-tools/card-product-codes',
        },
        {
          id: 'connect.platform-pricing-tools.cost-passthrough',
          name: 'Cost passthrough',
          status: 'missing',
          needs: ['connect-money'],
          description:
            'Charge sellers what the platform is charged for chosen costs',
          docs: 'connect/cost-passthrough',
        },
        {
          id: 'connect.platform-pricing-tools.card-network-cost-passthrough',
          name: 'Card network cost passthrough',
          status: 'not_applicable',
          description:
            'Switch a seller to pricing that passes card-network costs through',
          note: 'Cards only',
          docs: 'connect/network-cost-passthrough-platforms',
        },
        {
          id: 'connect.platform-pricing-tools.automatic-dispute-fee-passthrough',
          name: 'Automatic dispute fee passthrough',
          status: 'not_applicable',
          description:
            'Pass on or mark up the fee for automated dispute responses',
          note: 'Card disputes',
          docs: 'connect/smart-disputes-fee-passthrough',
        },
        {
          id: 'connect.platform-pricing-tools.monthly-fee-billing-for-a-seller',
          name: 'Monthly fee billing for a seller',
          status: 'missing',
          needs: ['connect-money'],
          description:
            "Bill a seller's fees at month end instead of taking them from each payment",
          docs: 'connect/saas/tasks/app-fees',
        },
        {
          id: 'connect.platform-pricing-tools.platform-funded-discounts',
          name: 'Platform-funded discounts',
          status: 'missing',
          needs: ['connect-money'],
          description: 'Fund a monthly rebate for a chosen seller',
          docs: 'connect/platform-funded-discounts',
        },
      ],
    },
    {
      name: 'Tax reporting (non-US)',
      features: [
        {
          id: 'connect.tax-reporting-non-us.seller-information-collection',
          name: 'Seller information collection',
          status: 'missing',
          needs: ['tax', 'connect-seller'],
          description:
            'Have sellers in the EU, UK, Canada, Australia and New Zealand give the tax details reporting rules need',
          docs: 'connect/platform-tax-reporting',
        },
        {
          id: 'connect.tax-reporting-non-us.seller-reporting-dashboard',
          name: 'Seller reporting dashboard',
          status: 'missing',
          needs: ['tax', 'reports-analytics'],
          description:
            'See sellers per jurisdiction with their filing status and tax numbers',
          docs: 'connect/platform-tax-reporting/dashboard',
        },
        {
          id: 'connect.tax-reporting-non-us.import-and-edit-by-csv',
          name: 'Import and edit by CSV',
          status: 'missing',
          needs: ['tax'],
          description:
            'Fill gaps in seller tax data by exporting and re-importing a CSV',
          docs: 'connect/platform-tax-reporting/modify',
        },
        {
          id: 'connect.tax-reporting-non-us.needs-attention-reasons',
          name: 'Needs attention reasons',
          status: 'missing',
          needs: ['tax'],
          description:
            'See which sellers over the threshold have missing or malformed data, and why',
          docs: 'connect/platform-tax-reporting/missing-information',
        },
        {
          id: 'connect.tax-reporting-non-us.generate-a-report',
          name: 'Generate a report',
          status: 'missing',
          needs: ['tax', 'reports-analytics'],
          description:
            'Build the report file for a tax authority from all sellers that are ready',
          docs: 'connect/platform-tax-reporting/generate-reports',
        },
      ],
    },
    {
      name: 'Tax forms (US 1099)',
      features: [
        {
          id: 'connect.tax-forms-us-1099.tax-reporting-dashboard',
          name: 'Tax reporting dashboard',
          status: 'not_applicable',
          description:
            'Create, edit, file and deliver year-end tax forms for US sellers from one view',
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          id: 'connect.tax-forms-us-1099.setup-wizard',
          name: 'Setup wizard',
          status: 'not_applicable',
          description:
            'Set the default form, how totals are worked out, payer details and delivery',
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          id: 'connect.tax-forms-us-1099.tax-form-settings',
          name: 'Tax form settings',
          status: 'not_applicable',
          description:
            'Change payer details, state registrations and delivery until forms are filed',
          note: 'US tax forms',
          docs: 'connect/tax-form-settings',
        },
        {
          id: 'connect.tax-forms-us-1099.tax-analyst-role',
          name: 'Tax analyst role',
          status: 'not_applicable',
          description:
            'Give a team member the tax features without full administration rights',
          note: 'US tax forms',
          docs: 'connect/tax-form-settings',
        },
        {
          id: 'connect.tax-forms-us-1099.automatic-form-generation',
          name: 'Automatic form generation',
          status: 'not_applicable',
          description:
            'Get a draft form for every seller with transactions in the year',
          note: 'US tax forms',
          docs: 'connect/modify-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.form-filters',
          name: 'Form filters',
          status: 'not_applicable',
          description:
            'Filter forms by type, status, payee, state, volume and more',
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          id: 'connect.tax-forms-us-1099.form-statuses',
          name: 'Form statuses',
          status: 'not_applicable',
          description:
            "See each form's federal, state, delivery and taxpayer-ID status",
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          id: 'connect.tax-forms-us-1099.needs-attention-queue',
          name: 'Needs attention queue',
          status: 'not_applicable',
          description:
            'List forms that must be filed but lack a name, address or valid taxpayer ID',
          note: 'US tax forms',
          docs: 'connect/identify-forms-missing-information',
        },
        {
          id: 'connect.tax-forms-us-1099.grouped-taxpayer-ids',
          name: 'Grouped taxpayer IDs',
          status: 'not_applicable',
          description:
            'Add forms that share a taxpayer ID together against the filing threshold',
          note: 'US tax forms',
          docs: 'connect/file-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.tax-form-editor',
          name: 'Tax form editor',
          status: 'not_applicable',
          description:
            "Edit a form's payee details and totals and download the PDF",
          note: 'US tax forms',
          docs: 'connect/modify-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.csv-export-and-import',
          name: 'CSV export and import',
          status: 'not_applicable',
          description:
            'Export forms to CSV and re-import to update or create them',
          note: 'US tax forms',
          docs: 'connect/modify-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.override-the-filing-requirement',
          name: 'Override the filing requirement',
          status: 'not_applicable',
          description:
            'Force a form to be filed, or not, whatever the threshold says',
          note: 'US tax forms',
          docs: 'connect/file-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.file-forms',
          name: 'File forms',
          status: 'not_applicable',
          description:
            'Submit all ready forms federally and to states with one button',
          note: 'US tax forms',
          docs: 'connect/file-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.state-filing',
          name: 'State filing',
          status: 'not_applicable',
          description:
            'Apply state thresholds automatically and keep state registration IDs',
          note: 'US tax forms',
          docs: 'connect/tax-forms-state-requirements',
        },
        {
          id: 'connect.tax-forms-us-1099.corrections',
          name: 'Corrections',
          status: 'not_applicable',
          description: 'Correct a filed form and keep its earlier versions',
          note: 'US tax forms',
          docs: 'connect/correct-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.split-a-form',
          name: 'Split a form',
          status: 'not_applicable',
          description:
            'Divide one form in two at a date after a change of ownership',
          note: 'US tax forms',
          docs: 'connect/split-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.transaction-log-export',
          name: 'Transaction log export',
          status: 'not_applicable',
          description: "Download the transactions behind a form's total",
          note: 'US tax forms',
          docs: 'connect/calculation-methods',
        },
        {
          id: 'connect.tax-forms-us-1099.tax-year-picker',
          name: 'Tax year picker',
          status: 'not_applicable',
          description:
            "Switch between tax years, with last year's settings carried over",
          note: 'US tax forms',
          docs: 'connect/tax-year-changeover',
        },
        {
          id: 'connect.tax-forms-us-1099.electronic-delivery',
          name: 'Electronic delivery',
          status: 'not_applicable',
          description:
            'Deliver forms to consenting sellers in the dashboard they already use',
          note: 'US tax forms',
          docs: 'connect/deliver-tax-forms',
        },
        {
          id: 'connect.tax-forms-us-1099.postal-delivery-options',
          name: 'Postal delivery options',
          status: 'not_applicable',
          description:
            'Choose whether forms are also sent by post, and to whom',
          note: 'US tax forms',
          docs: 'connect/tax-form-settings',
        },
        {
          id: 'connect.tax-forms-us-1099.automatic-outreach-to-sellers',
          name: 'Automatic outreach to sellers',
          status: 'not_applicable',
          description:
            'Email sellers before filing to confirm tax details and consent',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          id: 'connect.tax-forms-us-1099.outreach-status-and-resend',
          name: 'Outreach status and resend',
          status: 'not_applicable',
          description:
            "See whether each seller's confirmation email went out and send it again",
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-faqs',
        },
        {
          id: 'connect.tax-forms-us-1099.account-claim-flow',
          name: 'Account claim flow',
          status: 'not_applicable',
          description:
            'Let a seller with no dashboard claim one from the tax email',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          id: 'connect.tax-forms-us-1099.seller-confirms-details-and-consents',
          name: 'Seller confirms details and consents',
          status: 'not_applicable',
          description:
            'Let the seller review their tax details and agree to paperless delivery',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          id: 'connect.tax-forms-us-1099.seller-downloads-forms',
          name: 'Seller downloads forms',
          status: 'not_applicable',
          description: 'Let the seller download their form for a chosen year',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          id: 'connect.tax-forms-us-1099.seller-edits-flow-back-to-forms',
          name: 'Seller edits flow back to forms',
          status: 'not_applicable',
          description:
            'Update draft forms when a seller changes their identity details',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          id: 'connect.tax-forms-us-1099.sandbox-filing',
          name: 'Sandbox filing',
          status: 'not_applicable',
          description: 'File forms in a sandbox at any time of year',
          note: 'US tax forms',
          docs: 'connect/test-tax-reporting',
        },
        {
          id: 'connect.tax-forms-us-1099.support-templates',
          name: 'Support templates',
          status: 'not_applicable',
          description:
            'Use ready-made emails, a timeline and a seller FAQ for tax season',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-communication',
        },
      ],
    },
    {
      name: 'W-8 and W-9 collection',
      features: [
        {
          id: 'connect.w-8-and-w-9-collection.enable-collection',
          name: 'Enable collection',
          status: 'not_applicable',
          description:
            'Turn on the collection of tax certification forms through a wizard',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          id: 'connect.w-8-and-w-9-collection.enforcement-settings',
          name: 'Enforcement settings',
          status: 'not_applicable',
          description:
            'Pause payouts or payments when a seller does not submit a form',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          id: 'connect.w-8-and-w-9-collection.form-requirements',
          name: 'Form requirements',
          status: 'not_applicable',
          description:
            'Choose which form sellers must use and what they may claim',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          id: 'connect.w-8-and-w-9-collection.request-forms-from-existing-accounts',
          name: 'Request forms from existing accounts',
          status: 'not_applicable',
          description: 'Send requests to selected accounts or to a CSV of them',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          id: 'connect.w-8-and-w-9-collection.request-status-page',
          name: 'Request status page',
          status: 'not_applicable',
          description:
            'See accounts by the status of their request, with filters',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          id: 'connect.w-8-and-w-9-collection.view-a-seller-s-form',
          name: "View a seller's form",
          status: 'not_applicable',
          description: 'Open a form to see its status, dates and any issues',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          id: 'connect.w-8-and-w-9-collection.withdraw-requests',
          name: 'Withdraw requests',
          status: 'not_applicable',
          description: 'Withdraw open requests for chosen accounts',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          id: 'connect.w-8-and-w-9-collection.download-and-export-forms',
          name: 'Download and export forms',
          status: 'not_applicable',
          description: 'Download a signed form or export all of them',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          id: 'connect.w-8-and-w-9-collection.seller-completes-and-signs',
          name: 'Seller completes and signs',
          status: 'not_applicable',
          description:
            'Have the seller review a prefilled form and sign it electronically',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
        {
          id: 'connect.w-8-and-w-9-collection.verification-and-resubmission',
          name: 'Verification and resubmission',
          status: 'not_applicable',
          description:
            'Accept a form only when name and taxpayer ID match official records',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
      ],
    },
  ],
};
