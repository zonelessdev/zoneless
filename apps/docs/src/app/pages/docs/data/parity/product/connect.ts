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
          name: 'Hosted onboarding form',
          status: 'supported',
          description:
            'Send a seller to a hosted form that collects their business and identity details',
          note: 'An account link opens three steps: details, payout wallet, then review and agree',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Prefill and confirm',
          status: 'supported',
          description:
            'Show the seller what the platform already knows about them so they can confirm or correct it',
          note: 'Details set through the API are filled into the form and shown again on the review step',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Up-front or incremental collection',
          status: 'partial',
          description:
            'Choose between asking for everything at signup and asking for more only as the seller earns more',
          note: 'An identity document is asked for only past a payout volume the platform sets; the form itself has no such option',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Collect future requirements early',
          status: 'missing',
          description:
            'Ask now for details that an announced rule change will require later',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Save for later and return',
          status: 'supported',
          description:
            'Let a seller stop part-way, go back to the platform and pick up again later',
          note: 'Each step saves; "Return to platform" goes to the return URL and a new link resumes at the first unfinished step',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Expired or reused link handling',
          status: 'partial',
          description:
            'Send a seller whose link is stale to a platform page that gives them a new one',
          note: 'Links are single use and last an hour, but a stale one shows a "no longer valid" page; the refresh URL is stored, not used',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Seller-initiated updates',
          status: 'partial',
          description:
            'Open a hosted form of the details already given so the seller can change them',
          note: 'An account_update link opens the same flow, which ends at once for an onboarded seller; edits are made in Express Settings',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Re-entry for new requirements',
          status: 'partial',
          description:
            'Send the seller back to the same form to give only what has newly become due',
          note: 'A new link resumes unfinished steps; an identity document that falls due is handled in Express Settings, not the form',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Document upload and live validation',
          status: 'partial',
          description:
            'Take documents in the form and check what the seller types as they go',
          note: "Fields are checked as entered and against requirement errors; documents go to the identity provider's page, not the form",
          docs: 'connect/onboarding',
        },
        {
          name: 'Localised form',
          status: 'missing',
          description:
            "Show the form in the seller's language with the fields their country needs",
          note: 'English only, same fields for every country',
          docs: 'connect/onboarding',
        },
        {
          name: 'Country choice during onboarding',
          status: 'missing',
          description:
            'Let the seller pick their country from a list the platform allows',
          note: 'The platform sets the country when it creates the account',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Service agreement acceptance',
          status: 'partial',
          description:
            'Present the right agreement to the seller and record that they accepted it',
          note: '"Agree and submit" records date, IP and browser beside links to the platform\'s terms; there is one agreement type',
          docs: 'connect/service-agreement-types',
        },
        {
          name: 'Seller login during onboarding',
          status: 'missing',
          description:
            'Have the seller set up a login so only they can come back and change their details',
          note: 'The one-time link is the only credential',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          name: 'Networked onboarding',
          status: 'missing',
          description:
            "Let a seller verified elsewhere reuse that business's details instead of typing them again",
          docs: 'connect/networked-onboarding',
        },
        {
          name: 'Synchronised details on networked accounts',
          status: 'missing',
          description:
            'Keep accounts of the same legal entity in step when one of them changes its details',
          docs: 'connect/networked-onboarding',
        },
        {
          name: 'OAuth connection for existing accounts',
          status: 'missing',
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
          name: 'Business type step',
          status: 'partial',
          description:
            'Ask whether the seller is an individual, a company, a non-profit or a government body',
          note: 'Individual or company, which adds a legal business name; no non-profit or government types',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Business details steps',
          status: 'partial',
          description:
            'Collect the details of the business and anything extra its country requires',
          note: 'Legal business name only; no business address, tax ID, website or industry',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Representative details',
          status: 'supported',
          description:
            'Collect the identity details of the person opening the account',
          note: 'Legal name, email, date of birth, home address and phone',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Owners, directors and executives',
          status: 'missing',
          description:
            'List the people who own or run a company and confirm the list is right',
          note: 'One person per account',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Identity document and selfie check',
          status: 'partial',
          description:
            'Have a person photograph a government ID, and themselves if asked',
          note: "Done on a third-party provider's page (Didit), opened from Express Settings or a link the platform sends; not in onboarding",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Business and ownership documents',
          status: 'partial',
          description: 'Take proof that the business exists and of who owns it',
          note: "A company is sent to the provider's business check when the platform sets one up; nothing is uploaded to Zoneless",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Proof of authority and delegated authoriser',
          status: 'missing',
          description:
            'Prove the person may open the account, or have someone with that authority approve it',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Legal guardian consent',
          status: 'missing',
          description:
            "Collect a guardian's consent when a minor opens an account",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Public and support details',
          status: 'missing',
          description:
            "Set the name and support contact that the seller's customers will see",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Payout account step',
          status: 'supported',
          description: 'Have the seller say where their payouts should go',
          note: 'Step two takes the Solana wallet address that USDC payouts are sent to',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Bank account ownership documents',
          status: 'not_applicable',
          description:
            'Take documents proving the payout bank account belongs to the business',
          note: 'Bank accounts only',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Crypto terms of service steps',
          status: 'partial',
          description:
            'Have the seller accept separate terms for each crypto product they will use',
          note: "One agreement at submit, linking the platform's own terms; no separate terms per product",
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Risk questions during onboarding',
          status: 'missing',
          description:
            'Walk a seller with an open risk review through resolving it before anything else',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Tax certification step',
          status: 'not_applicable',
          description:
            'Collect and sign a W-8 or W-9 as one of the onboarding steps',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
        {
          name: 'Optional product opt-ins',
          status: 'missing',
          description:
            'Offer the seller extra steps to opt in to tax calculation, climate giving or a fraud plan',
          docs: 'connect/standard-accounts',
        },
        {
          name: 'Platform fee payment method step',
          status: 'not_applicable',
          description:
            "Have the seller add a bank account that the platform's monthly fees are taken from",
          note: 'Bank debits only',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Summary and review',
          status: 'supported',
          description:
            'End on a screen that lists everything entered, with a way to edit each part and the legal links',
          note: 'The review step shows details and wallet with edit panels and the terms and privacy links',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Seller statement text',
          status: 'not_applicable',
          description:
            "Set the text a seller's customers see on their card or bank statement",
          note: 'Card and bank statements',
          docs: 'connect/statement-descriptors',
        },
        {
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
          name: 'Onboarding branding',
          status: 'partial',
          description:
            'Set the name, colour and icon that appear on the hosted onboarding form',
          note: 'Business name and logo URL from Settings show on onboarding; no colour and no separate icon',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Copy platform branding to new accounts',
          status: 'missing',
          description:
            "Apply the platform's branding to every account created from then on",
          docs: 'connect/dashboard',
        },
        {
          name: 'Countries open for onboarding',
          status: 'missing',
          description: 'Choose, country by country, where sellers may sign up',
          docs: 'connect/express-accounts',
        },
        {
          name: 'Default capabilities per country',
          status: 'missing',
          description:
            'Choose which capabilities a new account in each country asks for',
          note: 'Transfers is the only capability and is chosen per account at creation',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Recipient agreement by configuration',
          status: 'missing',
          description:
            'Put sellers who only receive money on a lighter agreement through a setting',
          docs: 'connect/service-agreement-types',
        },
        {
          name: 'Collect extra public details',
          status: 'missing',
          description:
            'Make onboarding always ask for chosen public fields such as a support phone or email',
          docs: 'connect/hosted-onboarding',
        },
        {
          name: 'Networked onboarding switch',
          status: 'missing',
          description:
            'Turn off the reuse of existing business details for new accounts',
          docs: 'connect/networked-onboarding',
        },
        {
          name: 'Payout account collection for platform-managed accounts',
          status: 'missing',
          description:
            'Decide whether hosted onboarding asks for payout details or the platform collects them itself',
          note: 'The wallet step is always shown',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          name: 'Debit cards as payout accounts',
          status: 'not_applicable',
          description:
            'Allow or stop sellers adding a debit card to be paid out to',
          note: 'Cards only',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          name: 'Require a bank account first',
          status: 'not_applicable',
          description:
            'Insist on a bank account before any other payout destination',
          note: 'Bank accounts only',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          name: 'Several payout accounts per currency',
          status: 'missing',
          description:
            'Decide whether a seller may keep more than one payout destination in a currency',
          note: 'The dashboard holds one wallet per seller',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          name: 'Bank account collection method',
          status: 'not_applicable',
          description:
            'Pick between linking a bank by login and typing account numbers',
          note: 'Bank accounts only',
          docs: 'connect/payouts-bank-accounts',
        },
        {
          name: 'Name and date-of-birth matching for document checks',
          status: 'missing',
          description:
            'Opt out of matching the name and birth date given against the uploaded ID',
          docs: 'connect/additional-verifications/identity-document',
        },
        {
          name: 'OAuth settings',
          status: 'missing',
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
          name: 'Hosted seller dashboard',
          status: 'supported',
          description:
            "Give sellers a light hosted dashboard, in the platform's branding, to follow their money",
          note: "Express-style dashboard with Home, Balance and Settings under the platform's name and logo",
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Transactions and activity list',
          status: 'supported',
          description:
            'Show the seller everything that changed their balance, by type, date and amount',
          note: 'Home shows the last five; Balance lists transfers and payouts with All and Payouts tabs. No refunds exist to list',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Earnings chart',
          status: 'missing',
          description:
            "Chart the seller's net volume over a period they choose",
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Payments list and details',
          status: 'partial',
          description:
            'Show the seller each payment, or just the amount passed on to them when the platform is the merchant',
          note: "Sellers see the transfers they received, with a detail panel; nothing about the buyer's payment",
          docs: 'connect/express-dashboard/payments',
        },
        {
          name: 'Payment filters',
          status: 'missing',
          description:
            "Filter the seller's payments by amount, customer email and date",
          docs: 'connect/express-dashboard/payments',
        },
        {
          name: 'Issue refunds',
          status: 'missing',
          description: 'Let the seller refund a payment themselves',
          note: 'Zoneless has no refunds',
          docs: 'connect/express-dashboard/payments',
        },
        {
          name: 'Manage disputes',
          status: 'not_applicable',
          description: 'Let the seller see disputes and send evidence',
          note: 'Card disputes',
          docs: 'connect/express-dashboard/payments',
        },
        {
          name: 'Balance view',
          status: 'partial',
          description:
            'Show the seller their balance, what is on the way and when the next payout lands',
          note: 'Total balance and "Available to pay out"; no next payout date, as payouts are not scheduled',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Change payout account',
          status: 'supported',
          description:
            'Let the seller replace the destination their payouts go to',
          note: 'Settings > Payout wallet changes the Solana address',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Switch payout schedule',
          status: 'missing',
          description:
            'Let the seller choose between automatic and manual payouts',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Pay out manually',
          status: 'missing',
          description:
            'Let the seller send their available balance to themselves on demand',
          note: 'Only the platform can start a payout',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Add money against refunds and disputes',
          status: 'missing',
          description:
            'Let the seller top up a balance in advance so refunds do not take them negative',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Manage currencies and convert',
          status: 'not_applicable',
          description:
            'Let the seller choose which currencies to hold and convert between them',
          note: 'Fiat settlement currencies',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Reports',
          status: 'missing',
          description:
            'Let the seller download a balance summary and a payout reconciliation report',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Financing',
          status: 'missing',
          description:
            'Let an eligible seller apply for financing and follow it',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Notification banner',
          status: 'partial',
          description:
            'Show a banner listing what the seller owes and let them deal with it there',
          note: 'One banner for rejected, in review, action required or payouts paused; "View task" opens the identity task only',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Account settings',
          status: 'partial',
          description:
            'Let the seller see and edit their personal, business and public details and payout accounts',
          note: 'Account type, legal business name, personal details and payout wallet; no public details',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Display name and account switcher',
          status: 'missing',
          description:
            'Let a seller name each account and switch between several on one platform',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'One login across platforms',
          status: 'missing',
          description:
            'Give a seller paid by several platforms one login for all of them',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          name: 'Close own account',
          status: 'missing',
          description: 'Let the seller close their account themselves',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Activity hub',
          status: 'missing',
          description:
            'Show notifications of upcoming payouts, settings changes and refunds',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Task list',
          status: 'partial',
          description:
            'List what the seller still has to do, such as supplying information needed later',
          note: 'Settings shows an identity verification task when a document is due; no other tasks',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Dark mode and language',
          status: 'missing',
          description:
            'Let the seller pick a language and a light or dark theme',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Transfer ownership',
          status: 'missing',
          description:
            'Let the owner hand the account to another person themselves',
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          name: 'Tax forms page',
          status: 'not_applicable',
          description:
            'Let the seller confirm tax details, download yearly tax forms and sign certifications',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          name: 'Login from the platform',
          status: 'partial',
          description:
            'Create a single-use link that takes the seller to their dashboard, confirmed by a code',
          note: 'A single-use login link signs the seller straight in; no code by SMS or email',
          docs: 'connect/integrate-express-dashboard',
        },
        {
          name: 'Direct login',
          status: 'missing',
          description:
            'Let a seller sign in at a public page with their email and a code',
          note: 'A seller needs a new link from the platform each time',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Lost phone recovery',
          status: 'missing',
          description:
            'Let a seller who lost their phone number verify by email and set a new one',
          docs: 'connect/integrate-express-dashboard',
        },
        {
          name: 'Payout account change without identity check',
          status: 'missing',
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
          name: 'Express branding',
          status: 'partial',
          description:
            'Set the name, icon and theme sellers see in their dashboard',
          note: "The platform's name and logo show in the seller's dashboard; no theme or colour",
          docs: 'connect/customize-express-dashboard',
        },
        {
          name: 'Feature switches',
          status: 'missing',
          description:
            'Turn individual seller features on or off, such as refunds, manual payouts or reports',
          docs: 'connect/customize-express-dashboard',
        },
        {
          name: 'Features that cannot be turned off',
          status: 'missing',
          description:
            'Keep some seller features always on when the operator carries the losses',
          docs: 'connect/customize-express-dashboard',
        },
        {
          name: 'Collect information that is not due yet',
          status: 'missing',
          description:
            'Let sellers see and give information that will only be required later',
          docs: 'connect/customize-express-dashboard',
        },
        {
          name: 'Custom transaction descriptions',
          status: 'partial',
          description:
            "Replace the generic text sellers see on a transaction with the platform's own",
          note: "A transfer's description, set through the API, shows in the seller's transfer detail panel",
          docs: 'connect/customize-express-dashboard',
        },
        {
          name: 'First-payout SMS switch',
          status: 'missing',
          description:
            'Turn the text message sellers get on their first payout on or off',
          docs: 'connect/customize-express-dashboard',
        },
        {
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
          name: 'Connected accounts list',
          status: 'supported',
          description:
            'See every seller with status, country, connection date, balance and volume',
          note: 'Connect > Accounts shows all of these; the status tabs carry no counts',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Status badges',
          status: 'partial',
          description:
            'Mark each account Restricted, Restricted soon, In review, Enabled or Rejected',
          note: 'Restricted, In review, Enabled and Rejected are shown; there is no "Restricted soon"',
          docs: 'connect/dashboard',
        },
        {
          name: 'Restricted tab',
          status: 'partial',
          description:
            'List accounts with a paused capability, when it happened and what would lift it',
          note: "A Restricted filter lists the accounts; what is due is on each account's page",
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Restricted soon tab',
          status: 'missing',
          description:
            'List accounts about to lose a capability, with the earliest due date',
          note: 'Requirements have no deadlines',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'In review tab',
          status: 'partial',
          description: 'List accounts whose information is being checked',
          note: 'An In review filter lists the accounts; no column for what is waiting on it',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Rejected tab',
          status: 'partial',
          description:
            'List rejected accounts with who rejected them, when and why',
          note: 'A Rejected filter lists the accounts; who and when are not recorded on the list',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Enabled tab',
          status: 'partial',
          description:
            'List accounts in good standing and anything they will need to give later',
          note: 'An Enabled filter lists the accounts; nothing about what will be needed later',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Accounts to review tab',
          status: 'missing',
          description:
            'Work through one queue of restricted and soon-to-be-restricted accounts',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Radar rule matches tab',
          status: 'not_applicable',
          description: "List accounts that match the platform's fraud rules",
          note: 'Card fraud scoring',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Balance and volume columns',
          status: 'supported',
          description:
            "Show each seller's balance and total volume in the list",
          note: 'Payment balance and volume columns, in USDC',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Sort and edit columns',
          status: 'missing',
          description: 'Sort by a column and add, remove or reorder columns',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Saved custom views',
          status: 'missing',
          description:
            'Save a set of columns, filters and sorting as a named tab',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Account filters',
          status: 'partial',
          description:
            'Filter by name, country, status, account type, business type and connection date',
          note: 'Status only; a name is found through search',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Property filters',
          status: 'missing',
          description:
            'Filter by dashboard access, fee payer, liability and who collects requirements',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Requirement filters',
          status: 'missing',
          description:
            'Filter by a specific requirement, its status and its due date',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Capability filters',
          status: 'missing',
          description: 'Filter by the capabilities asked for and their status',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Activity filters',
          status: 'missing',
          description:
            'Filter by last activity, last payout or last transaction to find quiet accounts',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Money filters',
          status: 'missing',
          description:
            'Filter by balance, processed volume and payout schedule',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Risk filters',
          status: 'partial',
          description:
            'Filter by rejection, liens, fraud risk and accounts the platform has paused',
          note: 'Rejected accounts can be filtered; paused ones cannot',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Tax filters',
          status: 'missing',
          description:
            'Filter by tax registration, tax settings and threshold status',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Metadata filters',
          status: 'missing',
          description: 'Filter by the metadata keys set on accounts',
          docs: 'connect/dashboard/filters',
        },
        {
          name: 'Export accounts to CSV',
          status: 'missing',
          description: 'Download the filtered list as a CSV',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Search for an account',
          status: 'partial',
          description:
            'Find an account by name, email or metadata from the search box',
          note: 'Top-bar search by name, email or account ID; not by metadata',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Accounts across several platforms',
          status: 'missing',
          description: 'See the sellers of several platforms in one list',
          docs: 'connect/dashboard/viewing-all-accounts',
        },
        {
          name: 'Query accounts with open requirements',
          status: 'missing',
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
          name: 'Create an account without code',
          status: 'supported',
          description:
            'Create a seller from the dashboard and get a one-time onboarding link to send them',
          note: 'Create on Connect > Accounts, then copy the onboarding link and its expiry',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Actions required list',
          status: 'partial',
          description:
            'See every open requirement on an account, in priority order with due dates',
          note: 'The account page shows identity requirements due and in review; no due dates or ordering',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Requirement detail page',
          status: 'partial',
          description:
            'Open a requirement to see what was given, what is wrong and how to fix it',
          note: 'The identity requirement opens to what is needed and the capabilities it affects; not what was submitted',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Submit information for a seller',
          status: 'missing',
          description:
            "Fill in a form on the seller's behalf to satisfy a requirement",
          note: 'The profile is read-only for the platform',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'View submitted identity documents',
          status: 'missing',
          description: 'Open the document files a seller uploaded',
          note: 'Documents stay with the identity provider',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Respond to a risk review for a seller',
          status: 'missing',
          description: "Answer a risk review on the seller's behalf",
          docs: 'connect/custom/onboarding',
        },
        {
          name: 'View the Dashboard as a seller',
          status: 'partial',
          description:
            "Switch the dashboard into a seller's account to see and act on its data",
          note: '"View dashboard as account" gives a login link to open in a private window; not in place',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Edit profile',
          status: 'missing',
          description: "Edit a seller's account, contact and business details",
          note: 'Only metadata can be edited',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Manage people',
          status: 'missing',
          description: "Add, edit or remove the people on a seller's account",
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Manage capabilities',
          status: 'partial',
          description: 'Request or remove capabilities for an account',
          note: 'Transfers can be switched when creating an account; there is no edit afterwards',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Send funds',
          status: 'supported',
          description:
            'Move money from the platform balance to a seller from their page',
          note: '"Add funds" on the account page moves USDC to the seller\'s balance, with an optional transfer group',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: "Pay out to a seller's bank or card",
          status: 'supported',
          description:
            "Send money from a seller's balance straight to their payout destination",
          note: '"Pay out account balance" pays the seller\'s wallet once signed with a browser wallet or the platform key',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Pull funds',
          status: 'supported',
          description:
            "Move money from a seller's balance back to the platform",
          note: '"Pull funds" on the account page moves USDC back to the platform balance',
          docs: 'connect/account-debits',
        },
        {
          name: 'Reverse a transfer',
          status: 'missing',
          description:
            'Take back a specific transfer, for example after a refund',
          note: 'Pull funds makes a new transfer back; it is not tied to the original',
          docs: 'connect/disputes',
        },
        {
          name: 'Reject an account',
          status: 'supported',
          description:
            'Close off an account believed to be fraudulent or abandoned',
          note: 'Reject with a reason and an option to pause payouts; it can be undone',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Mark an inactive account active',
          status: 'missing',
          description:
            'Resume verification that was paused because an account went quiet',
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Appeal a rejection',
          status: 'missing',
          description:
            "Appeal when the operator will not support a seller's business",
          docs: 'connect/dashboard/review-actionable-accounts',
        },
        {
          name: 'Remove an account',
          status: 'missing',
          description: 'Disconnect a seller who has their own full account',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Transfer account ownership',
          status: 'missing',
          description:
            "Name a new owner for a seller's account and invite them by email",
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          name: 'Cancel an ownership transfer',
          status: 'missing',
          description:
            'Cancel an ownership invitation that has not been accepted',
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          name: 'Email history for an account',
          status: 'missing',
          description:
            'See each email sent to a seller and whether it was delivered and opened',
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Support cases for an account',
          status: 'missing',
          description:
            "Read a seller's recent support conversations and add context for the support team",
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Contact support about a requirement',
          status: 'missing',
          description:
            'Open a prefilled support ticket about a problem with a requirement',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: "View an account's financial reports",
          status: 'missing',
          description: "Open a seller's financial reports from their page",
          docs: 'connect/risk-management/best-practices',
        },
        {
          name: 'Per-account payment methods',
          status: 'not_applicable',
          description:
            'Turn individual payment methods on or off for one seller',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          name: 'Send a verification request',
          status: 'not_applicable',
          description:
            'Send one seller a W-8 or W-9 request and get a link to share',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          name: 'Set a minimum balance for a seller',
          status: 'missing',
          description:
            "Set an amount that payouts always leave behind in a seller's balance",
          docs: 'connect/saas/tasks/service-fee',
        },
        {
          name: 'Create a payment link for a seller',
          status: 'missing',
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
          name: 'Automatic payout schedule',
          status: 'missing',
          description:
            "Pay a seller's balance out daily, weekly, monthly or only on request",
          note: 'No payout is scheduled or automatic: the platform signs each one',
          docs: 'connect/manage-payout-schedule',
        },
        {
          name: "Edit a seller's payout schedule",
          status: 'missing',
          description: "Change a seller's payout schedule from their page",
          docs: 'connect/marketplace/tasks/payout',
        },
        {
          name: 'Payout delay',
          status: 'missing',
          description:
            'Lengthen the wait between a payment and its funds becoming payable',
          docs: 'connect/manage-payout-schedule',
        },
        {
          name: 'Manual payouts and holding limit',
          status: 'supported',
          description:
            "Hold funds in the seller's balance until someone pays them out",
          note: 'This is the only mode: funds wait in the balance until the platform pays them out, with no time limit',
          docs: 'connect/manual-payouts',
        },
        {
          name: 'Payout status',
          status: 'supported',
          description:
            'Follow a payout through pending, in transit, paid, failed or canceled',
          note: 'The payout panel shows status, failure code and message, and links the Solana transaction',
          docs: 'connect/manage-connected-account-payouts',
        },
        {
          name: 'Instant payouts',
          status: 'not_applicable',
          description:
            'Get funds to a seller within minutes at any hour, to a debit card or bank account',
          note: 'Card and bank rails; a wallet payout settles in seconds',
          docs: 'connect/instant-payouts',
        },
        {
          name: 'Instant payout fee',
          status: 'not_applicable',
          description: 'Charge sellers a fee for instant payouts',
          note: 'Card and bank rails',
          docs: 'connect/instant-payouts',
        },
        {
          name: 'Payout reversal',
          status: 'not_applicable',
          description: "Pull a payout back from a seller's bank account",
          note: 'Bank payouts only; on-chain payouts are final',
          docs: 'connect/payout-reversals',
        },
        {
          name: 'Default payout statement text',
          status: 'not_applicable',
          description:
            'Set the text sellers see on their bank statement for a payout',
          note: 'Bank statements only',
          docs: 'connect/payout-statement-descriptors',
        },
        {
          name: 'Multi-currency settlement switch',
          status: 'not_applicable',
          description: 'Let sellers hold and be paid in many currencies',
          note: 'Fiat currencies',
          docs: 'connect/multi-currency-settlement',
        },
        {
          name: 'Add a settlement currency account for a seller',
          status: 'not_applicable',
          description: 'Add a payout account in another currency for a seller',
          note: 'Fiat currencies',
          docs: 'connect/multi-currency-settlement',
        },
        {
          name: 'Cross-border payouts',
          status: 'not_applicable',
          description: 'Pay sellers in another region in their local currency',
          note: 'Bank corridors; USDC goes to any wallet',
          docs: 'connect/connect-cross-border-payouts',
        },
        {
          name: 'Custom start of day',
          status: 'missing',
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
          name: 'Turn on stablecoin payouts for the platform',
          status: 'supported',
          description: 'Get wallet payouts in USDC switched on for a platform',
          note: "On from setup with nothing to request: the setup wizard creates or takes the platform's Solana wallet",
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'Link a crypto wallet for payouts',
          status: 'supported',
          description:
            'Let a seller link a wallet in their dashboard so their balance is paid out to it in USDC',
          note: 'A Solana address is pasted in onboarding and changed in Express Settings; it is not connected or proven to be theirs',
          docs: 'connect/stablecoin-payouts',
        },
        {
          name: 'Seller USDC balance from transfers',
          status: 'partial',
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
          name: 'View and manage payout accounts',
          status: 'partial',
          description:
            "See each seller's payout destinations and add, change or remove them for the seller",
          note: "The account page shows a seller's wallets; only the seller changes theirs, in Settings",
          docs: 'connect/payouts-bank-accounts',
        },
        {
          name: 'Default account per currency',
          status: 'partial',
          description:
            'Keep one default among several payout destinations in a currency',
          note: 'Payouts go to the wallet marked default; the dashboard manages a single wallet and more need the API',
          docs: 'connect/payouts-bank-accounts',
        },
        {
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
          name: "Negative balance recovery from the seller's bank",
          status: 'not_applicable',
          description:
            "Debit a seller's bank account when their balance goes negative",
          note: 'Bank debits only',
          docs: 'connect/account-balances',
        },
        {
          name: 'Platform reserve for negative seller balances',
          status: 'missing',
          description:
            "Hold part of the platform's balance while a seller's balance is negative",
          docs: 'connect/account-balances',
        },
        {
          name: 'Add funds to the platform balance',
          status: 'supported',
          description:
            'Top up the platform balance so there is money to pay sellers',
          note: "Balances > Add funds: send USDC on Solana to the platform's deposit address and the balance is credited",
          docs: 'connect/top-ups',
        },
        {
          name: 'Verify the funding bank account',
          status: 'not_applicable',
          description:
            'Confirm the bank account used to add funds with two small deposits',
          note: 'Bank accounts only',
          docs: 'connect/top-ups',
        },
        {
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
          name: 'Remediation link for one account',
          status: 'partial',
          description:
            'Get a link from a requirement on the account page to send to the seller',
          note: '"Request information" on a due identity document gives a link to the provider\'s check; no other requirement has one',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Remediation links in bulk',
          status: 'missing',
          description: 'Export a link per account for a mail merge',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Long-lived, reusable links',
          status: 'missing',
          description:
            'Use a link that works for 90 days and can be opened more than once',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Roles allowed to create links',
          status: 'missing',
          description: 'Limit who on the team can generate remediation links',
          note: 'No team members or roles',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Link destination by account setup',
          status: 'missing',
          description:
            'Open the right page for each seller, depending on what dashboard they have',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Remediation flow for sellers with no dashboard',
          status: 'missing',
          description:
            'Take a seller with no login through a code, identity questions and the forms they owe',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Remediation flow for Express sellers',
          status: 'partial',
          description:
            'Sign an Express seller in with a code and land them on what is outstanding',
          note: 'A login link opens the dashboard, where a banner leads to the identity task; no code and no summary',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Co-branded remediation pages',
          status: 'missing',
          description:
            "Show the platform's name, logo and colours on the pages a remediation link opens",
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Reset a locked remediation link',
          status: 'missing',
          description:
            'Reset a link after a seller fails the identity questions',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Tax ID change and agreement re-acceptance',
          status: 'missing',
          description:
            'Take a seller who changes a verified tax ID through editing it and agreeing again',
          docs: 'connect/update-verified-information',
        },
        {
          name: 'Extra identity document check',
          status: 'supported',
          description:
            'Require a government ID check and block payouts until it passes',
          note: "Settings > Identity verification: a document check, through the platform's own Didit account, past a set payout volume",
          docs: 'connect/additional-verifications',
        },
        {
          name: 'Tax ID verification with enforcement',
          status: 'not_applicable',
          description:
            'Require a verified taxpayer ID and stop payouts without one',
          note: 'Checked against the US tax authority',
          docs: 'connect/connect-tax-id-onboarding',
        },
        {
          name: 'Notice of upcoming requirement changes',
          status: 'missing',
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
          name: 'Pause payments',
          status: 'partial',
          description: 'Block a seller from taking payments until unpaused',
          note: 'Pause and resume buttons set charges_enabled, but nothing checks it when a payment is taken',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          name: 'Pause payouts',
          status: 'supported',
          description: 'Block new payouts to a seller until unpaused',
          note: 'Pause and resume on the account page; a payout is refused while paused',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          name: 'Filter paused accounts',
          status: 'missing',
          description:
            'Filter the accounts list to those the platform has paused',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          name: 'Seller notice of a pause',
          status: 'supported',
          description:
            'Tell the seller in their dashboard that the platform paused them',
          note: 'The seller\'s dashboard shows a "Payouts paused" banner saying to contact the platform',
          docs: 'connect/pausing-payments-or-payouts-on-connected-accounts',
        },
        {
          name: 'Reserves: one-off hold',
          status: 'missing',
          description:
            "Hold back a fixed amount of a seller's balance until a date",
          docs: 'connect/connected-account-reserves',
        },
        {
          name: 'Reserves: fixed or rolling plan',
          status: 'missing',
          description: 'Hold back a share of each payment for a set time',
          docs: 'connect/connected-account-reserves',
        },
        {
          name: 'Managed risk',
          status: 'missing',
          description:
            'Have the operator screen and monitor sellers and absorb their losses',
          docs: 'connect/risk-management/managed-risk',
        },
        {
          name: 'Managed risk visibility',
          status: 'missing',
          description:
            "See the risk assessments and interventions made on the platform's accounts",
          docs: 'connect/risk-management/managed-risk',
        },
        {
          name: 'Risk interventions on sellers',
          status: 'missing',
          description:
            'Slow or pause a seller under review, after notice and a deadline',
          docs: 'connect/risk-management/managed-risk',
        },
        {
          name: 'Sanctions screening hold',
          status: 'missing',
          description:
            'Pause payouts for an account flagged in sanctions screening and ask for more information',
          note: 'Payout wallets are checked against a list that is empty today; no hold or notice',
          docs: 'connect/risk-management/best-practices',
        },
        {
          name: 'Fraud rules for sellers and their payments',
          status: 'not_applicable',
          description: 'Apply fraud rules to payments and to accounts',
          note: 'Card fraud scoring',
          docs: 'connect/radar',
        },
        {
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
          name: 'Account emails',
          status: 'missing',
          description:
            'Email sellers to confirm changes to their email, phone or payout account',
          note: 'Zoneless sends no email',
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Compliance emails',
          status: 'missing',
          description:
            'Email sellers when they must provide information, with a link to do it',
          note: 'The platform has to send every link itself',
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Risk emails',
          status: 'missing',
          description:
            'Email a seller under review what to do, by when and what happens otherwise',
          docs: 'connect/embedded-risk',
        },
        {
          name: 'Tax document emails',
          status: 'missing',
          description:
            'Tell sellers billed directly when a tax invoice or form is ready',
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Email settings by category',
          status: 'missing',
          description:
            'See emails grouped by category and how many sellers get each',
          docs: 'connect/account-emails-config',
        },
        {
          name: 'Email branding',
          status: 'missing',
          description:
            'Set the name, logo and colours used in emails to sellers',
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Custom sending domain',
          status: 'missing',
          description: "Send emails to sellers from the platform's own domain",
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Preview and test send',
          status: 'missing',
          description: 'Preview an email and send a test to an address',
          docs: 'connect/account-emails-config',
        },
        {
          name: 'Bulk update recipient addresses',
          status: 'missing',
          description:
            "Change many sellers' email addresses at once from a CSV",
          docs: 'connect/account-emails-config',
        },
        {
          name: "Links to the platform's pages",
          status: 'missing',
          description:
            "Point the buttons in emails at the platform's own pages for that seller",
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Ownership invitation email',
          status: 'missing',
          description:
            'Invite a proposed new owner by email to take over an account',
          docs: 'connect/dashboard/change-connected-account-owner',
        },
        {
          name: 'First-payout SMS',
          status: 'missing',
          description: 'Text a seller when their first payout is sent',
          docs: 'connect/customize-express-dashboard',
        },
        {
          name: 'Login codes',
          status: 'missing',
          description:
            'Send a one-time code by SMS or email to sign a seller in',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Pre-filing tax confirmation email',
          status: 'not_applicable',
          description:
            'Ask sellers before tax season to confirm tax details and choose paperless delivery',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          name: 'Tax form ready email',
          status: 'not_applicable',
          description:
            'Tell sellers their tax form is ready, with a link to download it',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          name: 'Signed tax certification email',
          status: 'not_applicable',
          description: 'Email a seller a link to the W-8 or W-9 they signed',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
        {
          name: 'Fee billing receipt or invoice',
          status: 'missing',
          description:
            'Send a seller a receipt, or an invoice, for the platform fees billed each month',
          docs: 'connect/saas/tasks/app-fees',
        },
        {
          name: 'Tax threshold notices',
          status: 'missing',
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
          name: 'Account connected email',
          status: 'missing',
          description:
            'Email the platform when a seller it created finishes connecting',
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Account rejected email',
          status: 'missing',
          description:
            "Email the platform's administrators when an account is rejected",
          docs: 'connect/risk-management/best-practices',
        },
        {
          name: 'Sanctions information request',
          status: 'missing',
          description:
            'Email the platform for more information when a seller is flagged',
          docs: 'connect/risk-management/best-practices',
        },
        {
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
          name: 'Onboarding status in the accounts list',
          status: 'supported',
          description:
            'See which sellers have not finished onboarding and what each still needs',
          note: 'The list shows a status per account with a Restricted filter; the account page shows what is due',
          docs: 'connect/track-account-onboarding',
        },
        {
          name: 'Conversion metrics',
          status: 'missing',
          description:
            'See what share of sellers submit, get enabled and take a first payment or payout in time',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          name: 'Onboarding funnel chart',
          status: 'missing',
          description:
            'See how many sellers reach each stage of onboarding and how many drop off',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          name: 'Drop-off by onboarding step',
          status: 'missing',
          description: 'See which page of the form loses sellers',
          docs: 'connect/dashboard/onboarding-insights',
        },
        {
          name: 'Insight filters',
          status: 'missing',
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
          name: 'Volume charts',
          status: 'missing',
          description:
            'Chart the payment volume sellers processed and the volume transferred to them',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          name: 'Performance metrics',
          status: 'missing',
          description: 'See monthly revenue, margin and take rate',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          name: 'Account growth',
          status: 'missing',
          description:
            'Chart new accounts over time beside the top sellers and biggest movers',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          name: 'Platform tasks',
          status: 'missing',
          description:
            'See cards for things the platform itself has to complete',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          name: 'Opportunities',
          status: 'missing',
          description:
            'See suggestions of products the platform could offer its sellers',
          docs: 'connect/dashboard/understand-your-connect-business',
        },
        {
          name: 'Requirement updates section',
          status: 'missing',
          description:
            'Read a write-up of each upcoming rule change with the accounts it affects',
          docs: 'connect/dashboard/review-compliance-information',
        },
        {
          name: 'Account restrictions section',
          status: 'missing',
          description:
            'See the restricted and soon-to-be-restricted accounts holding the largest balances',
          docs: 'connect/dashboard/review-compliance-information',
        },
        {
          name: 'Top requirements section',
          status: 'missing',
          description:
            'See restrictions broken down by the requirement behind them',
          docs: 'connect/dashboard/review-compliance-information',
        },
        {
          name: 'Collected fees view',
          status: 'missing',
          description: 'See every platform fee collected and refund one',
          note: 'No platform fee is taken on payments',
          docs: 'connect/saas/tasks/app-fees',
        },
        {
          name: 'Disputes across sellers',
          status: 'not_applicable',
          description:
            'See disputes against the platform and its sellers in one place',
          note: 'Card disputes',
          docs: 'connect/disputes',
        },
        {
          name: 'Consolidated reporting',
          status: 'missing',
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
          name: 'Delegated sessions',
          status: 'missing',
          description:
            "Open a short-lived session for one seller so components on the platform's site act as them",
          note: 'There are no embedded components',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Appearance options',
          status: 'missing',
          description:
            "Match components to the platform's site with colours, fonts, spacing and corners",
          docs: 'connect/embedded-appearance-options',
        },
        {
          name: 'Theme playground',
          status: 'missing',
          description:
            'Try appearance values on a docs page and copy the snippet',
          docs: 'connect/customize-connect-embedded-components',
        },
        {
          name: 'Design kit',
          status: 'missing',
          description: 'Mock up pages with a design file of every component',
          docs: 'connect/embedded-appearance-options',
        },
        {
          name: 'Dark mode',
          status: 'missing',
          description:
            "Switch components to dark values when the platform's site does",
          docs: 'connect/embedded-appearance-support-dark-mode',
        },
        {
          name: 'Change appearance and language at runtime',
          status: 'missing',
          description:
            'Change appearance and locale without reloading the page',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Localisation',
          status: 'missing',
          description: "Render components in the site's language",
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Show object IDs',
          status: 'missing',
          description:
            'Show the IDs of payments and other objects inside components',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Seller authentication popup',
          status: 'missing',
          description:
            'Make the seller sign in through a popup before sensitive changes',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Log out',
          status: 'missing',
          description:
            "End the seller's session in every component when they log out of the platform",
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Loading and error hooks',
          status: 'missing',
          description: 'Know when a component starts to show or fails to load',
          docs: 'connect/get-started-connect-embedded-components',
        },
        {
          name: 'Mobile SDKs',
          status: 'missing',
          description:
            'Use onboarding, payments and payouts components in iOS, Android and React Native apps',
          docs: 'connect/supported-embedded-components',
        },
        {
          name: 'Site links',
          status: 'missing',
          description:
            "Register where each component lives on the platform's site so emails can link there",
          docs: 'connect/embedded-comms',
        },
        {
          name: 'Required set for a fully embedded platform',
          status: 'missing',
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
          name: 'Account onboarding',
          status: 'missing',
          description:
            "Run the onboarding form inside the platform's site, with options for what it collects",
          note: 'Onboarding is a hosted page only',
          docs: 'connect/supported-embedded-components/account-onboarding',
        },
        {
          name: 'Account management',
          status: 'missing',
          description:
            "Let the seller view and edit their details and payout accounts inside the platform's site",
          docs: 'connect/supported-embedded-components/account-management',
        },
        {
          name: 'Notification banner',
          status: 'missing',
          description:
            "Show a banner on the platform's site only when the seller owes something, with a way to do it",
          docs: 'connect/supported-embedded-components/notification-banner',
        },
        {
          name: 'Payments',
          status: 'missing',
          description:
            "Show a filterable list of the seller's payments, with details, refunds and export",
          docs: 'connect/supported-embedded-components/payments',
        },
        {
          name: 'Payment details',
          status: 'missing',
          description:
            "Show the detail of one payment from the platform's own list",
          docs: 'connect/supported-embedded-components/payment-details',
        },
        {
          name: 'Disputes for a payment',
          status: 'not_applicable',
          description:
            'Show the disputes on one payment and let the seller respond',
          note: 'Card disputes',
          docs: 'connect/supported-embedded-components/disputes-for-a-payment',
        },
        {
          name: 'Disputes list',
          status: 'not_applicable',
          description: "List all of a seller's disputes with ways to respond",
          note: 'Card disputes',
          docs: 'connect/supported-embedded-components/disputes-list',
        },
        {
          name: 'Payment method settings',
          status: 'not_applicable',
          description: 'Let the seller choose which payment methods to offer',
          note: 'USDC is the only payment method',
          docs: 'connect/supported-embedded-components/payment-method-settings',
        },
        {
          name: 'Payouts',
          status: 'missing',
          description:
            'Show balance, schedule and payouts, and let the seller pay out or change the schedule',
          docs: 'connect/supported-embedded-components/payouts',
        },
        {
          name: 'Balances',
          status: 'missing',
          description:
            'Show the balance summary and next payout on their own, with the payout actions',
          docs: 'connect/supported-embedded-components/balances',
        },
        {
          name: 'Payouts list',
          status: 'missing',
          description: 'Show a filterable list of payouts on its own',
          docs: 'connect/supported-embedded-components/payouts-list',
        },
        {
          name: 'Payout details',
          status: 'missing',
          description: 'Show the detail of one payout and what made it up',
          docs: 'connect/supported-embedded-components/payout-details',
        },
        {
          name: 'Instant payouts promotion',
          status: 'not_applicable',
          description: 'Show a tile offering the seller an instant payout',
          note: 'Card and bank rails',
          docs: 'connect/supported-embedded-components/instant-payouts-promotion',
        },
        {
          name: 'Documents',
          status: 'missing',
          description:
            'List documents the seller can download, such as tax invoices',
          docs: 'connect/supported-embedded-components/documents',
        },
        {
          name: 'Balance report',
          status: 'missing',
          description:
            'Let the seller reconcile their balance over a period, with downloads',
          docs: 'connect/supported-embedded-components/balance-report',
        },
        {
          name: 'Payout reconciliation report',
          status: 'missing',
          description:
            'Let the seller match each automatic payout to the transactions it settled',
          docs: 'connect/supported-embedded-components/payout-reconciliation-report',
        },
        {
          name: 'Reporting chart',
          status: 'missing',
          description:
            'Show a chart such as net or gross volume for an interval',
          docs: 'connect/supported-embedded-components/reporting-chart',
        },
        {
          name: 'Tax settings',
          status: 'missing',
          description:
            'Let the seller set a head office address and default tax code',
          docs: 'connect/supported-embedded-components/tax-settings',
        },
        {
          name: 'Tax registrations',
          status: 'missing',
          description:
            'Let the seller add or end the tax registrations that decide where tax applies',
          docs: 'connect/supported-embedded-components/tax-registrations',
        },
        {
          name: 'Tax threshold monitoring',
          status: 'missing',
          description:
            'Show the seller their sales by tax location against registration thresholds',
          docs: 'connect/supported-embedded-components/tax-threshold-monitoring',
        },
        {
          name: 'Export tax transactions',
          status: 'missing',
          description: 'Let the seller download a tax summary for a date range',
          docs: 'connect/supported-embedded-components/export-tax-transactions',
        },
        {
          name: 'Product tax code selector',
          status: 'missing',
          description: 'Let the seller pick a tax category for a product',
          docs: 'connect/supported-embedded-components/product-tax-code-selector',
        },
        {
          name: 'Capital financing promotion',
          status: 'missing',
          description:
            'Show an eligible seller a financing offer and start the application',
          docs: 'connect/supported-embedded-components/capital-financing-promotion',
        },
        {
          name: 'Capital financing application',
          status: 'missing',
          description: 'Let the seller choose terms and apply for financing',
          docs: 'connect/supported-embedded-components/capital-financing-application',
        },
        {
          name: 'Capital financing',
          status: 'missing',
          description: 'Let the seller follow repayment of their financing',
          docs: 'connect/supported-embedded-components/capital-financing',
        },
        {
          name: 'Capital financing manual payment',
          status: 'missing',
          description: 'Let the seller make an extra repayment',
          docs: 'connect/supported-embedded-components/capital-financing-manual-payment',
        },
        {
          name: 'Business profile management',
          status: 'missing',
          description:
            'Let the seller create or edit a public business profile',
          docs: 'connect/supported-embedded-components/business-profile-management',
        },
        {
          name: 'Agentic commerce settings',
          status: 'missing',
          description: 'Let the seller turn on selling through AI agents',
          docs: 'connect/saas/tasks/enable-in-context-selling-on-ai-agents',
        },
        {
          name: 'Terminal hardware shop',
          status: 'not_applicable',
          description: 'Let the seller browse and order card readers',
          note: 'Card readers',
          docs: 'connect/supported-embedded-components/terminal-hardware-shop',
        },
        {
          name: 'Terminal hardware orders',
          status: 'not_applicable',
          description: 'Let the seller track reader orders and start returns',
          note: 'Card readers',
          docs: 'connect/supported-embedded-components/terminal-hardware-orders',
        },
        {
          name: 'Financial account',
          status: 'not_applicable',
          description:
            'Show a stored-value account and let the seller move money',
          note: 'Bank-like accounts',
          docs: 'connect/supported-embedded-components/financial-account',
        },
        {
          name: 'Financial account transactions',
          status: 'not_applicable',
          description: 'List the transactions on a financial account',
          note: 'Bank-like accounts',
          docs: 'connect/supported-embedded-components/financial-account-transactions',
        },
        {
          name: 'Financial account rewards',
          status: 'not_applicable',
          description: 'Show the rewards earned on a financial account',
          note: 'Bank-like accounts',
          docs: 'connect/supported-embedded-components/financial-account-rewards',
        },
        {
          name: 'Issuing card',
          status: 'not_applicable',
          description: 'Show one issued card with its limits and number',
          note: 'Card issuing',
          docs: 'connect/supported-embedded-components/issuing-card',
        },
        {
          name: 'Issuing cards list',
          status: 'not_applicable',
          description: 'List the cards issued to a seller',
          note: 'Card issuing',
          docs: 'connect/supported-embedded-components/issuing-cards-list',
        },
        {
          name: 'App install',
          status: 'missing',
          description: 'Let the seller install an approved third-party app',
          docs: 'connect/supported-embedded-components/app-install',
        },
        {
          name: 'App viewport',
          status: 'missing',
          description: 'Show a view from an installed third-party app',
          docs: 'connect/supported-embedded-components/app-viewport',
        },
        {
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
          name: 'Full hosted dashboard',
          status: 'missing',
          description:
            'Give sellers with their own login the whole dashboard: payments, customers, balances and settings',
          note: 'The API takes a "full" dashboard type, but the pages behind it work for the platform only',
          docs: 'connect/stripe-dashboard',
        },
        {
          name: 'Developer tools and team roles',
          status: 'missing',
          description:
            'Let these sellers manage their own API keys, webhooks and team members',
          note: 'API keys and webhook endpoints are for the platform only',
          docs: 'connect/saas/tasks/dashboard',
        },
        {
          name: 'Account status page',
          status: 'missing',
          description:
            'Show the seller every task needed to keep the account open on one page',
          docs: 'connect/dashboard/remediation-links',
        },
        {
          name: 'Co-branding',
          status: 'missing',
          description:
            "Show the platform's icon and colour inside the seller's own dashboard",
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
        {
          name: 'Third-party extension access',
          status: 'missing',
          description:
            'Decide whether sellers may install extensions and with what access',
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
        {
          name: 'Payout schedule control',
          status: 'missing',
          description:
            'Decide whether sellers may change their own payout schedule',
          docs: 'connect/platform-controls-for-stripe-dashboard-accounts',
        },
        {
          name: 'Sellers manage their own payment methods',
          status: 'not_applicable',
          description:
            'Let the seller turn payment methods on or off in their settings',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          name: 'Risk notices in the dashboard',
          status: 'missing',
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
          name: 'Interactive platform guide',
          status: 'missing',
          description:
            'Answer a few questions and get a recommended setup with a preview of what sellers see',
          docs: 'connect/interactive-platform-guide',
        },
        {
          name: 'Dashboard choice per account',
          status: 'partial',
          description:
            'Decide whether a seller gets the full dashboard, the light one or none',
          note: 'Accounts made in the dashboard always get the Express-style one; another type can only be set through the API',
          docs: 'connect/accounts-v2/connected-account-configuration',
        },
        {
          name: 'Responsibility settings',
          status: 'missing',
          description:
            "Decide who pays fees, who covers a seller's negative balance and who collects verification details",
          note: 'The create dialog shows fixed values: the platform is liable and Zoneless collects requirements',
          docs: 'connect/accounts-v2/connected-account-configuration',
        },
        {
          name: 'Platform profile',
          status: 'missing',
          description:
            "Answer a questionnaire about the platform's business before creating accounts",
          docs: 'connect/dashboard/managing-individual-accounts',
        },
        {
          name: 'Express Dashboard demo',
          status: 'missing',
          description:
            'Click through a demo of what a seller sees before building',
          docs: 'connect/express-dashboard',
        },
        {
          name: 'Embedded components demo site',
          status: 'missing',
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
          name: 'Hosted support site for embedded sellers',
          status: 'missing',
          description:
            'Give sellers with no hosted dashboard a self-serve help site',
          docs: 'connect/embedded-support',
        },
        {
          name: 'Chat and email support for sellers',
          status: 'missing',
          description:
            'Let a signed-in seller chat with or email a support team',
          docs: 'connect/embedded-support',
        },
        {
          name: 'Contact support links in components',
          status: 'missing',
          description:
            'Carry a link to support in onboarding, account management and the banner',
          note: 'Onboarding says to contact the platform, with no link',
          docs: 'connect/embedded-support',
        },
        {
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
          name: 'Margin reports',
          status: 'missing',
          description:
            'Download monthly volume, revenue and fees in total, per seller and per transaction',
          docs: 'connect/margin-reports',
        },
        {
          name: 'Platform earnings report',
          status: 'missing',
          description:
            'Download a monthly report of volume, revenue and fees across every seller',
          docs: 'connect/platform-earnings-report',
        },
        {
          name: 'Fees report',
          status: 'missing',
          description:
            'See every fee charged to the platform and every fee it collected, item by item',
          docs: 'connect/direct-charge-buy-rate-reporting-overview',
        },
        {
          name: 'Report access by role',
          status: 'missing',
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
          name: 'Default payment methods for sellers',
          status: 'not_applicable',
          description:
            'Set each payment method on, off or blocked by default for sellers',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
          name: 'Several payment method configurations',
          status: 'not_applicable',
          description:
            'Keep named sets of payment methods for different kinds of sale',
          note: 'USDC is the only payment method',
          docs: 'connect/multiple-payment-method-configurations',
        },
        {
          name: 'Let sellers customise',
          status: 'not_applicable',
          description: 'Let sellers turn methods on or off themselves',
          note: 'USDC is the only payment method',
          docs: 'connect/manage-payment-methods',
        },
        {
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
          name: 'Margin recommendations',
          status: 'not_applicable',
          description:
            "Get a monthly ranked list of ways to raise the platform's margin",
          note: 'Card and payment-method costs',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          name: 'Expansion recommendations',
          status: 'not_applicable',
          description:
            'See how many sellers have not adopted a payment method and what it would add',
          note: 'More payment methods',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          name: 'Pricing recommendations and simulation',
          status: 'missing',
          description:
            'Find segments that earn nothing, compare with peers and try a new price on past volume',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          name: 'Integration recommendations',
          status: 'missing',
          description:
            'See fees the platform failed to keep on refunds and transfers it did not reverse',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          name: 'Promotional pricing campaigns',
          status: 'missing',
          description:
            'Schedule lower fees for chosen sellers for a limited time',
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          name: 'Campaign account selection and validation',
          status: 'missing',
          description:
            "Choose a campaign's accounts from a group or CSV and see which were enrolled",
          docs: 'connect/dashboard/grow-your-connect-business',
        },
        {
          name: 'Cancel a campaign and campaign statuses',
          status: 'missing',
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
          name: 'Pricing scheme editor',
          status: 'missing',
          description:
            "Write rules, without code, that set the platform's fee from properties of a payment",
          note: 'No platform fee is taken on payments',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          name: 'Fallback rule and fee modifier',
          status: 'missing',
          description:
            'Apply a catch-all fee when no rule matches and adjust the result by a percentage',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          name: 'Enable now, schedule or save disabled',
          status: 'missing',
          description:
            'Start a scheme at once, at a set time, or save it without applying',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          name: 'Per-account override',
          status: 'missing',
          description:
            'Give one seller its own pricing from their page and revert it later',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          name: 'Pricing groups',
          status: 'missing',
          description:
            'Put sellers into named groups that each have their own pricing',
          docs: 'connect/platform-pricing-tools/pricing-groups',
        },
        {
          name: 'Add accounts to a group by CSV',
          status: 'missing',
          description: 'Upload a file that maps accounts to pricing groups',
          docs: 'connect/platform-pricing-tools/pricing-groups',
        },
        {
          name: 'Several schemes per product',
          status: 'missing',
          description: 'Keep many schemes with one active per seller',
          docs: 'connect/platform-pricing-tools/pricing-groups',
        },
        {
          name: 'Export schemes',
          status: 'missing',
          description: 'Download a scheme or override as a CSV',
          docs: 'connect/platform-pricing-tools/pricing-schemes',
        },
        {
          name: 'Test against past payments',
          status: 'missing',
          description:
            'Compare the fee on past payments before and after a change',
          docs: 'connect/platform-pricing-tools/testing',
        },
        {
          name: 'Sandbox copy of pricing',
          status: 'missing',
          description:
            'Try pricing changes in a sandbox that copies the live setup',
          docs: 'connect/platform-pricing-tools/testing',
        },
        {
          name: 'Card-specific rule conditions',
          status: 'not_applicable',
          description:
            'Make a rule depend on card brand, funding type or region',
          note: 'Cards only',
          docs: 'connect/platform-pricing-tools/card-product-codes',
        },
        {
          name: 'Cost passthrough',
          status: 'missing',
          description:
            'Charge sellers what the platform is charged for chosen costs',
          docs: 'connect/cost-passthrough',
        },
        {
          name: 'Card network cost passthrough',
          status: 'not_applicable',
          description:
            'Switch a seller to pricing that passes card-network costs through',
          note: 'Cards only',
          docs: 'connect/network-cost-passthrough-platforms',
        },
        {
          name: 'Automatic dispute fee passthrough',
          status: 'not_applicable',
          description:
            'Pass on or mark up the fee for automated dispute responses',
          note: 'Card disputes',
          docs: 'connect/smart-disputes-fee-passthrough',
        },
        {
          name: 'Monthly fee billing for a seller',
          status: 'missing',
          description:
            "Bill a seller's fees at month end instead of taking them from each payment",
          docs: 'connect/saas/tasks/app-fees',
        },
        {
          name: 'Platform-funded discounts',
          status: 'missing',
          description: 'Fund a monthly rebate for a chosen seller',
          docs: 'connect/platform-funded-discounts',
        },
      ],
    },
    {
      name: 'Tax reporting (non-US)',
      features: [
        {
          name: 'Seller information collection',
          status: 'missing',
          description:
            'Have sellers in the EU, UK, Canada, Australia and New Zealand give the tax details reporting rules need',
          docs: 'connect/platform-tax-reporting',
        },
        {
          name: 'Seller reporting dashboard',
          status: 'missing',
          description:
            'See sellers per jurisdiction with their filing status and tax numbers',
          docs: 'connect/platform-tax-reporting/dashboard',
        },
        {
          name: 'Import and edit by CSV',
          status: 'missing',
          description:
            'Fill gaps in seller tax data by exporting and re-importing a CSV',
          docs: 'connect/platform-tax-reporting/modify',
        },
        {
          name: 'Needs attention reasons',
          status: 'missing',
          description:
            'See which sellers over the threshold have missing or malformed data, and why',
          docs: 'connect/platform-tax-reporting/missing-information',
        },
        {
          name: 'Generate a report',
          status: 'missing',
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
          name: 'Tax reporting dashboard',
          status: 'not_applicable',
          description:
            'Create, edit, file and deliver year-end tax forms for US sellers from one view',
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          name: 'Setup wizard',
          status: 'not_applicable',
          description:
            'Set the default form, how totals are worked out, payer details and delivery',
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          name: 'Tax form settings',
          status: 'not_applicable',
          description:
            'Change payer details, state registrations and delivery until forms are filed',
          note: 'US tax forms',
          docs: 'connect/tax-form-settings',
        },
        {
          name: 'Tax analyst role',
          status: 'not_applicable',
          description:
            'Give a team member the tax features without full administration rights',
          note: 'US tax forms',
          docs: 'connect/tax-form-settings',
        },
        {
          name: 'Automatic form generation',
          status: 'not_applicable',
          description:
            'Get a draft form for every seller with transactions in the year',
          note: 'US tax forms',
          docs: 'connect/modify-tax-forms',
        },
        {
          name: 'Form filters',
          status: 'not_applicable',
          description:
            'Filter forms by type, status, payee, state, volume and more',
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          name: 'Form statuses',
          status: 'not_applicable',
          description:
            "See each form's federal, state, delivery and taxpayer-ID status",
          note: 'US tax forms',
          docs: 'connect/get-started-tax-reporting',
        },
        {
          name: 'Needs attention queue',
          status: 'not_applicable',
          description:
            'List forms that must be filed but lack a name, address or valid taxpayer ID',
          note: 'US tax forms',
          docs: 'connect/identify-forms-missing-information',
        },
        {
          name: 'Grouped taxpayer IDs',
          status: 'not_applicable',
          description:
            'Add forms that share a taxpayer ID together against the filing threshold',
          note: 'US tax forms',
          docs: 'connect/file-tax-forms',
        },
        {
          name: 'Tax form editor',
          status: 'not_applicable',
          description:
            "Edit a form's payee details and totals and download the PDF",
          note: 'US tax forms',
          docs: 'connect/modify-tax-forms',
        },
        {
          name: 'CSV export and import',
          status: 'not_applicable',
          description:
            'Export forms to CSV and re-import to update or create them',
          note: 'US tax forms',
          docs: 'connect/modify-tax-forms',
        },
        {
          name: 'Override the filing requirement',
          status: 'not_applicable',
          description:
            'Force a form to be filed, or not, whatever the threshold says',
          note: 'US tax forms',
          docs: 'connect/file-tax-forms',
        },
        {
          name: 'File forms',
          status: 'not_applicable',
          description:
            'Submit all ready forms federally and to states with one button',
          note: 'US tax forms',
          docs: 'connect/file-tax-forms',
        },
        {
          name: 'State filing',
          status: 'not_applicable',
          description:
            'Apply state thresholds automatically and keep state registration IDs',
          note: 'US tax forms',
          docs: 'connect/tax-forms-state-requirements',
        },
        {
          name: 'Corrections',
          status: 'not_applicable',
          description: 'Correct a filed form and keep its earlier versions',
          note: 'US tax forms',
          docs: 'connect/correct-tax-forms',
        },
        {
          name: 'Split a form',
          status: 'not_applicable',
          description:
            'Divide one form in two at a date after a change of ownership',
          note: 'US tax forms',
          docs: 'connect/split-tax-forms',
        },
        {
          name: 'Transaction log export',
          status: 'not_applicable',
          description: "Download the transactions behind a form's total",
          note: 'US tax forms',
          docs: 'connect/calculation-methods',
        },
        {
          name: 'Tax year picker',
          status: 'not_applicable',
          description:
            "Switch between tax years, with last year's settings carried over",
          note: 'US tax forms',
          docs: 'connect/tax-year-changeover',
        },
        {
          name: 'Electronic delivery',
          status: 'not_applicable',
          description:
            'Deliver forms to consenting sellers in the dashboard they already use',
          note: 'US tax forms',
          docs: 'connect/deliver-tax-forms',
        },
        {
          name: 'Postal delivery options',
          status: 'not_applicable',
          description:
            'Choose whether forms are also sent by post, and to whom',
          note: 'US tax forms',
          docs: 'connect/tax-form-settings',
        },
        {
          name: 'Automatic outreach to sellers',
          status: 'not_applicable',
          description:
            'Email sellers before filing to confirm tax details and consent',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          name: 'Outreach status and resend',
          status: 'not_applicable',
          description:
            "See whether each seller's confirmation email went out and send it again",
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-faqs',
        },
        {
          name: 'Account claim flow',
          status: 'not_applicable',
          description:
            'Let a seller with no dashboard claim one from the tax email',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          name: 'Seller confirms details and consents',
          status: 'not_applicable',
          description:
            'Let the seller review their tax details and agree to paperless delivery',
          note: 'US tax forms',
          docs: 'connect/platform-express-dashboard-taxes-walkthrough',
        },
        {
          name: 'Seller downloads forms',
          status: 'not_applicable',
          description: 'Let the seller download their form for a chosen year',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          name: 'Seller edits flow back to forms',
          status: 'not_applicable',
          description:
            'Update draft forms when a seller changes their identity details',
          note: 'US tax forms',
          docs: 'connect/express-dashboard-taxes',
        },
        {
          name: 'Sandbox filing',
          status: 'not_applicable',
          description: 'File forms in a sandbox at any time of year',
          note: 'US tax forms',
          docs: 'connect/test-tax-reporting',
        },
        {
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
          name: 'Enable collection',
          status: 'not_applicable',
          description:
            'Turn on the collection of tax certification forms through a wizard',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          name: 'Enforcement settings',
          status: 'not_applicable',
          description:
            'Pause payouts or payments when a seller does not submit a form',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          name: 'Form requirements',
          status: 'not_applicable',
          description:
            'Choose which form sellers must use and what they may claim',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          name: 'Request forms from existing accounts',
          status: 'not_applicable',
          description: 'Send requests to selected accounts or to a CSV of them',
          note: 'US tax forms',
          docs: 'connect/enable-w8-w9-tax-forms',
        },
        {
          name: 'Request status page',
          status: 'not_applicable',
          description:
            'See accounts by the status of their request, with filters',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          name: "View a seller's form",
          status: 'not_applicable',
          description: 'Open a form to see its status, dates and any issues',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          name: 'Withdraw requests',
          status: 'not_applicable',
          description: 'Withdraw open requests for chosen accounts',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          name: 'Download and export forms',
          status: 'not_applicable',
          description: 'Download a signed form or export all of them',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/manage',
        },
        {
          name: 'Seller completes and signs',
          status: 'not_applicable',
          description:
            'Have the seller review a prefilled form and sign it electronically',
          note: 'US tax forms',
          docs: 'connect/w8-w9-tax-forms/connected-accounts',
        },
        {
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
