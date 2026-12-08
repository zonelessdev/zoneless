// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const ACCOUNT_DASHBOARD_PRODUCT_AREA: ProductArea = {
  name: 'Account, team and developer tools',
  description:
    'Running the account: its settings, the people on it, and the tools a developer uses in the dashboard.',
  groups: [
    {
      name: 'Dashboard basics',
      features: [
        {
          name: 'Web dashboard',
          status: 'supported',
          description: 'Run the whole account from one app in the browser',
          note: 'Web dashboard for the platform, with a smaller one for connected accounts',
          docs: 'dashboard/basics',
        },
        {
          name: 'Home page charts',
          status: 'supported',
          description:
            'See charts of how the business is doing straight after signing in',
          note: 'Home shows gross volume, net volume and new customers charts',
          docs: 'dashboard/basics',
        },
        {
          name: 'Today summary on the home page',
          status: 'supported',
          description:
            "See today's gross volume against yesterday's, with the current balance, at the top of the home page",
          note: 'Home > Today panel, with balance cards that link to Balances',
        },
        {
          name: 'Overview date range and comparison',
          status: 'supported',
          description:
            'Set the date range and interval of the home charts and compare them with the previous period',
          note: 'Home > Overview; the choices are remembered in the browser',
        },
        {
          name: 'Home page notices',
          status: 'partial',
          description:
            'See what needs attention, such as a pending identity check, on the home page',
          note: "Connected accounts see a banner for identity checks or paused payouts; the platform's home has none",
          docs: 'dashboard/basics',
        },
        {
          name: 'Customisable overview widgets',
          status: 'missing',
          description:
            'Choose which widgets the home page overview shows, and remove them later',
          docs: 'dashboard/basics',
        },
        {
          name: 'API keys on the home page',
          status: 'missing',
          description:
            "Copy the account's API keys from a panel on the home page",
        },
        {
          name: 'Home page recommendations',
          status: 'missing',
          description:
            'See suggested next steps for the account on the home page',
        },
        {
          name: 'Setup guide',
          status: 'partial',
          description:
            'Follow a guide, opened from the top bar, through the steps of setting the account up',
          note: 'A first-run wizard sets business details, wallet and API key; there is no guide after that',
        },
        {
          name: 'Balances page',
          status: 'supported',
          description:
            'See the current balance with top-ups, payouts and past transactions on one page',
          note: 'Balances: total, available and pending USDC, with payouts, top-ups and all activity',
          docs: 'dashboard/basics',
        },
        {
          name: 'Transactions page',
          status: 'supported',
          description:
            'Browse every payment with its status, fees and transfers, and filter the list',
          note: 'Transactions: tabs for payments, payouts, top-ups and transfers; status is the only filter',
          docs: 'dashboard/basics',
        },
        {
          name: 'Transactions export',
          status: 'supported',
          description:
            'Download the filtered list of payments to use elsewhere',
          note: 'The download button exports the current tab as a CSV with fixed columns',
          docs: 'dashboard/basics',
        },
        {
          name: 'Customers page',
          status: 'partial',
          description:
            'Create, manage and filter customers, and open one to see everything billed to them',
          note: 'Create, edit and delete customers and see their subscriptions, payments and invoices; no filters or search',
          docs: 'dashboard/basics',
        },
        {
          name: 'Product catalogue page',
          status: 'supported',
          description:
            'Create and manage products and their prices, and open a product for detail',
          note: 'Product Catalog: create, edit, archive and delete products and prices',
          docs: 'dashboard/basics',
        },
        {
          name: 'Connect section',
          status: 'supported',
          description:
            "Manage and support connected accounts from the platform's dashboard",
          note: 'Connect > Accounts: create accounts, send funds, pay out, pause, reject and review identity',
          docs: 'dashboard/basics',
        },
        {
          name: 'Payment links section',
          status: 'supported',
          description: 'Reach the list of payment links from the main menu',
          note: 'Payment Links in the side menu',
          docs: 'dashboard/basics',
        },
        {
          name: 'Billing section',
          status: 'partial',
          description:
            'Manage invoices, subscriptions, discounts and revenue reports in one area',
          note: 'Subscriptions and Invoices pages, mostly read-only; no discounts or revenue reports',
          docs: 'dashboard/basics',
        },
        {
          name: 'Reporting hub',
          status: 'missing',
          description:
            'Export past transactions and payouts with filters and chosen columns, and open financial reports',
          docs: 'dashboard/basics',
        },
        {
          name: 'Product-specific analytics',
          status: 'missing',
          description:
            'See extra analytics inside individual products, beyond the general reports',
          docs: 'dashboard/basics',
        },
        {
          name: 'SQL workspace',
          status: 'missing',
          description:
            "Query the account's data with SQL in the browser for custom reports",
          docs: 'dashboard/basics',
        },
        {
          name: 'Data management import',
          status: 'missing',
          description:
            'Bring outside data into the account to use beside its own',
          docs: 'dashboard/basics',
        },
        {
          name: 'Revenue recognition area',
          status: 'missing',
          description: 'Automate accrual accounting from the dashboard',
          docs: 'dashboard/basics',
        },
        {
          name: 'Shortcuts sidebar',
          status: 'missing',
          description:
            'See recently visited pages in the side menu and pin the ones used most',
          docs: 'dashboard/basics',
        },
        {
          name: 'Keyboard shortcut list',
          status: 'missing',
          description:
            'Press ? on any page to see the keyboard shortcuts for common actions',
          docs: 'dashboard/basics',
        },
        {
          name: 'Create button',
          status: 'missing',
          description:
            'Start a new payment, invoice or other object from one button in the top bar',
        },
        {
          name: 'Help menu',
          status: 'missing',
          description: 'Open help and support from the top bar of any page',
        },
        {
          name: 'Notifications menu',
          status: 'missing',
          description:
            'See notifications about the account in a tray in the top bar',
        },
        {
          name: '"More" products menu',
          status: 'missing',
          description: 'Find and open further products from one menu',
          docs: 'dashboard/basics',
        },
        {
          name: 'Three-level settings',
          status: 'missing',
          description:
            'Find settings sorted into personal, account and product sections',
          docs: 'dashboard/basics',
        },
        {
          name: 'Account details settings',
          status: 'partial',
          description:
            'Edit account details and see account health, public information, payouts, legal entity and domains',
          note: 'Settings has the business name, logo, legal links and platform wallet; no health, legal entity or domains',
          docs: 'dashboard/basics',
        },
        {
          name: 'Personal details settings',
          status: 'missing',
          description:
            'Change personal details and password, set communication preferences and review active sessions',
          docs: 'dashboard/basics',
        },
        {
          name: 'Per-product settings pages',
          status: 'partial',
          description: 'Configure each product on a settings page of its own',
          note: 'Settings has one product section, identity verification; none for billing, checkout or Connect',
          docs: 'dashboard/basics',
        },
        {
          name: 'Documents page',
          status: 'missing',
          description:
            'View documents issued to the account and upload ones that are asked for',
          docs: 'dashboard/basics',
        },
        {
          name: 'Early access opt-in',
          status: 'missing',
          description:
            'Turn on preview features for the account from a settings page',
          docs: 'dashboard/basics',
        },
        {
          name: 'Account ID display',
          status: 'missing',
          description: "Find the account's own ID in its settings",
          docs: 'get-started/account',
        },
        {
          name: 'Account picker',
          status: 'missing',
          description:
            'Switch between accounts, sandboxes and organisations, or start a new account, from one menu',
          docs: 'get-started/account/multiple-accounts',
        },
        {
          name: 'Payments insights section',
          status: 'not_applicable',
          description:
            'Review card acceptance rates, fraud tools and disputes, with suggestions',
          note: 'Card acceptance, fraud and disputes',
          docs: 'dashboard/basics',
        },
        {
          name: 'Terminal readers section',
          status: 'not_applicable',
          description: 'Order and activate card readers',
          note: 'Card readers',
          docs: 'dashboard/basics',
        },
        {
          name: 'PCI compliance page',
          status: 'not_applicable',
          description:
            "Read card data compliance details and download the provider's attestation",
          note: 'Card data compliance',
          docs: 'dashboard/basics',
        },
      ],
    },
    {
      name: 'Branding',
      features: [
        {
          name: 'Brand logo',
          status: 'partial',
          description:
            'Upload a logo that is shown on pages and emails customers see',
          note: 'The logo is a pasted image URL in Settings, shown on the dashboard, checkout and onboarding; no upload',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Brand icon',
          status: 'missing',
          description:
            'Upload a square icon used across the surfaces customers see',
          note: 'The API stores an icon, but no screen sets or shows it',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Prefer logo over icon',
          status: 'missing',
          description:
            'Choose whether the logo replaces the icon where both would fit',
        },
        {
          name: 'Brand colour',
          status: 'missing',
          description:
            'Pick the colour used on receipts, invoices and the customer portal',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Accent colour',
          status: 'missing',
          description:
            'Pick the background colour used on emails and hosted pages',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Branding applied everywhere',
          status: 'partial',
          description:
            'Have one set of brand settings carry to emails, checkout, payment links, the portal and invoices',
          note: 'Name and logo appear on checkout, payment links, onboarding and the dashboard; no emails, portal or invoices',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Branding live preview',
          status: 'missing',
          description:
            'Preview the branding on receipts, checkout, the portal and invoices while editing it',
        },
        {
          name: 'Checkout font and shape styling',
          status: 'missing',
          description:
            'Set the font, borders and similar styling of the hosted checkout page',
        },
        {
          name: 'Legal policy links on checkout',
          status: 'supported',
          description:
            'Link the terms of service and privacy policy on checkout, with an optional agreement tick',
          note: 'Terms and privacy links from Settings show on checkout; a payment link can require agreement',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Support contact on checkout',
          status: 'missing',
          description:
            'Show the support phone, email and website on the checkout page',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Return and refund policy display',
          status: 'missing',
          description:
            'Describe the return, refund and exchange terms and show them on checkout',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Custom domain for hosted pages',
          status: 'partial',
          description:
            "Serve checkout, payment links and the customer portal from the business's own domain",
          note: "A self-hosted instance serves its pages from the platform's own domain; there is no domain setting",
          docs: 'get-started/account/branding',
        },
        {
          name: 'Connected account branding',
          status: 'missing',
          description:
            "As a platform, set a connected account's branding and control whose branding customers see",
          docs: 'get-started/account/branding',
        },
        {
          name: 'Branding from CLI or agent',
          status: 'missing',
          description:
            'View and change the branding from the command line or an AI agent',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Customer email settings',
          status: 'missing',
          description:
            'Choose which payment emails customers get, and their default language',
          note: 'Zoneless sends no email',
          docs: 'get-started/account/branding',
        },
        {
          name: 'Billing email toggles',
          status: 'missing',
          description:
            'Turn subscription and invoice emails to customers on or off',
          docs: 'get-started/account/branding',
        },
      ],
    },
    {
      name: 'Team and access',
      features: [
        {
          name: 'Invite team members',
          status: 'missing',
          description:
            'Invite one or more people by email and give them roles in the same step',
          note: 'Sign-in is one API key per platform; there are no logins per person',
          docs: 'get-started/account/teams',
        },
        {
          name: 'Invitation email and expiry',
          status: 'missing',
          description:
            'Get an emailed invitation with steps to accept, valid for a set number of days',
          docs: 'get-started/account/teams',
        },
        {
          name: 'Several roles per person',
          status: 'missing',
          description:
            'Give one person more than one role, with the permissions added together',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: "Edit a member's roles",
          status: 'missing',
          description: "Change, add or remove a member's roles at any time",
          docs: 'get-started/account/teams',
        },
        {
          name: 'Remove a member',
          status: 'missing',
          description: 'Remove a person so they lose access at once',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Team list with filters',
          status: 'missing',
          description:
            'See every member and filter by account, role, status, name or email',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Team list CSV export',
          status: 'missing',
          description: 'Download the whole member table as a CSV',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Inactive member status',
          status: 'missing',
          description:
            'See members flagged as inactive when they have not signed in for 90 days',
          docs: 'get-started/account/sso/scim',
        },
        {
          name: 'Account owner',
          status: 'missing',
          description:
            'Have one owner who can do everything, including closing the account, and can hand ownership over',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Require 2FA for everyone',
          status: 'missing',
          description:
            'Make every team member set up a second sign-in step the next time they sign in',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: "Reset a member's 2FA",
          status: 'missing',
          description:
            'Send a locked-out member an email that lets them reset their second sign-in step',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Notes with mentions',
          status: 'missing',
          description:
            'Add a note to a payment and mention a colleague, who is emailed a link to it',
          docs: 'get-started/account/teams',
        },
        {
          name: 'Team notification emails',
          status: 'missing',
          description:
            'Be emailed about successful payments, collected fees, mentions or failed webhook deliveries',
          docs: 'get-started/account/teams',
        },
        {
          name: 'CLI and agent-tool access control',
          status: 'missing',
          description:
            'Let administrators decide who may connect command-line and AI agent tools to the account',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Access requests',
          status: 'missing',
          description:
            'Review requests for access to the account on a tab of the team settings',
        },
        {
          name: 'Authorised apps',
          status: 'missing',
          description: 'See which apps have been given access to the account',
        },
        {
          name: 'Shared resources',
          status: 'missing',
          description:
            'Open a page of resources shared between accounts, under the team and security settings',
        },
      ],
    },
    {
      name: 'Roles',
      features: [
        {
          name: 'Administrator role',
          status: 'missing',
          description:
            "Give almost an owner's access, short of changing the owner or the default payout account",
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Super Administrator role',
          status: 'missing',
          description:
            'Give every privileged action, including granting this role and managing sandboxes',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'IAM Administrator role',
          status: 'missing',
          description:
            'Let someone invite, edit and remove people and read security history, with no access to money',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Developer role',
          status: 'missing',
          description:
            'Let someone manage API keys, events, logs and most settings, without inviting people or sending transfers',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Analyst role',
          status: 'missing',
          description:
            'Let someone pay out money, refund payments and export data',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Refund Analyst role',
          status: 'missing',
          description:
            'Let someone refund payments and issue credit notes, and nothing more',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'View Only role',
          status: 'missing',
          description:
            'Let someone see payments, balance and connected accounts and download reports, with no edits',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Support Specialist role',
          status: 'missing',
          description:
            'Let support staff refund payments, update products and look after connected accounts',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Support Associate role',
          status: 'missing',
          description:
            "Give the support specialist's access without the right to edit products",
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Support Communications role',
          status: 'missing',
          description:
            'Let someone handle support cases with the provider and share files, and nothing else',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Connect Onboarding Analyst role',
          status: 'missing',
          description:
            'Let someone create connected accounts, edit their identity details and export them',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Transfer Analyst role',
          status: 'missing',
          description:
            'Let someone send and reverse transfers to connected accounts and view balance and payouts',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Connect Risk Analyst role',
          status: 'missing',
          description:
            'Let someone manage risk on connected accounts, including pausing their payments and payouts',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Connect Pricing Analyst role',
          status: 'missing',
          description:
            "Let someone manage the platform's pricing with read access to the data behind it",
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Sandbox Administrator role',
          status: 'missing',
          description:
            'Give admin rights in every sandbox and none in live mode',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Sandbox User role',
          status: 'missing',
          description:
            'Let someone create sandboxes and use their own, with no live access',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Data Migration Specialist role',
          status: 'missing',
          description:
            'Let someone send and receive copies of data and request data exports',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Tax Analyst role',
          status: 'missing',
          description:
            'Let someone set up tax forms, file them for connected accounts and export data',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Accountant role',
          status: 'missing',
          description:
            'Let an accountant use revenue recognition and set accounting rules',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Data Engineer role',
          status: 'missing',
          description: 'Let someone set up and run data warehouse pipelines',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Top-up Specialist role',
          status: 'missing',
          description:
            'Let someone create and manage balance top-ups and view balance and payouts',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Identity Analyst and Identity View Only roles',
          status: 'missing',
          description:
            'Let someone manage, or only view, identity verification sessions',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Dispute Analyst role',
          status: 'not_applicable',
          description:
            'Let someone view disputes, submit evidence and accept them',
          note: 'Card disputes',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Terminal Specialist and Terminal Operator roles',
          status: 'not_applicable',
          description:
            'Let someone manage card readers, or take in-person payments on one',
          note: 'Card readers',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Financial Connections Specialist role',
          status: 'not_applicable',
          description:
            'Let someone manage the settings and objects for sharing bank account data',
          note: 'Bank account data',
          docs: 'get-started/account/teams/roles',
        },
        {
          name: 'Issuing roles',
          status: 'not_applicable',
          description:
            'Assign card-issuing roles to cardholders and support agents through single sign-on',
          note: 'Card issuing',
          docs: 'get-started/account/sso/okta',
        },
      ],
    },
    {
      name: 'API keys',
      features: [
        {
          name: 'API keys page',
          status: 'supported',
          description:
            "See the account's publishable, secret and restricted keys on one page",
          note: "Developers > API keys lists each key's masked token, status, created and last used; secret keys only",
          docs: 'keys',
        },
        {
          name: 'Create a secret key',
          status: 'supported',
          description:
            'Create a named key with full access, after confirming a code sent by email or text',
          note: 'Developers > Create key makes a named key; no confirmation code is asked for',
          docs: 'keys',
        },
        {
          name: 'One-time reveal in live mode',
          status: 'supported',
          description:
            'See a new live key once when it is made, and never again',
          note: "A new key's token is shown once to copy, then only in masked form",
          docs: 'keys',
        },
        {
          name: 'Key name and note',
          status: 'partial',
          description: 'Rename a key and keep a note of where it is stored',
          note: 'A key can be renamed; there is no note field',
          docs: 'keys',
        },
        {
          name: 'Expire a key',
          status: 'supported',
          description: 'Revoke a key so it stops working at once',
          note: 'A key can be set inactive or deleted, except the last active one',
          docs: 'keys',
        },
        {
          name: 'Rotate a key',
          status: 'partial',
          description:
            'Swap a key for a new one, now or after a grace period in which both work',
          note: 'Roll replaces the token at once; there is no grace period',
          docs: 'keys',
        },
        {
          name: 'Request logs per key',
          status: 'missing',
          description:
            'Jump from a key to the list of API requests made with it',
          note: 'Only a last used date is shown',
          docs: 'keys',
        },
        {
          name: 'Live and sandbox key toggle',
          status: 'missing',
          description:
            'Switch the keys page between sandbox keys and live keys',
          docs: 'keys',
        },
        {
          name: 'Sandbox keys',
          status: 'partial',
          description: 'Create, reveal and revoke keys inside each sandbox',
          note: 'A test instance has its own keys page to create and revoke keys; a token cannot be shown again',
          docs: 'sandboxes/dashboard/manage-access',
        },
        {
          name: 'CLI login keys',
          status: 'partial',
          description:
            "Have the CLI's browser pairing create a short-lived key that shows on the keys page",
          note: 'zoneless agent setup creates keys after approval in a browser, on Zoneless Cloud; they do not expire',
          docs: 'events/set-up-events',
        },
        {
          name: 'Create a restricted key',
          status: 'missing',
          description:
            'Create a key and choose none, read or write access for each API resource',
          docs: 'keys/restricted-api-keys',
        },
        {
          name: 'Connect permissions on restricted keys',
          status: 'missing',
          description:
            'Choose separately what a restricted key may do on connected accounts',
          docs: 'keys/restricted-api-keys',
        },
        {
          name: 'Duplicate a key',
          status: 'missing',
          description:
            "Copy a restricted key's name and permissions as the start of a new one",
          docs: 'keys/restricted-api-keys',
        },
        {
          name: 'Edit key permissions',
          status: 'missing',
          description:
            "Change a restricted key's permissions after looking at its failed requests",
          docs: 'keys/restricted-api-keys',
        },
        {
          name: 'Permissions reference',
          status: 'missing',
          description: 'Look up which permission each API endpoint needs',
          docs: 'keys/permissions-reference',
        },
        {
          name: 'Webhook and destination permissions',
          status: 'missing',
          description:
            'Give a restricted key read or write access to webhook endpoints as a named permission',
          docs: 'events/manage-webhook-endpoints',
        },
        {
          name: 'Limited-access keys',
          status: 'missing',
          description:
            'Have a key that has moved no money for months lose payout and transfer rights until restored',
          docs: 'keys',
        },
        {
          name: 'Agent-tagged keys',
          status: 'missing',
          description:
            'Mark a key as used by an AI agent so its sensitive actions fall under approval rules',
          docs: 'keys',
        },
        {
          name: 'Managed keys from hosting platforms (preview)',
          status: 'missing',
          description:
            "See keys made by a hosting platform's integration under its name, and expire them",
          docs: 'keys/managed-api-keys',
        },
        {
          name: 'Organisation keys',
          status: 'missing',
          description:
            'Create keys for a whole organisation that can act on any of its accounts',
          docs: 'keys/organization-api-keys',
        },
      ],
    },
    {
      name: 'API key access policies',
      features: [
        {
          name: 'IP address policy',
          status: 'missing',
          description:
            'Create a named policy that lets a key be used only from listed IP addresses or ranges',
          docs: 'keys',
        },
        {
          name: 'Advanced policy',
          status: 'missing',
          description:
            'Allow only chosen networks and countries, and block VPNs, proxies or Tor',
          docs: 'keys',
        },
        {
          name: 'Apply or remove a policy',
          status: 'missing',
          description: 'Attach a policy to a key, or set the key back to none',
          docs: 'keys',
        },
        {
          name: 'Update or delete a policy',
          status: 'missing',
          description:
            'Edit a policy, with the change reaching every key that uses it, or delete it',
          docs: 'keys',
        },
        {
          name: 'Blocked-request notification',
          status: 'missing',
          description: 'Be told when a policy blocks a request',
          docs: 'keys',
        },
      ],
    },
    {
      name: 'Events and webhooks',
      features: [
        {
          name: 'Create a webhook endpoint',
          status: 'supported',
          description:
            'Register a URL to receive events, choosing the event types, scope and API version',
          note: 'Developers > Add endpoint: URL, chosen or all events, and a description',
          docs: 'webhooks',
        },
        {
          name: 'Update, disable or delete an endpoint',
          status: 'supported',
          description: 'Edit an endpoint, pause it, or delete it',
          note: 'Developers: edit, disable, re-enable or delete an endpoint',
          docs: 'workbench/event-destinations',
        },
        {
          name: 'Reveal the signing secret',
          status: 'partial',
          description:
            "Show and copy an endpoint's signing secret from its page",
          note: 'The secret is shown once when the endpoint is created and cannot be shown again',
          docs: 'webhooks',
        },
        {
          name: 'Roll the signing secret',
          status: 'missing',
          description:
            'Replace a signing secret now, or keep the old one valid for a few days',
          docs: 'webhooks',
        },
        {
          name: 'Automatic retries',
          status: 'supported',
          description: 'Have failed deliveries retried over the following days',
          note: 'The API retries a failed delivery with backoff for up to three days',
          docs: 'events/how-events-work',
        },
        {
          name: 'Add missing event types',
          status: 'partial',
          description:
            'Add event types to an existing endpoint, then recover earlier events from the events list',
          note: "An endpoint's event list can be edited; earlier events cannot be sent again",
          docs: 'events/how-events-work',
        },
        {
          name: 'Endpoint limit',
          status: 'supported',
          description:
            'Register several endpoints, up to a set number per account',
          note: 'Several endpoints can be registered; no limit is set',
          docs: 'events/how-events-work',
        },
        {
          name: 'Trigger test events',
          status: 'partial',
          description:
            'Fire real events at an endpoint by creating objects in the dashboard or with a command',
          note: 'Actions in a test dashboard send real events to endpoints; no trigger command or test button',
          docs: 'webhooks',
        },
        {
          name: 'Endpoint overview',
          status: 'missing',
          description: 'See a summary of recent activity for one endpoint',
          docs: 'workbench/overview',
        },
        {
          name: 'Event deliveries tab',
          status: 'missing',
          description:
            'See each event sent to an endpoint as delivered, pending or failed, with every attempt',
          docs: 'workbench/event-destinations',
        },
        {
          name: 'Manual retry',
          status: 'missing',
          description: 'Retry a failed delivery from the list of deliveries',
          docs: 'workbench/event-destinations',
        },
        {
          name: 'Delivery error labels',
          status: 'missing',
          description:
            'See failures labelled by cause, such as a timeout or a 5xx, each with a suggested fix',
          docs: 'webhooks',
        },
        {
          name: 'Failed delivery email',
          status: 'missing',
          description: 'Get an email when a webhook delivery fails',
          docs: 'get-started/account/teams',
        },
        {
          name: 'Connect scope',
          status: 'missing',
          description:
            "Choose whether an endpoint hears events from the platform's account or from connected accounts",
          docs: 'webhooks',
        },
        {
          name: 'Endpoint version upgrade',
          status: 'missing',
          description:
            'Move an endpoint to a newer API version by running a second endpoint beside it and switching',
          docs: 'webhooks/versioning',
        },
        {
          name: 'Local forwarding',
          status: 'missing',
          description:
            "Forward the account's events to a local server with the CLI before a public URL exists",
          docs: 'events/set-up-events',
        },
        {
          name: 'Interactive endpoint builder',
          status: 'partial',
          description:
            'Follow an interactive docs page that puts together a working webhook handler in a chosen language',
          note: 'The docs have a webhooks guide with handler code; it is not interactive',
          docs: 'webhooks/quickstart',
        },
        {
          name: 'Missed-event notice (public preview)',
          status: 'missing',
          description:
            'See a notice in the developer tools when the system failed to create an event',
          docs: 'events/manage-webhook-endpoints',
        },
        {
          name: 'Organisation scope',
          status: 'missing',
          description:
            'Create an endpoint for an organisation that hears events from all of its accounts',
          docs: 'webhooks',
        },
        {
          name: 'Amazon EventBridge destination',
          status: 'missing',
          description: 'Send events straight to an AWS account and region',
          docs: 'event-destinations/eventbridge',
        },
        {
          name: 'Azure Event Grid destination',
          status: 'missing',
          description:
            'Send events straight to an Azure subscription and resource group',
          docs: 'event-destinations/eventgrid',
        },
        {
          name: 'Cloud destination status',
          status: 'missing',
          description:
            'See a cloud destination as active or disabled, including when it was switched off automatically',
          docs: 'event-destinations/eventbridge',
        },
      ],
    },
    {
      name: 'Workbench',
      features: [
        {
          name: 'Request logs tab',
          status: 'missing',
          description:
            'List recent API requests and their responses, with hints for fixing failures',
          docs: 'workbench/overview',
        },
        {
          name: 'Request log filters',
          status: 'missing',
          description:
            'Filter request logs by date, status, method, endpoint, source, error or resource ID',
          docs: 'workbench/overview',
        },
        {
          name: 'Errors tab',
          status: 'missing',
          description:
            'See recent errors grouped by type and endpoint, with counts and advice on fixing each',
          docs: 'workbench/overview',
        },
        {
          name: 'Events tab',
          status: 'partial',
          description:
            'List recent events and filter them by date, delivery status, type or resource ID',
          note: "Each object's page lists its 5 latest events; no events page, filters or payloads",
          docs: 'workbench/overview',
        },
        {
          name: 'Event detail and deliveries',
          status: 'missing',
          description:
            'Open an event to see its payload and every delivery attempt',
          docs: 'workbench/overview',
        },
        {
          name: 'Resend an event',
          status: 'missing',
          description:
            "Send an event to its endpoint again from the event's page",
          docs: 'events/how-events-work',
        },
        {
          name: 'Event retention tiers',
          status: 'missing',
          description:
            'Keep full event payloads and deliveries for weeks, and summaries for about a year',
          docs: 'events/how-events-work',
        },
        {
          name: 'Inspector',
          status: 'missing',
          description:
            'Open the JSON of any object, with a map of related objects and its logs and events',
          docs: 'workbench/overview',
        },
        {
          name: 'Auto-inspect',
          status: 'missing',
          description:
            'Have the inspector follow whichever object is on screen',
          docs: 'workbench/overview',
        },
        {
          name: 'Edit object in explorer',
          status: 'missing',
          description:
            'In a sandbox, send an inspected object to the API explorer ready to edit',
          docs: 'workbench/overview',
        },
        {
          name: 'Developer pane anywhere',
          status: 'missing',
          description:
            'Open a developer tools pane over any page with one key, and resize or minimise it',
          docs: 'workbench/overview',
        },
        {
          name: 'Notification tray',
          status: 'missing',
          description:
            'See critical API errors and event activity in a tray on the minimised pane',
          docs: 'workbench/overview',
        },
        {
          name: 'Shareable view link',
          status: 'missing',
          description:
            'Copy a URL that reopens the current developer view for a colleague',
          docs: 'workbench/overview',
        },
        {
          name: 'In-tool feedback',
          status: 'missing',
          description:
            'Send feature requests and bug reports from inside the developer tools',
          docs: 'workbench/overview',
        },
        {
          name: 'Access by role',
          status: 'missing',
          description:
            'Limit full use of the developer tools to administrators and developers',
          docs: 'workbench/overview',
        },
        {
          name: 'Overview: keys widget',
          status: 'missing',
          description:
            "See the account's keys in the developer tools and jump to manage them",
          docs: 'workbench/overview',
        },
        {
          name: 'Overview: API versions widget',
          status: 'missing',
          description:
            'See which API versions recent requests used, with the default and latest marked',
          docs: 'workbench/guides',
        },
        {
          name: 'Overview: activity graphs',
          status: 'missing',
          description:
            'See graphs of recent API requests and webhook deliveries for a chosen period',
          docs: 'workbench/overview',
        },
        {
          name: 'Health alerts',
          status: 'missing',
          description:
            'See a month of alerts on failure rates, volume and latency, with severity and duration',
          docs: 'workbench/health',
        },
        {
          name: 'Health insights',
          status: 'missing',
          description:
            'Read recommendations such as performance tips and upgrade notices',
          docs: 'workbench/health',
        },
        {
          name: 'Organisation health alerts',
          status: 'missing',
          description:
            'See alerts for every account in an organisation, each tagged with its account',
          docs: 'workbench/health',
        },
        {
          name: 'Browser shell',
          status: 'missing',
          description:
            'Run command-line style commands in the browser, with tab completion and history',
          docs: 'workbench/shell',
        },
        {
          name: 'Split shell panes',
          status: 'missing',
          description: 'Open several shell sessions side by side',
          docs: 'workbench/shell',
        },
        {
          name: 'Listen for events in the shell',
          status: 'missing',
          description:
            "Watch the account's incoming events stream into the browser shell",
          docs: 'workbench/shell',
        },
        {
          name: 'Shell navigation commands',
          status: 'missing',
          description:
            'Move between dashboard pages and see who is signed in with shell commands',
          docs: 'workbench/shell',
        },
        {
          name: 'Shell keyboard shortcuts',
          status: 'missing',
          description:
            'Use set shortcuts to edit the prompt, clear the shell and open panes',
          docs: 'workbench/overview',
        },
        {
          name: 'API explorer',
          status: 'missing',
          description:
            'Build a request by picking a resource and method, filling in its parameters and running it',
          docs: 'workbench/shell',
        },
        {
          name: 'Print SDK code',
          status: 'missing',
          description:
            'Turn the built request into a code snippet in a chosen language',
          docs: 'workbench/shell',
        },
        {
          name: 'Agent tool call logs',
          status: 'missing',
          description:
            'Review calls made through the AI agent tool server, with status, arguments and response',
          docs: 'workbench/overview',
        },
        {
          name: 'Extension runs tab',
          status: 'missing',
          description:
            'See the status, input, output and errors of custom extension runs',
          docs: 'workbench/guides',
        },
        {
          name: 'Inspect a workflow run',
          status: 'missing',
          description:
            'Open a workflow step in the developer tools to read its logs',
          docs: 'workbench/guides',
        },
        {
          name: 'Developer preferences',
          status: 'missing',
          description:
            'Choose between the new developer tools and the older developer pages',
          docs: 'workbench/overview',
        },
      ],
    },
    {
      name: 'Search',
      features: [
        {
          name: 'Global search bar',
          status: 'partial',
          description:
            'Search payments, customers, invoices, payouts, products and connected accounts from any page',
          note: 'The top-bar search finds connected accounts only, by name, email or ID',
          docs: 'dashboard/search',
        },
        {
          name: 'Full results view',
          status: 'missing',
          description:
            'Open every match grouped by kind of object, then expand a group into a sortable table',
          docs: 'dashboard/search',
        },
        {
          name: 'Jump to object by ID',
          status: 'partial',
          description: "Paste an object's ID and land on that object's page",
          note: "A connected account's ID finds that account in search; no other IDs are recognised",
          docs: 'dashboard/search',
        },
        {
          name: 'Plain-term search',
          status: 'partial',
          description:
            'Search by everyday details such as a business name or email, with no special syntax',
          note: 'Connected accounts by name or email only',
          docs: 'dashboard/search',
        },
        {
          name: 'Flexible date terms',
          status: 'missing',
          description:
            'Type dates in several formats, including phrases such as "last week"',
          docs: 'dashboard/search',
        },
        {
          name: 'Field filters',
          status: 'missing',
          description:
            'Limit a search term to one field, such as amount, email, status or currency',
          docs: 'dashboard/search',
        },
        {
          name: 'Range operators',
          status: 'missing',
          description:
            'Search amounts and dates with greater-than, less-than and ranges',
          docs: 'dashboard/search',
        },
        {
          name: 'Object type filter',
          status: 'missing',
          description:
            'Limit results to one kind of object, such as payments, customers or invoices',
          docs: 'dashboard/search',
        },
        {
          name: 'State filter',
          status: 'missing',
          description:
            'Limit results by state, such as paid, refunded, active or recurring',
          docs: 'dashboard/search',
        },
        {
          name: 'Combined and negated terms',
          status: 'missing',
          description:
            'Join several terms to narrow a search, and exclude matches with a leading hyphen',
          docs: 'dashboard/search',
        },
        {
          name: 'Exact phrase search',
          status: 'missing',
          description: 'Put words in quotation marks to match the whole phrase',
          docs: 'dashboard/search',
        },
        {
          name: 'Metadata search',
          status: 'missing',
          description:
            'Find objects by a metadata value, or by a key and its value',
          docs: 'dashboard/search',
        },
        {
          name: 'Risk level filter',
          status: 'missing',
          description: 'Filter payments by the fraud risk level given to them',
          docs: 'dashboard/search',
        },
        {
          name: 'Profile filter',
          status: 'missing',
          description: 'Find a business by the handle of its public profile',
          docs: 'dashboard/search',
        },
        {
          name: 'Organisation-wide search',
          status: 'missing',
          description:
            'Search every account in an organisation at once, or only the current one',
          docs: 'dashboard/search',
        },
        {
          name: 'Shareable search URLs',
          status: 'missing',
          description:
            'Bookmark a search or send its address to a colleague, since the query is in the URL',
          docs: 'dashboard/search',
        },
        {
          name: 'Card and account number search',
          status: 'not_applicable',
          description:
            'Find objects by the last four digits, brand or expiry of a card or bank account',
          note: 'Card and bank account details',
          docs: 'dashboard/search',
        },
      ],
    },
    {
      name: 'Account setup',
      features: [
        {
          name: 'Self-service registration',
          status: 'partial',
          description:
            'Create an account with an email and password and start testing at once',
          note: 'A setup wizard, or the CLI on Zoneless Cloud, creates the platform; sign-in is an API key, not a password',
          docs: 'get-started/account/set-up',
        },
        {
          name: 'Email verification',
          status: 'missing',
          description:
            "Confirm the account's email address from a verification email",
          docs: 'get-started/use-cases/startup',
        },
        {
          name: 'Business verification form',
          status: 'partial',
          description:
            'Go live by giving business, tax and personal details and agreeing to the terms',
          note: 'Connected accounts complete hosted onboarding; the platform itself has no verification step',
          docs: 'get-started/account/set-up',
        },
        {
          name: 'Follow-up verification requests',
          status: 'partial',
          description:
            'Be asked for more information as the account uses more services',
          note: 'Connected accounts get an identity task once payouts pass a set volume; the platform sends the link',
          docs: 'get-started/account/set-up',
        },
        {
          name: 'Public business information',
          status: 'partial',
          description:
            'Set the business name, website, support contacts and address that customers see',
          note: 'Business name, logo and terms and privacy links in Settings; no support email, phone or address',
          docs: 'get-started/account/set-up',
        },
        {
          name: 'Country locked after activation',
          status: 'missing',
          description:
            'Be told the business country is fixed once live, so another country needs a new account',
          docs: 'get-started/account/set-up',
        },
        {
          name: 'Change password',
          status: 'missing',
          description: 'Change the sign-in password from personal details',
          note: 'Sign-in is by API key or one-time link; there are no passwords',
          docs: 'get-started/account/set-up',
        },
        {
          name: 'Two-factor authentication',
          status: 'missing',
          description:
            'Add a passkey, security key, authenticator app or text message as a second sign-in step',
          docs: 'get-started/account/checklist',
        },
        {
          name: 'Phone verification',
          status: 'missing',
          description: 'Verify a phone number for the account in its settings',
        },
        {
          name: 'Email notification preferences',
          status: 'missing',
          description: 'Choose, per person, which account events send an email',
          docs: 'get-started/account/checklist',
        },
        {
          name: 'SMS account health alerts',
          status: 'missing',
          description:
            "Opt in to text messages about critical changes to the account's health",
          docs: 'get-started/account/checklist',
        },
        {
          name: 'Payout destination and schedule review',
          status: 'partial',
          description:
            'Check where payouts go, the default currency and the payout schedule before going live',
          note: 'Settings shows the payout wallet and lets it be changed; there is no payout schedule',
          docs: 'get-started/account/checklist',
        },
        {
          name: 'Default API version setting',
          status: 'missing',
          description:
            'See which API version the account uses by default, and upgrade it',
          docs: 'get-started/checklist/go-live',
        },
        {
          name: 'Additional accounts',
          status: 'partial',
          description:
            'Open further separate accounts under the same sign-in, each with its own details and payouts',
          note: 'On Zoneless Cloud the CLI can create another platform; nothing in the dashboard does',
          docs: 'get-started/account/multiple-accounts',
        },
        {
          name: 'Authenticated support requests',
          status: 'missing',
          description:
            'Send a support request from inside the dashboard so it is tied to a signed-in person',
          docs: 'security',
        },
        {
          name: 'Close account',
          status: 'missing',
          description: 'Close the account at any time from its settings',
          docs: 'get-started/account/set-up',
        },
      ],
    },
    {
      name: 'Security and audit',
      features: [
        {
          name: 'Security history',
          status: 'missing',
          description:
            'Review months of team activity and sensitive account changes, such as sign-ins',
          docs: 'get-started/account/teams',
        },
        {
          name: 'Security history filters and export',
          status: 'missing',
          description:
            'Filter the audit log by date or kind of action and export it as a CSV',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Login monitoring',
          status: 'missing',
          description:
            'Have sign-ins checked against usual devices and addresses, with failed attempts recorded',
          docs: 'security',
        },
        {
          name: 'Unknown-device login emails',
          status: 'missing',
          description:
            'Get an email when the account is opened from an unfamiliar device or address',
          docs: 'security',
        },
        {
          name: 'Leaked key scanning',
          status: 'missing',
          description:
            'Be told to roll an API key when it is found exposed on the public internet',
          docs: 'security',
        },
        {
          name: 'Activity log streaming (private preview)',
          status: 'missing',
          description:
            "Stream audit activity as files to the business's own cloud storage bucket",
          docs: 'security/logs-and-alerts',
        },
        {
          name: 'Log destination form (private preview)',
          status: 'missing',
          description:
            'Add a storage bucket as a log destination and copy the access policy it needs',
          docs: 'security/logs-and-alerts/get-started',
        },
        {
          name: 'Audit reports for customers',
          status: 'missing',
          description:
            "Request the provider's SOC 1 and SOC 2 reports and read a public SOC 3 report",
          docs: 'security',
        },
        {
          name: 'PGP keys for email',
          status: 'missing',
          description:
            'Encrypt email to the provider, or check its signed messages, with published PGP keys',
          docs: 'security',
        },
        {
          name: 'PCI self-assessment help',
          status: 'not_applicable',
          description:
            'Be told which card compliance form applies and get help filling it in',
          note: 'Card data compliance',
          docs: 'security',
        },
        {
          name: 'Compliance documents page',
          status: 'not_applicable',
          description:
            'See which compliance documents the business has to provide',
          note: 'Card compliance documents',
          docs: 'security/guide',
        },
      ],
    },
    {
      name: 'Sandboxes and testing',
      features: [
        {
          name: 'Create a sandbox',
          status: 'partial',
          description:
            'Create a named, separate test environment from the account picker',
          note: 'Test mode is a separate instance; the CLI sets up one test platform on Zoneless Cloud. None from the dashboard',
          docs: 'sandboxes/dashboard/manage',
        },
        {
          name: 'Blank sandbox',
          status: 'partial',
          description: 'Start a sandbox with nothing copied into it',
          note: 'A test instance starts empty; it is not created from the dashboard',
          docs: 'sandboxes/dashboard/sandbox-settings',
        },
        {
          name: 'Open and manage sandboxes',
          status: 'partial',
          description:
            'List sandboxes, open one, and see a banner marking the dashboard as a sandbox',
          note: 'A bar marks a test instance; there is no list of sandboxes to open',
          docs: 'sandboxes/dashboard/manage',
        },
        {
          name: 'Legacy test mode',
          status: 'partial',
          description: 'Keep using a single test environment beside live mode',
          note: 'Test mode belongs to a whole instance, set in its configuration; there is no switch in the dashboard',
          docs: 'sandboxes',
        },
        {
          name: 'Simulated top-up',
          status: 'supported',
          description:
            'In a sandbox, type an amount to pretend to add funds to the balance',
          note: 'Add funds > Add test USDC, on a test instance with simulated settlement',
          docs: 'get-started/account/add-funds',
        },
        {
          name: 'CLI sign-in to a sandbox',
          status: 'partial',
          description:
            'Sign the CLI in to a chosen sandbox by approving it in the browser',
          note: 'zoneless agent setup approves live and test keys in a browser, on Zoneless Cloud only',
          docs: 'sandboxes/dashboard/manage',
        },
        {
          name: 'Switch to live from the sandbox banner',
          status: 'missing',
          description:
            'Go from a sandbox to the live account with a switch in the banner',
        },
        {
          name: 'Copy live settings',
          status: 'missing',
          description:
            "Start a sandbox as a copy of the live account's settings, after which the two can differ",
          docs: 'sandboxes/dashboard/sandbox-settings',
        },
        {
          name: 'Sandbox API version',
          status: 'missing',
          description:
            "Pick a sandbox's default API version and change it later without touching live",
          docs: 'sandboxes/dashboard/sandbox-settings',
        },
        {
          name: 'Rename or edit a sandbox',
          status: 'missing',
          description:
            "Change a sandbox's name and details such as its branding",
          docs: 'sandboxes/dashboard/manage',
        },
        {
          name: 'Delete a sandbox',
          status: 'missing',
          description:
            'Delete a sandbox for good, with all its data and access',
          docs: 'sandboxes/dashboard/manage',
        },
        {
          name: 'Sandbox access level',
          status: 'missing',
          description:
            'Set each sandbox as private, open to developers, or open to the whole team',
          docs: 'sandboxes/dashboard/manage-access',
        },
        {
          name: 'Sandbox-only invitations',
          status: 'missing',
          description:
            'Invite someone to one sandbox with a role that differs from their live role, or with no live access',
          docs: 'sandboxes/dashboard/manage-access',
        },
        {
          name: 'External collaborators',
          status: 'missing',
          description:
            'Give an agency or partner access to a sandbox without showing them live data',
          docs: 'sandboxes',
        },
        {
          name: 'Anonymous sandbox from the CLI',
          status: 'missing',
          description:
            'Create a working sandbox with keys from the command line without signing up',
          docs: 'sandboxes',
        },
        {
          name: 'Skip pending balance in tests',
          status: 'missing',
          description:
            'Use special test values that put funds straight into the available balance',
          docs: 'testing',
        },
        {
          name: 'Test emails in a sandbox',
          status: 'missing',
          description:
            'Get real transaction emails in a sandbox, only at specially marked test addresses',
          docs: 'testing',
        },
        {
          name: 'Preview customer portal in sandbox',
          status: 'missing',
          description:
            'Preview the customer portal while setting it up, and open it as a sandbox customer',
          docs: 'mobile/digital-goods/customer-portal',
        },
        {
          name: 'Copy sandbox resources to live',
          status: 'missing',
          description:
            'Be offered a copy of sandbox objects, such as products and payment links, into live mode',
          docs: 'sandboxes/claimable-sandboxes',
        },
        {
          name: 'Claim a prebuilt sandbox',
          status: 'missing',
          description:
            'Follow a link from an app-building platform to claim a ready-made sandbox into an account',
          docs: 'sandboxes/claimable-sandboxes',
        },
        {
          name: 'Organisation sandbox',
          status: 'missing',
          description:
            'Create a test copy of a whole organisation, mirrored or empty',
          docs: 'sandboxes/dashboard/organizations',
        },
        {
          name: 'Test payment details',
          status: 'not_applicable',
          description:
            'Type published test card numbers into any payment form to simulate outcomes',
          note: 'Test card numbers; checkout has a test wallet instead',
          docs: 'testing',
        },
      ],
    },
    {
      name: 'No-code product flows',
      features: [
        {
          name: 'Create a payment link',
          status: 'supported',
          description:
            'Make a shareable payment link for an existing or new product from the dashboard',
          note: 'Payment Links builder with a live preview; a product can be added inline',
          docs: 'get-started/use-cases/startup',
        },
        {
          name: 'Copy and share a link',
          status: 'supported',
          description:
            'Copy a payment link to put in emails, messages and posts',
          note: "Copy the URL from the list or from the link's page",
          docs: 'get-started/use-cases/startup',
        },
        {
          name: 'Create a product and price',
          status: 'supported',
          description: 'Add a product with a price from the dashboard',
          note: 'Product Catalog: a product with a one-time or recurring USDC price',
          docs: 'get-started/use-cases/saas-subscriptions',
        },
        {
          name: 'Invoices list',
          status: 'partial',
          description:
            'Track invoice status, filter, export as CSV, download PDFs and duplicate invoices',
          note: 'Invoices list with a status filter; no export, PDF download or duplicate',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Invoice editor with live preview',
          status: 'missing',
          description:
            'Build an invoice while previewing its PDF, email and payment page',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Finalise and send an invoice',
          status: 'missing',
          description:
            'Send an invoice to chosen people, with a link to its hosted page or on a set date',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Edit a sent invoice',
          status: 'missing',
          description:
            'Revise an invoice after sending it and tell the customer',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Invoice reminders',
          status: 'missing',
          description:
            'Have reminder emails go out at chosen intervals while a one-off invoice is unpaid',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Receivables ageing report',
          status: 'missing',
          description: 'See unpaid invoices grouped by how old they are',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'No-code customer portal link',
          status: 'missing',
          description:
            'Switch on a portal link where customers enter their email and get a sign-in link',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Customer portal configuration',
          status: 'missing',
          description:
            'Choose what customers can do in the portal and which products they can switch to',
          docs: 'mobile/digital-goods/customer-portal',
        },
        {
          name: 'Payment methods settings',
          status: 'missing',
          description:
            'Turn individual payment methods on or off for the account',
          note: 'USDC on Solana is the only payment method',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Bank debit retries and scheduled payments',
          status: 'not_applicable',
          description:
            'Retry failed bank debits automatically and let customers pick a later payment date',
          note: 'Bank debits',
          docs: 'get-started/use-cases/invoices',
        },
        {
          name: 'Reader ordering and registration',
          status: 'not_applicable',
          description:
            'Order card readers and register one by its serial number',
          note: 'Card readers',
          docs: 'get-started/use-cases/in-person-payments',
        },
      ],
    },
    {
      name: 'Balance funding',
      features: [
        {
          name: 'Add funds to the balance',
          status: 'supported',
          description:
            'Top up the balance from outside, following details shown on screen',
          note: "Balances > Add funds: send USDC to the platform's deposit address and the page watches for it",
          docs: 'get-started/account/add-funds',
        },
        {
          name: 'Reserve for refunds and disputes',
          status: 'missing',
          description:
            'Hold funds in a separate balance that is never paid out and covers a shortfall',
          docs: 'get-started/account/add-funds',
        },
        {
          name: 'Minimum balance and payout schedule',
          status: 'missing',
          description:
            'Keep a minimum balance back from automatic payouts and choose the payout schedule',
          docs: 'get-started/account/add-funds',
        },
        {
          name: 'Confirm a transfer with a receipt',
          status: 'not_applicable',
          description:
            "Mark a bank transfer as sent and upload the bank's confirmation to speed up crediting",
          note: 'Bank transfer confirmation',
          docs: 'get-started/account/add-funds',
        },
        {
          name: 'Link an external bank account',
          status: 'not_applicable',
          description:
            'Give the provider read access to a bank account for payout checks, risk reviews and financing',
          note: 'Bank accounts',
          docs: 'get-started/account/linked-external-accounts',
        },
        {
          name: 'Manage linked accounts',
          status: 'not_applicable',
          description:
            'See linked bank accounts and what is shared, remove one, and renew consent',
          note: 'Bank accounts',
          docs: 'get-started/account/linked-external-accounts',
        },
      ],
    },
    {
      name: 'Custom email domain',
      features: [
        {
          name: 'Add a sending domain',
          status: 'missing',
          description:
            "Register the business's own domain as the sender of invoices, receipts and payment emails",
          note: 'Zoneless sends no email',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'DNS verification',
          status: 'missing',
          description:
            'See the DNS records to add and a verified badge once they resolve',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'DNS problem checker',
          status: 'missing',
          description: 'Press a button to see which DNS records are wrong',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'Ongoing DNS monitoring',
          status: 'missing',
          description:
            'Be warned when a record breaks, with time to fix it before sending falls back',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'DMARC requirement',
          status: 'missing',
          description:
            'Follow guidance to publish a DMARC policy before using a custom domain',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'Send a test email',
          status: 'missing',
          description: 'Send a test message from the verified domain',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'Fixed sender usernames',
          status: 'missing',
          description:
            'Have mail sent from set addresses such as billing, receipts and support',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'Replies to support address',
          status: 'missing',
          description:
            "Have customers' replies go to the support email in the public details",
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'Switch or remove domain',
          status: 'missing',
          description:
            'Change to another verified domain, go back to the default, or remove a domain',
          docs: 'get-started/account/email-domain',
        },
        {
          name: 'One domain on several accounts',
          status: 'missing',
          description: 'Verify the same domain for more than one account',
          docs: 'get-started/account/email-domain',
        },
      ],
    },
    {
      name: 'Statement descriptors',
      features: [
        {
          name: 'Static statement descriptor',
          status: 'not_applicable',
          description:
            'Set the text customers see on their bank or card statement for every charge',
          note: 'Text on card and bank statements',
          docs: 'get-started/account/statement-descriptors',
        },
        {
          name: 'Shortened descriptor prefix',
          status: 'not_applicable',
          description:
            'Set a short prefix that is joined to a per-charge suffix on card statements',
          note: 'Text on card and bank statements',
          docs: 'get-started/account/statement-descriptors',
        },
        {
          name: 'Per-invoice or per-product override',
          status: 'not_applicable',
          description:
            'Replace the default statement text on one invoice or product',
          note: 'Text on card and bank statements',
          docs: 'get-started/account/statement-descriptors',
        },
        {
          name: 'Japanese descriptors',
          status: 'not_applicable',
          description: 'Set kanji and kana statement text for Japanese cards',
          note: 'Text on card statements',
          docs: 'get-started/account/statement-descriptors',
        },
      ],
    },
    {
      name: 'Public profile',
      features: [
        {
          name: 'Create a public profile',
          status: 'missing',
          description:
            'Publish a business identity with a name, handle, description, logo and contact details',
          docs: 'get-started/account/profile',
        },
        {
          name: 'Edit profile',
          status: 'missing',
          description: "Change the profile's details from settings",
          docs: 'get-started/account/profile',
        },
        {
          name: 'Where the profile appears',
          status: 'missing',
          description:
            'Have the profile shown on its own page, in search, on invoices and in a directory',
          docs: 'get-started/account/profile',
        },
        {
          name: 'Private profile toggle',
          status: 'missing',
          description:
            'Hide the profile from search while its address still works, and hide chosen fields',
          docs: 'get-started/account/profile',
        },
        {
          name: 'Payment link on profile',
          status: 'missing',
          description:
            'Attach a pay-what-you-choose link so other businesses can pay through the profile',
          docs: 'get-started/account/profile',
        },
        {
          name: 'Nonprofit indicator',
          status: 'missing',
          description: 'Show a badge once nonprofit status has been verified',
          docs: 'get-started/account/profile',
        },
        {
          name: 'Subscriber retention indicator',
          status: 'missing',
          description:
            'Opt in to a badge given when subscriber churn is among the lowest of similar businesses',
          docs: 'get-started/account/profile',
        },
      ],
    },
    {
      name: 'Checklists and guidance',
      features: [
        {
          name: 'Use-case walkthroughs',
          status: 'partial',
          description:
            'Follow guides for common kinds of business, from sign-up to going live',
          note: 'The docs have quickstarts and a marketplace guide; few kinds of business are covered',
          docs: 'get-started/use-cases',
        },
        {
          name: 'Account checklist',
          status: 'missing',
          description:
            'Tick off a list of things to do before launch, saved in the browser',
          docs: 'get-started/account/checklist',
        },
        {
          name: 'Go-live checklist',
          status: 'missing',
          description:
            'Tick off integration checks such as error handling, logging, live webhooks and key rotation',
          docs: 'get-started/checklist/go-live',
        },
        {
          name: 'Website checklist',
          status: 'missing',
          description:
            'Tick off what a selling website should show, such as contact details and policies',
          docs: 'get-started/checklist/website',
        },
        {
          name: 'API announcements list',
          status: 'missing',
          description: 'Join a mailing list for changes to the API',
          docs: 'get-started/checklist/go-live',
        },
      ],
    },
    {
      name: 'Developer ecosystem',
      features: [
        {
          name: 'Developer resources hub',
          status: 'supported',
          description:
            'Find the CLI, SDKs, API reference, agent tools and guides in one place',
          note: 'Docs site: guides, the API reference with SDK examples, and agent quickstarts',
          docs: 'development',
        },
        {
          name: 'First request in the browser',
          status: 'missing',
          description:
            'Send a first API request from the browser, then see it in logs and events',
          docs: 'get-started/api-request',
        },
        {
          name: 'Batch jobs (public preview)',
          status: 'missing',
          description:
            'Run many API requests in the background from one uploaded file',
          docs: 'development',
        },
        {
          name: 'Infrastructure as code',
          status: 'missing',
          description: "Manage the account's resources with Terraform",
          docs: 'development',
        },
        {
          name: 'Apps and extensions',
          status: 'missing',
          description:
            'Extend the dashboard and product logic with installable apps and custom extensions',
          docs: 'development',
        },
      ],
    },
    {
      name: 'Privacy',
      features: [
        {
          name: 'Find and copy a customer ID',
          status: 'partial',
          description:
            'Find a customer by search or in the customers page and copy their ID',
          note: 'The customers list and customer page show the ID to copy; customers cannot be searched',
          docs: 'privacy/redaction/example',
        },
        {
          name: 'Redaction jobs (public preview)',
          status: 'missing',
          description:
            "Remove a person's data for good by naming their customer record; related records follow",
          docs: 'privacy/redaction',
        },
        {
          name: 'Validation before redaction',
          status: 'missing',
          description:
            'Have a job check every related object and list what blocks it before anything is removed',
          docs: 'privacy/redaction',
        },
        {
          name: 'Automatic fixes',
          status: 'missing',
          description:
            'Let a job cancel, detach or delete blocking objects itself when it runs',
          docs: 'privacy/redaction',
        },
        {
          name: 'Redacted placeholders',
          status: 'missing',
          description:
            'See a placeholder where personal data was removed, on objects that can no longer change',
          docs: 'privacy/redaction',
        },
        {
          name: 'Waiting period on transactions',
          status: 'missing',
          description:
            'Redact most transactions only some months after they were made',
          docs: 'privacy/redaction',
        },
        {
          name: 'Guest customer redaction by request',
          status: 'missing',
          description:
            'Ask support to redact guest customers, which cannot be done alone',
          docs: 'privacy/redaction',
        },
        {
          name: 'Deletion request guidance',
          status: 'missing',
          description:
            "Follow guidance on whether to delete or redact a person's data",
          docs: 'privacy/deletion-requests',
        },
      ],
    },
    {
      name: 'Files',
      features: [
        {
          name: 'File uploads',
          status: 'missing',
          description:
            'Upload files such as identity documents and refer to them from other objects',
          docs: 'file-upload',
        },
        {
          name: 'File download links',
          status: 'missing',
          description:
            'Make a link that lets someone download an uploaded file without signing in',
          docs: 'file-upload',
        },
        {
          name: 'PDF validation on upload',
          status: 'missing',
          description:
            'Have uploaded PDFs checked for a valid format, with advice when one is rejected',
          docs: 'file-upload',
        },
      ],
    },
    {
      name: 'Data migration',
      features: [
        {
          name: 'Continued data access',
          status: 'supported',
          description:
            "Keep reading the account's data in the dashboard after it stops taking payments",
          note: "A self-hosted instance keeps its data in the platform's own database",
          docs: 'get-started/data-migrations/pan-export',
        },
        {
          name: 'Customers export with IDs',
          status: 'missing',
          description:
            'Filter the customers list and export it with the ID column',
          docs: 'get-started/data-migrations/map-payment-data',
        },
        {
          name: 'Self-serve copy between accounts',
          status: 'missing',
          description:
            'Copy all or some customers to another account, which has to accept the copy',
          docs: 'get-started/data-migrations/pan-copy-self-serve',
        },
        {
          name: 'Copy mapping file in Documents',
          status: 'missing',
          description:
            'Find the file that maps old IDs to new ones after a copy, in the Documents section',
          docs: 'get-started/data-migrations/pan-copy-self-serve',
        },
        {
          name: 'Import request form',
          status: 'not_applicable',
          description:
            'Ask the provider to import customers and saved card details from another processor',
          note: 'Moves saved card details',
          docs: 'get-started/data-migrations/pan-import',
        },
        {
          name: 'Secure transfer',
          status: 'not_applicable',
          description:
            'Have the previous processor upload encrypted card files to a secure server',
          note: 'Moves saved card details',
          docs: 'get-started/data-migrations/pan-import',
        },
        {
          name: 'Validation summary and approval',
          status: 'not_applicable',
          description:
            'Review a summary of the uploaded card data and approve it before the import runs',
          note: 'Moves saved card details',
          docs: 'get-started/data-migrations/pan-import',
        },
        {
          name: 'ID mapping file',
          status: 'not_applicable',
          description:
            'Get a file mapping old IDs to new ones after a card data import',
          note: 'Moves saved card details',
          docs: 'get-started/data-migrations/pan-import',
        },
        {
          name: 'Map to existing customers',
          status: 'not_applicable',
          description:
            'Supply a file pairing old customer IDs with existing ones so a card import makes no duplicates',
          note: 'Moves saved card details',
          docs: 'get-started/data-migrations/map-payment-data',
        },
        {
          name: 'Export to another processor',
          status: 'not_applicable',
          description:
            'Ask for card data to be sent, encrypted, to another processor',
          note: 'Card data export',
          docs: 'get-started/data-migrations/pan-export',
        },
        {
          name: 'Supplementary data upload',
          status: 'not_applicable',
          description:
            'Encrypt and upload extra files for a card data migration',
          note: 'Moves saved card details',
          docs: 'get-started/data-migrations/supplementary-data',
        },
      ],
    },
    {
      name: 'Accounting',
      features: [
        {
          name: 'QuickBooks Desktop export',
          status: 'missing',
          description:
            'Download payments, refunds, fees and payouts as a file QuickBooks Desktop can import',
          docs: 'accounting-integrations',
        },
        {
          name: 'Chart of accounts in the export',
          status: 'missing',
          description:
            'Have the export set up named ledger accounts when it is imported',
          docs: 'accounting-integrations',
        },
        {
          name: 'Account time zone for exports',
          status: 'missing',
          description:
            'Have export date ranges follow the time zone set on the account',
          docs: 'accounting-integrations',
        },
        {
          name: 'Accounting apps',
          status: 'missing',
          description:
            'Install apps or connectors that sync activity into accounting software',
          docs: 'accounting-integrations',
        },
        {
          name: 'Connected account exports',
          status: 'missing',
          description:
            "As a platform, open a connected account's dashboard and export its activity",
          docs: 'accounting-integrations',
        },
      ],
    },
    {
      name: 'Plans and fees',
      features: [
        {
          name: 'Plans and fees page',
          status: 'missing',
          description: 'See the rates of the pricing plan the account is on',
          docs: 'get-started/account/plans-and-fees',
        },
        {
          name: 'Invoice history',
          status: 'missing',
          description:
            'List the invoices and credit notes the provider issued to the account for its fees',
          docs: 'get-started/account/plans-and-fees/invoice-history',
        },
        {
          name: 'Download fee documents',
          status: 'missing',
          description: 'Download a fee invoice or credit note',
          docs: 'get-started/account/plans-and-fees/invoice-history',
        },
        {
          name: 'Monthly tax invoices',
          status: 'missing',
          description:
            "Get a tax invoice for each month's fees early in the next month",
          docs: 'get-started/account/plans-and-fees/invoice-history',
        },
        {
          name: 'Fees report by invoice',
          status: 'missing',
          description:
            'Filter the fees report to one fee invoice to reconcile it line by line',
          docs: 'get-started/account/plans-and-fees/invoice-history',
        },
        {
          name: 'Perks page',
          status: 'missing',
          description:
            'Browse partner offers open to the account from its settings',
        },
      ],
    },
    {
      name: 'Approvals',
      features: [
        {
          name: 'Approval rule',
          status: 'missing',
          description:
            'Require a second person to sign off a sensitive action before it takes effect',
          docs: 'account/approvals',
        },
        {
          name: 'Choice of governed actions',
          status: 'missing',
          description:
            'Cover actions such as changing the payout destination, inviting an admin, payments and refunds',
          docs: 'account/approvals',
        },
        {
          name: 'Rule conditions',
          status: 'missing',
          description:
            'Apply a rule only above an amount, for certain people, or above a rate of requests',
          docs: 'account/approvals',
        },
        {
          name: 'Require approval or block',
          status: 'missing',
          description:
            'Choose whether a matching action waits for review or is refused outright',
          docs: 'account/approvals',
        },
        {
          name: 'Designated reviewers',
          status: 'missing',
          description:
            'Name the reviewers one by one, or everyone who holds a role',
          docs: 'account/approvals',
        },
        {
          name: 'Reviewer notifications',
          status: 'missing',
          description:
            'Tell named reviewers by email and phone notification when something needs review',
          docs: 'account/approvals',
        },
        {
          name: 'Justification instructions',
          status: 'missing',
          description:
            'Show the person asking some guidance on what reason to give',
          docs: 'account/approvals',
        },
        {
          name: 'Rule lifecycle',
          status: 'missing',
          description:
            'Name a rule, save it switched off, then switch it on or off or delete it',
          docs: 'account/approvals',
        },
        {
          name: 'Requests queue',
          status: 'missing',
          description:
            "See approval requests by status, open one and approve or deny it, never one's own",
          docs: 'account/approvals',
        },
        {
          name: 'Automatic completion and expiry',
          status: 'missing',
          description:
            'Have approved actions run by themselves, denied ones dropped, and old requests expire',
          docs: 'account/approvals',
        },
        {
          name: 'Default rules for agent keys',
          status: 'missing',
          description:
            'Start with built-in rules that hold back refunds, payouts and money sent by AI agent keys',
          docs: 'account/approvals',
        },
        {
          name: 'Agent-key actions',
          status: 'missing',
          description:
            'Also hold back payouts, outbound transfers and currency conversions made with an agent key',
          docs: 'account/approvals',
        },
        {
          name: 'Approval audit trail',
          status: 'missing',
          description:
            'See rule changes and decisions in the security history, and affected requests in the log',
          docs: 'account/approvals',
        },
        {
          name: 'Single-user accounts',
          status: 'missing',
          description:
            'On an account of one person, save approval rules for agent keys only',
          docs: 'account/approvals',
        },
      ],
    },
    {
      name: 'Workflows',
      features: [
        {
          name: 'Visual workflow builder',
          status: 'missing',
          description:
            'Automate tasks of several steps on a canvas, with no code',
          docs: 'workflows',
        },
        {
          name: 'Event trigger',
          status: 'missing',
          description:
            'Start a workflow when a chosen event happens on the account',
          docs: 'workflows/triggers',
        },
        {
          name: 'Trigger conditions',
          status: 'missing',
          description:
            "Run only when the event's data meets conditions, such as an amount over a threshold",
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Recurring schedule trigger',
          status: 'missing',
          description:
            'Run every so many hours, days, weeks or months, with a start, an end and a time zone',
          docs: 'workflows/triggers',
        },
        {
          name: 'Next run display',
          status: 'missing',
          description:
            'See when a scheduled workflow next runs, and its schedule in plain words',
          docs: 'workflows/triggers',
        },
        {
          name: 'On-demand trigger',
          status: 'missing',
          description:
            'Start a workflow by hand from the dashboard, typing in its inputs',
          docs: 'workflows/triggers',
        },
        {
          name: 'Input fields',
          status: 'missing',
          description:
            'Define typed inputs for a workflow, with required flags and descriptions',
          docs: 'workflows/triggers',
        },
        {
          name: 'API actions as steps',
          status: 'missing',
          description:
            'Add most API operations as steps, filled in through a form',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Dynamic fields',
          status: 'missing',
          description:
            'Put values from the trigger or earlier steps into later steps',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Email a team member action',
          status: 'missing',
          description:
            'Send an internal email from a workflow, with data fields and a preview',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Condition step',
          status: 'missing',
          description: 'Stop or continue a run depending on a check',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Branches',
          status: 'missing',
          description:
            'Split a run into two or more paths, with a fallback path',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Loops',
          status: 'missing',
          description:
            'Repeat steps for each item of a list, with paging and nesting handled',
          docs: 'workflows/loops',
        },
        {
          name: 'Wait step',
          status: 'missing',
          description:
            'Pause a run for a time, until a date, or until something happens to an object',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Refresh data after a wait',
          status: 'missing',
          description:
            'Fetch objects again after a wait so later steps use current values',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Publish',
          status: 'missing',
          description: 'Publish a workflow so it starts answering its trigger',
          docs: 'workflows/set-up',
        },
        {
          name: 'Drafts',
          status: 'missing',
          description:
            'Edit a running workflow in a draft without touching the live version',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Version history',
          status: 'missing',
          description:
            'See every version that was live, note why it changed, and restore an old one',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Activate, deactivate, delete',
          status: 'missing',
          description: 'Pause a workflow, resume it or delete it for good',
          docs: 'workflows/set-up',
        },
        {
          name: 'Run history',
          status: 'missing',
          description: 'See recent runs marked as running, succeeded or failed',
          docs: 'workflows/set-up',
        },
        {
          name: 'Run details',
          status: 'missing',
          description:
            "Open a run to see the path it took and each step's inputs and errors",
          docs: 'workflows/set-up',
        },
        {
          name: 'Cancel a waiting run',
          status: 'missing',
          description: 'Stop a paused run from its page',
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Jump to developer logs',
          status: 'missing',
          description:
            "Open a step's request log, or the triggering object's JSON, in the developer tools",
          docs: 'workflows/set-up',
        },
        {
          name: 'Connect event source',
          status: 'missing',
          description:
            "As a platform, trigger on connected accounts' events and act on either account",
          docs: 'workflows/define-workflows',
        },
        {
          name: 'Run notifications',
          status: 'missing',
          description:
            'Receive webhook events when a run starts, succeeds or fails',
          docs: 'workflows/set-up',
        },
        {
          name: 'Built-in safeguards',
          status: 'missing',
          description:
            'Rely on retries of passing errors, protection from duplicates and a stop on runaway loops',
          docs: 'workflows',
        },
        {
          name: 'Starter templates',
          status: 'missing',
          description:
            'Open a ready-made workflow, such as flagging large orders, and save an edited copy',
          docs: 'workflows/use-cases',
        },
        {
          name: 'App-provided actions',
          status: 'missing',
          description:
            'Install an app and use its actions, including calls to outside services, as steps',
          docs: 'workflows/custom-actions',
        },
        {
          name: 'Build a custom action (preview)',
          status: 'missing',
          description:
            'Package a script or remote function as a workflow action inside an app',
          docs: 'workflows/custom-actions',
        },
        {
          name: 'Test in a sandbox',
          status: 'missing',
          description: 'Build and run workflows in a sandbox before going live',
          docs: 'workflows/set-up',
        },
      ],
    },
    {
      name: 'Custom roles',
      features: [
        {
          name: 'Create a custom role (private preview)',
          status: 'missing',
          description:
            'Build a named role from a chosen set of jobs, from blank or from a template',
          docs: 'get-started/account/teams/custom-roles',
        },
        {
          name: 'Job catalogue (private preview)',
          status: 'missing',
          description:
            'Pick from a list of jobs, such as refunding payments or viewing logs and events',
          docs: 'get-started/account/teams/custom-roles',
        },
        {
          name: 'Lower a permission to read-only (private preview)',
          status: 'missing',
          description:
            'Open a job and reduce one of its permissions from write to read',
          docs: 'get-started/account/teams/custom-roles',
        },
        {
          name: 'Assign a custom role (private preview)',
          status: 'missing',
          description:
            'Give a custom role to a team member the same way as a built-in one',
          docs: 'get-started/account/teams/custom-roles',
        },
        {
          name: 'Organisation-level custom roles (private preview)',
          status: 'missing',
          description:
            'Create a role in an organisation and assign it in any of its accounts',
          docs: 'get-started/account/teams/custom-roles',
        },
      ],
    },
    {
      name: 'Single sign-on',
      features: [
        {
          name: 'SAML 2.0 single sign-on',
          status: 'missing',
          description:
            "Let the team sign in through the company's identity provider, not with passwords",
          docs: 'get-started/account/sso',
        },
        {
          name: 'Domain ownership verification',
          status: 'missing',
          description:
            'Prove ownership of an email domain with a DNS record shown in settings',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Identity provider configuration',
          status: 'missing',
          description:
            "Enter the provider's sign-on URL, issuer ID and certificate for a domain",
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Configuration test wizard',
          status: 'missing',
          description:
            'Test the setup with a named email before saving, and get a specific error if it fails',
          docs: 'get-started/account/sso/troubleshooting',
        },
        {
          name: 'Enforcement mode',
          status: 'missing',
          description: 'Set single sign-on to off, optional or required',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Role assignment source',
          status: 'missing',
          description:
            'Choose whether roles come from the identity provider or are managed in the dashboard',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Just-in-time user creation',
          status: 'missing',
          description:
            "Have a person's user created the first time they sign in through single sign-on",
          docs: 'get-started/account/sso',
        },
        {
          name: 'Sign-in page SSO',
          status: 'missing',
          description:
            'Start single sign-on from the normal sign-in page by entering an email',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Identity-provider-initiated login',
          status: 'missing',
          description:
            "Sign in by clicking the app's tile in the identity provider",
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Direct SSO URL',
          status: 'missing',
          description:
            'Use an address naming the domain and account to sign straight in to that account',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Multi-account assertion',
          status: 'missing',
          description:
            'Grant roles in several accounts with one sign-in assertion',
          docs: 'get-started/account/sso/troubleshooting',
        },
        {
          name: 'Revoke access by assertion',
          status: 'missing',
          description: "Take a member's access away by sending a role of none",
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Revoke access by required mode',
          status: 'missing',
          description:
            'Take access away just by stopping the identity provider from signing a person in',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Certificate rotation',
          status: 'missing',
          description:
            'Add a second signing certificate, test it, make it the main one and delete the old one',
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Listed app in identity provider catalogue',
          status: 'missing',
          description:
            "Install a ready-made app from the identity provider's catalogue",
          docs: 'get-started/account/sso/okta',
        },
        {
          name: 'Provider-specific setup guides',
          status: 'missing',
          description:
            'Follow step-by-step guides for the common identity providers and for generic SAML',
          docs: 'get-started/account/sso/entra-id',
        },
        {
          name: 'Single logout (private preview)',
          status: 'missing',
          description: 'Have the identity provider sign team members out',
          docs: 'get-started/account/sso/entra-id',
        },
        {
          name: 'SSO for sandboxes',
          status: 'missing',
          description:
            'Grant sandbox roles through sign-in attributes that name the sandbox',
          docs: 'sandboxes/dashboard/manage-access',
        },
        {
          name: 'Lockout recovery',
          status: 'missing',
          description:
            'Have support loosen required single sign-on, after checks, when everyone is locked out',
          docs: 'get-started/account/sso/troubleshooting',
        },
        {
          name: 'Fixed session length',
          status: 'missing',
          description:
            'Have single sign-on sessions end after a set number of hours',
          docs: 'get-started/account/sso/troubleshooting',
        },
        {
          name: 'Consolidating SSO apps',
          status: 'missing',
          description:
            'Merge several per-account identity provider apps into one before forming an organisation',
          docs: 'get-started/account/orgs/sso-consolidation',
        },
      ],
    },
    {
      name: 'User provisioning (SCIM)',
      features: [
        {
          name: 'Enable SCIM',
          status: 'missing',
          description:
            'Turn on SCIM provisioning and copy its endpoint URL and key into the identity provider',
          docs: 'get-started/account/sso/scim',
        },
        {
          name: 'Automatic provisioning and removal',
          status: 'missing',
          description:
            'Have members appear before they first sign in, and be removed the moment they are deprovisioned',
          docs: 'get-started/account/sso/scim',
        },
        {
          name: 'Group sync',
          status: 'missing',
          description:
            "Sync the identity provider's groups and see them on a Groups page",
          docs: 'get-started/account/sso/group-role-assignments',
        },
        {
          name: 'Roles on groups',
          status: 'missing',
          description:
            'Give roles to a synced group so its members inherit them',
          docs: 'get-started/account/sso/group-role-assignments',
        },
        {
          name: 'Disable SCIM',
          status: 'missing',
          description: 'Turn provisioning off, which deletes its key',
          docs: 'get-started/account/sso/scim',
        },
        {
          name: 'Rotate SCIM key',
          status: 'missing',
          description: 'Rotate the SCIM key from the API keys page',
          docs: 'get-started/account/sso/scim',
        },
      ],
    },
    {
      name: 'Organisations',
      features: [
        {
          name: 'Create an organisation',
          status: 'missing',
          description: 'Group many accounts under one named organisation',
          docs: 'get-started/account/orgs/build',
        },
        {
          name: 'Organisation dashboard',
          status: 'missing',
          description:
            'See performance, transactions, invoices, customers and connected accounts across all accounts',
          docs: 'get-started/account/orgs',
        },
        {
          name: 'Cross-account payments list',
          status: 'missing',
          description:
            'List payments across all accounts and filter by account',
          docs: 'dashboard/basics',
        },
        {
          name: 'Cross-account customers list',
          status: 'missing',
          description:
            'List customers across accounts, filter them, and jump to the account that owns one',
          docs: 'dashboard/basics',
        },
        {
          name: 'Add an existing account',
          status: 'missing',
          description:
            'Add an account to the organisation directly, or invite its administrator',
          docs: 'get-started/account/orgs/build',
        },
        {
          name: 'Create an account inside the organisation',
          status: 'missing',
          description:
            'Create a new account that copies business details or payout details from an existing one',
          docs: 'get-started/account/orgs/build',
        },
        {
          name: 'Create an account outside the organisation',
          status: 'missing',
          description: 'Create a new standalone account from the same picker',
          docs: 'get-started/account/orgs/build',
        },
        {
          name: 'Remove an account',
          status: 'missing',
          description: 'Take an account out of the organisation',
          docs: 'get-started/account/orgs/build',
        },
        {
          name: 'Account groups',
          status: 'missing',
          description:
            'Tag accounts into named groups and filter lists, queries and reports by group',
          docs: 'get-started/account/orgs/build',
        },
        {
          name: 'Organisation-level roles',
          status: 'missing',
          description:
            'Give a person a role across the whole organisation, inherited by every account',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Multi-account invitations',
          status: 'missing',
          description:
            'Invite people and give them different roles in different accounts in one go',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Organisation SSO',
          status: 'missing',
          description:
            'Set up single sign-on once for all accounts, with settings per verified domain',
          docs: 'get-started/account/orgs/sso',
        },
        {
          name: 'Organisation security history',
          status: 'missing',
          description:
            'Review and export one audit log for the whole organisation',
          docs: 'get-started/account/orgs/team',
        },
        {
          name: 'Consolidated reports',
          status: 'missing',
          description:
            'View and download balance, activity and payout reports across accounts and currencies',
          docs: 'get-started/account/orgs',
        },
        {
          name: 'SQL across accounts',
          status: 'missing',
          description: 'Run custom and template SQL queries over all accounts',
          docs: 'get-started/account/orgs',
        },
        {
          name: 'Supported structures',
          status: 'missing',
          description:
            'Put standalone accounts, platforms and connected accounts under one organisation',
          docs: 'get-started/account/orgs/setup',
        },
      ],
    },
    {
      name: 'Shared customers',
      features: [
        {
          name: 'Customer sharing group (public preview)',
          status: 'missing',
          description:
            "Choose two or more accounts that share one set of customers, with the customers' consent",
          docs: 'get-started/account/orgs/sharing/customers-payment-methods',
        },
        {
          name: 'Synced customer fields (public preview)',
          status: 'missing',
          description:
            'Keep name, email, address and similar fields the same across accounts, with balances kept apart',
          docs: 'get-started/account/orgs/sharing/customers-payment-methods/how-sharing-works',
        },
        {
          name: 'Add an account to a sharing group (public preview)',
          status: 'missing',
          description:
            'Add an account to an existing group, with a check for duplicate customers',
          docs: 'get-started/account/orgs/sharing/customers-payment-methods',
        },
        {
          name: 'Shared saved payment methods (public preview)',
          status: 'not_applicable',
          description:
            'Charge a card saved in one account from another account in the group',
          note: 'Saved cards',
          docs: 'get-started/account/orgs/sharing/customers-payment-methods/how-sharing-works',
        },
      ],
    },
    {
      name: 'Mobile app',
      features: [
        {
          name: 'iOS and Android app',
          status: 'missing',
          description:
            'Use the dashboard from a phone, in the language of the device',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Sign-up in the app',
          status: 'missing',
          description: 'Create a new account from inside the phone app',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Sign-in requirements',
          status: 'missing',
          description:
            'Use the app only after turning on two-factor authentication and verifying a phone number',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Home charts',
          status: 'missing',
          description:
            "See business charts on the app's home tab, with other currencies converted as estimates",
          docs: 'dashboard/mobile',
        },
        {
          name: 'Chart customisation',
          status: 'missing',
          description:
            "Add, remove and reorder the charts on the app's home tab",
          docs: 'dashboard/mobile',
        },
        {
          name: 'Push notifications',
          status: 'missing',
          description:
            'Get phone notifications for a daily summary, new payments, new customers and transfers',
          docs: 'dashboard/mobile',
        },
        {
          name: 'iOS lock screen widgets',
          status: 'missing',
          description:
            'Put a chosen metric on the lock screen, with a time range and account',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Android home screen widgets',
          status: 'missing',
          description:
            'Put daily volume, new payments or new customers on the home screen',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Payment and customer lists',
          status: 'missing',
          description:
            'Browse payments and customers on the phone and open their details',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Mobile search',
          status: 'missing',
          description: 'Search the whole business from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Create an invoice',
          status: 'missing',
          description: 'Create and send a simple hosted invoice from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Create a payment link or QR code (iOS)',
          status: 'missing',
          description:
            'Create a payment link on the phone and share it as a link or QR code',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Manage payment links (iOS)',
          status: 'missing',
          description:
            'Switch a payment link on or off, copy it or show its QR code from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Create a subscription (iOS)',
          status: 'missing',
          description:
            'Start a subscription for a customer on an existing recurring price',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Cancel a subscription (iOS)',
          status: 'missing',
          description:
            'Cancel a subscription at once or at the end of its period, from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Issue a refund',
          status: 'missing',
          description:
            'Refund a successful payment in full or in part from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'View and send receipts',
          status: 'missing',
          description:
            "Open a payment's receipt on the phone or send it to the customer",
          docs: 'dashboard/mobile',
        },
        {
          name: 'Balances and payouts',
          status: 'missing',
          description:
            'View balances, start a payout and follow its status from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Create and edit customers',
          status: 'missing',
          description:
            'Add a customer with a name, email and description, or edit one, from the phone',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Customer history',
          status: 'missing',
          description:
            "See a customer's past payments, subscriptions and invoices on the phone",
          docs: 'dashboard/mobile',
        },
        {
          name: 'Email a customer',
          status: 'missing',
          description:
            'Start an email to a customer from their screen in the app',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Approve requests on mobile',
          status: 'missing',
          description:
            'Approve or deny a pending approval request from the phone',
          docs: 'account/approvals',
        },
        {
          name: 'Role limits in the app',
          status: 'missing',
          description:
            'Have view-only users blocked from creating payments, refunds or payouts in the app',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Live data only',
          status: 'missing',
          description: 'See only live mode data in the app',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Connected account access',
          status: 'missing',
          description:
            'Let connected accounts with full dashboard access use the same app',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Tap to pay',
          status: 'not_applicable',
          description:
            'Take a contactless card payment on the phone with no reader',
          note: 'Contactless card payments',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Manual card entry',
          status: 'not_applicable',
          description:
            "Type in a customer's card details and charge them from the phone",
          note: 'Card payments',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Add a card on file (iOS)',
          status: 'not_applicable',
          description: 'Save a card to a customer from the phone',
          note: 'Saved cards',
          docs: 'dashboard/mobile',
        },
        {
          name: 'Financial account review',
          status: 'not_applicable',
          description:
            'View stored-value account balances and issued card details, and move or convert money',
          note: 'Bank-like accounts and issued cards',
          docs: 'dashboard/mobile',
        },
      ],
    },
    {
      name: 'Assistant (Console)',
      features: [
        {
          name: 'Conversational data queries (private preview)',
          status: 'missing',
          description:
            "Ask questions about the account's data in plain language and get sourced answers",
          docs: 'dashboard/console',
        },
        {
          name: 'Root-cause diagnosis (private preview)',
          status: 'missing',
          description:
            'Ask why a metric changed and get likely causes, each with its effect in money',
          docs: 'dashboard/console',
        },
        {
          name: 'Act on results (private preview)',
          status: 'missing',
          description:
            'Retry failed payments, refund, create coupons or draft messages from the conversation',
          docs: 'dashboard/console',
        },
        {
          name: 'Conversational charts and reports (private preview)',
          status: 'missing',
          description:
            'Ask for a chart or report and refine it with further requests',
          docs: 'dashboard/console',
        },
        {
          name: 'Business context (private preview)',
          status: 'missing',
          description:
            "Define the business's terms and thresholds once so later answers use them",
          docs: 'dashboard/console',
        },
        {
          name: 'Conversation history (private preview)',
          status: 'missing',
          description:
            'Reopen earlier conversations from a side panel and keep several going',
          docs: 'dashboard/console',
        },
        {
          name: 'Saved skills (private preview)',
          status: 'missing',
          description:
            'Save a repeatable process for the assistant to use again',
          docs: 'dashboard/console',
        },
        {
          name: 'Platform analysis (private preview)',
          status: 'missing',
          description:
            'Ask about growth, margins and onboarding across connected accounts',
          docs: 'dashboard/console',
        },
        {
          name: 'Feedback command (private preview)',
          status: 'missing',
          description: 'Rate a response by typing a feedback command',
          docs: 'dashboard/console',
        },
      ],
    },
    {
      name: 'Managed support',
      features: [
        {
          name: 'Outsourced cardholder support (public preview)',
          status: 'not_applicable',
          description:
            "Have the provider's agents answer phone support for issued-card programmes",
          note: 'Issued cards and stored-value accounts',
          docs: 'managed-support',
        },
        {
          name: 'Branded or unbranded support',
          status: 'not_applicable',
          description:
            "Choose agents who speak as the platform's brand, or a generic service",
          note: 'Issued cards and stored-value accounts',
          docs: 'managed-support',
        },
        {
          name: 'Branded support emails',
          status: 'not_applicable',
          description:
            "Have support emails sent from the platform's domain with its logo and colours",
          note: 'Issued cards and stored-value accounts',
          docs: 'managed-support/set-up',
        },
        {
          name: 'Agent access role',
          status: 'not_applicable',
          description:
            "Give the provider's support agents dashboard access through a role made for them",
          note: 'Issued cards and stored-value accounts',
          docs: 'managed-support/set-up',
        },
        {
          name: 'Support reporting',
          status: 'not_applicable',
          description:
            'Get regular reports on call volume, kinds of case and how fast they were resolved',
          note: 'Issued cards and stored-value accounts',
          docs: 'managed-support',
        },
      ],
    },
    {
      name: 'Partner programme',
      features: [
        {
          name: 'Partner programme',
          status: 'missing',
          description:
            'Apply to a tiered partner programme with tracks for services firms, platforms and apps',
          docs: 'partners',
        },
        {
          name: 'Partner benefits',
          status: 'missing',
          description:
            'Get a directory listing, badges, marketing material and a partner portal',
          docs: 'partners',
        },
        {
          name: 'Training and certification',
          status: 'missing',
          description: 'Take free training and earn certifications',
          docs: 'partners/training-and-certification',
        },
      ],
    },
  ],
};
