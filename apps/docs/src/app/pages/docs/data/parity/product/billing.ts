// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const BILLING_PRODUCT_AREA: ProductArea = {
  name: 'Subscriptions and the customer portal',
  description:
    'Selling on a recurring basis: plans, renewals, what a customer can manage, and what they are told.',
  groups: [
    {
      name: 'Subscription management',
      features: [
        {
          name: 'Create a subscription in the Dashboard',
          status: 'missing',
          description:
            'Start a subscription for a customer by picking products and prices, with no code',
          note: '"Create subscription" is disabled; subscriptions start from checkout or a payment link',
          docs: 'billing/subscriptions/overview',
        },
        {
          name: 'Subscription list filtered by status',
          status: 'partial',
          description:
            'Browse every subscription on one page and narrow the list by status',
          note: 'The list has Active, Paused, Canceled and All filters; none for trialing, past due or unpaid',
          docs: 'billing/subscriptions/overview',
        },
        {
          name: '23-hour window for the first payment',
          status: 'missing',
          description:
            'Let a new subscription lapse by itself when its first invoice is not paid within about a day',
          docs: 'billing/subscriptions/overview',
        },
        {
          name: 'Status resolution setting',
          status: 'missing',
          description:
            'Choose whether a subscription is active again once its latest invoice is paid, or only when all are',
          docs: 'billing/subscriptions/overview',
        },
        {
          name: 'Cancel from the Dashboard',
          status: 'partial',
          description:
            'Cancel a subscription now, at the end of the period, or on a chosen date',
          note: 'Subscriptions > Cancel ends it now or at the end of the period; there is no custom date',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Refund choice on cancel',
          status: 'missing',
          description:
            'Refund the unused time or the last payment when cancelling',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Final invoice on cancel',
          status: 'missing',
          description:
            'Bill outstanding prorations and usage on a last invoice when cancelling',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: "Don't cancel",
          status: 'supported',
          description: 'Undo a scheduled cancellation before the period ends',
          note: '"Don\'t cancel" on a subscription that is set to cancel at the end of the period',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Cancel after a number of periods',
          status: 'missing',
          description:
            'End a subscription by itself after a set number of billing periods',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Automatic cancellation after a dispute',
          status: 'not_applicable',
          description:
            'Cancel a subscription when one of its charges is disputed',
          note: 'On-chain payments cannot be disputed',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Automatic cancellation after failed attempts',
          status: 'missing',
          description:
            'Cancel a subscription by itself after a set number of failed charges',
          note: 'After the last retry a subscription becomes unpaid; it is never cancelled automatically',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Invoices stop collecting on cancel',
          status: 'partial',
          description:
            "Stop charging and chasing a cancelled subscription's open invoices",
          note: 'Open invoices of a cancelled subscription are no longer retried; they cannot be collected by hand',
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Workflow: delete pending invoice items after cancellation',
          status: 'missing',
          description:
            "Remove a cancelled subscription's pending items so they are not billed later",
          docs: 'billing/subscriptions/cancel',
        },
        {
          name: 'Pause a subscription from the Dashboard',
          status: 'missing',
          description:
            'Pause a subscription so that service and invoices stop at once',
          docs: 'billing/subscriptions/pause',
        },
        {
          name: 'Resume a subscription from the Dashboard',
          status: 'missing',
          description:
            'Restart a paused subscription and choose how the restart is billed',
          docs: 'billing/subscriptions/pause',
        },
        {
          name: 'Preview the pause or resume invoice',
          status: 'missing',
          description:
            'See the credits and charges a pause or resume would create before doing it',
          docs: 'billing/subscriptions/pause',
        },
        {
          name: 'Pause reason on the subscription',
          status: 'missing',
          description: 'See when and why a subscription was paused',
          docs: 'billing/subscriptions/pause',
        },
        {
          name: 'Pause payment collection',
          status: 'partial',
          description:
            'Keep a subscription active but stop collecting, for now or until a chosen date',
          note: 'API only (pause_collection): renewals stop being collected. No dashboard action, and an end date is not acted on',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          name: 'Invoice behaviour while collection is paused',
          status: 'missing',
          description:
            'Choose whether invoices raised during a pause are kept as drafts, written off or voided',
          note: 'No invoices are raised while collection is paused',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          name: 'Resume payment collection',
          status: 'partial',
          description:
            'Start collecting again on a subscription whose collection was paused',
          note: 'API only: clearing pause_collection restarts renewals; there is no dashboard action',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          name: 'Workflow: resume collection on draft invoices',
          status: 'missing',
          description:
            'Turn collection back on for every draft invoice once a pause ends',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          name: 'Query paused subscriptions in Sigma',
          status: 'missing',
          description:
            'List paused subscriptions with their reason and time using SQL',
          docs: 'billing/subscriptions/pause',
        },
        {
          name: 'Schedule a future pause',
          status: 'missing',
          description: 'Pick a later date for a pause to start',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: 'Schedule a resume date',
          status: 'missing',
          description: 'Keep a subscription paused until a chosen date',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: 'Resume condition',
          status: 'missing',
          description:
            'Choose whether a resume needs its payment to succeed before it takes effect',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: "Reschedule pause / Don't pause",
          status: 'missing',
          description: 'Move or call off a planned pause before it starts',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: "Reschedule resume / Don't resume",
          status: 'missing',
          description: 'Move a planned resume, start it now, or remove it',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: 'Resume now with invoice preview',
          status: 'missing',
          description: 'See what a resume will charge before confirming it',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: 'Pause and resume status tracking',
          status: 'missing',
          description:
            'Follow each planned pause and resume through its own status, with any error',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: 'Resolve a pending resume',
          status: 'missing',
          description:
            'Pay, write off or void the resume invoice to finish or abandon a resume',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          name: 'Update subscription form',
          status: 'missing',
          description:
            "Change a subscription's prices, quantities, trial, discounts or billing date in place",
          note: '"Update subscription" is disabled; only cancellation and metadata can be changed',
          docs: 'billing/subscriptions/change',
        },
        {
          name: 'Upgrade or downgrade price',
          status: 'missing',
          description: 'Move a subscription to a different price',
          docs: 'billing/subscriptions/change-price',
        },
        {
          name: 'Bill immediately for a change',
          status: 'missing',
          description:
            'Invoice a change at once instead of adding it to the next invoice',
          docs: 'billing/subscriptions/change-price',
        },
        {
          name: 'Backdate a new subscription',
          status: 'missing',
          description:
            'Record a subscription as starting in the past and invoice the time since',
          docs: 'billing/subscriptions/backdating',
        },
        {
          name: 'Backdate without charging',
          status: 'missing',
          description:
            'Record a past start date with no charge for the time already gone',
          docs: 'billing/subscriptions/backdating',
        },
        {
          name: 'Backdate with a chosen next billing date',
          status: 'missing',
          description:
            'Set a past start date and the next renewal date, so a migrated subscription keeps its cycle',
          docs: 'billing/subscriptions/backdating',
        },
        {
          name: 'Backdating in Checkout',
          status: 'missing',
          description:
            'Start a subscription from hosted checkout with a start date in the past',
          docs: 'billing/subscriptions/backdating',
        },
        {
          name: 'Coupon duration counts from the backdated start',
          status: 'missing',
          description:
            'Use up a repeating discount from the past start date, not from the day of creation',
          docs: 'billing/subscriptions/backdating',
        },
        {
          name: 'Set the billing date on a new subscription',
          status: 'missing',
          description:
            'Choose the day billing periods start, such as the 1st of each month',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          name: 'End-of-month anchoring',
          status: 'missing',
          description:
            'Renew on the last day of shorter months when a subscription is anchored on the 31st',
          note: 'A period is a fixed length (a month is 30 days), so renewals do not follow the calendar',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          name: 'Reset the billing cycle',
          status: 'missing',
          description: "Restart a subscription's billing period from now",
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          name: 'Reset the billing period to a specific time',
          status: 'missing',
          description: 'Move the billing date to a chosen moment',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          name: 'Shift the billing date with a trial',
          status: 'missing',
          description:
            'Add a trial to an active subscription so the next charge falls on a chosen date',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          name: 'Billing date in Checkout',
          status: 'missing',
          description: 'Start a checkout subscription on a chosen billing date',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          name: 'Multiple products on one subscription',
          status: 'missing',
          description:
            'Bill several products together on one subscription and one invoice',
          note: 'A subscription started at checkout holds exactly one recurring price',
          docs: 'billing/subscriptions/quantities',
        },
        {
          name: 'Quantities (per-seat)',
          status: 'missing',
          description:
            'Set how many units of a price a customer subscribes to, and change it later',
          note: 'A recurring line item is refused a quantity above 1',
          docs: 'billing/subscriptions/quantities',
        },
        {
          name: 'Several subscriptions per customer',
          status: 'partial',
          description:
            'Let one customer hold independent subscriptions, each with its own dates and status',
          note: 'Works when checkout is created for an existing customer by API; a payment link makes a new customer each time',
          docs: 'billing/subscriptions/quantities',
        },
        {
          name: 'Mixed interval subscription',
          status: 'missing',
          description:
            'Hold items that bill on different intervals in one subscription',
          docs: 'billing/subscriptions/mixed-interval',
        },
        {
          name: 'One dunning outcome per subscription',
          status: 'missing',
          description:
            'Apply the failed-payment outcome to the whole subscription, whichever item failed',
          docs: 'billing/subscriptions/mixed-interval',
        },
        {
          name: 'Billing mode selector',
          status: 'missing',
          description:
            'Choose flexible or classic billing behaviour for a subscription',
          note: 'The mode is shown on the subscription page but changes nothing',
          docs: 'billing/subscriptions/billing-mode',
        },
        {
          name: 'Default billing mode setting',
          status: 'missing',
          description: 'Set which billing mode new subscriptions start with',
          docs: 'billing/subscriptions/billing-mode',
        },
        {
          name: 'Migrate a subscription to flexible mode',
          status: 'missing',
          description:
            'Switch an existing subscription to flexible billing mode',
          docs: 'billing/subscriptions/billing-mode',
        },
        {
          name: 'Collection method: charge automatically or send invoice',
          status: 'partial',
          description:
            'Choose per subscription between charging the saved method and sending an invoice to pay',
          note: 'Renewals are always charged from the authorised wallet; there is no working send-an-invoice option',
          docs: 'billing/collection-method',
        },
        {
          name: 'Days until due for sent invoices',
          status: 'missing',
          description:
            'Set how long a customer has to pay each invoice they are sent',
          docs: 'billing/collection-method',
        },
        {
          name: 'Reminder schedule for sent invoices',
          status: 'missing',
          description:
            "Send up to three reminders around an invoice's due date",
          docs: 'billing/collection-method',
        },
        {
          name: 'Action when a sent invoice stays unpaid',
          status: 'missing',
          description:
            'Cancel a subscription, or mark it unpaid, once its invoice is long overdue',
          docs: 'billing/collection-method',
        },
        {
          name: 'Payment method types per subscription',
          status: 'not_applicable',
          description:
            "Tick which payment method types a subscription's invoices accept",
          note: 'USDC from a wallet is the only payment method',
          docs: 'billing/subscriptions/payment-methods-setting',
        },
        {
          name: 'Pending updates',
          status: 'missing',
          description:
            'Apply a change that needs payment only if its invoice is paid',
          docs: 'billing/subscriptions/pending-updates',
        },
        {
          name: 'Bill upfront (prebilling)',
          status: 'missing',
          description: 'Have a customer pay now for several future periods',
          docs: 'billing/subscriptions/prebilling',
        },
        {
          name: 'Early renewal billing',
          status: 'missing',
          description: 'Issue the renewal invoice ahead of the renewal date',
          docs: 'billing/subscriptions/prebilling',
        },
        {
          name: 'Early cancellation fee',
          status: 'missing',
          description: 'Bill the rest of a committed term, then cancel',
          docs: 'billing/subscriptions/prebilling',
        },
        {
          name: 'Share payment update link',
          status: 'missing',
          description:
            'Send a customer a single-use link to replace the payment method for one subscription',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Pause collection for every subscription',
          status: 'missing',
          description:
            'Stop collecting on all existing subscriptions at once from one setting',
        },
      ],
    },
    {
      name: 'Customer portal',
      features: [
        {
          name: 'Hosted self-service portal',
          status: 'missing',
          description:
            'Give customers one hosted page to manage billing details, payment methods, subscriptions and invoices',
          note: 'There is no customer portal: a buyer cannot see, change or cancel a subscription',
          docs: 'customer-management',
        },
        {
          name: 'No-code login link',
          status: 'missing',
          description:
            'Share one permanent link; a customer enters their email and gets a one-time sign-in link',
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          name: 'Portal link added to customer emails',
          status: 'missing',
          description:
            'Include a link to the portal in the emails sent to customers',
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          name: 'Prefilled email on the login link',
          status: 'missing',
          description:
            "Fill in the customer's email on the portal sign-in page from the link",
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          name: 'Login matches most recent subscribed customer',
          status: 'missing',
          description:
            'Sign in the newest customer with an active subscription when several share an email',
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          name: 'Portal settings page',
          status: 'missing',
          description:
            'Switch each portal capability on or off from one settings screen',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Switch plan',
          status: 'missing',
          description:
            'Let customers move to another product or price from a list the merchant picks',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Update quantities',
          status: 'missing',
          description:
            'Let customers raise or lower their number of seats, within set limits',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Proration of portal updates',
          status: 'missing',
          description:
            'Choose whether portal plan changes are prorated and when the difference is billed',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Schedule downgrades for period end',
          status: 'missing',
          description:
            "Make a customer's downgrade take effect at the end of the period instead of at once",
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Promotion codes on updates',
          status: 'missing',
          description:
            'Let customers enter a promotion code when they change plan in the portal',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Trial behaviour on portal updates',
          status: 'missing',
          description:
            'Decide whether a change made during a trial ends the trial or keeps it running',
          docs: 'customer-management',
        },
        {
          name: 'Cancel subscription',
          status: 'missing',
          description:
            'Let customers cancel their own subscription, at once or at the end of the period',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Renew a subscription set to cancel',
          status: 'missing',
          description:
            'Let a customer undo their own cancellation before the period closes',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Cancellation survey',
          status: 'missing',
          description:
            'Ask cancelling customers why they are leaving, from a set of standard reasons',
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Custom cancellation reasons',
          status: 'missing',
          description:
            "Add the merchant's own reasons to the cancellation survey",
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Review cancellation feedback',
          status: 'missing',
          description:
            'Read the reason and comment a customer left when they cancelled',
          note: 'The API stores a reason and comment on a subscription; the dashboard does not show them',
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Lost benefits list',
          status: 'missing',
          description:
            'Show a customer what they will lose before they confirm a cancellation',
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Lost-benefit wording per feature',
          status: 'missing',
          description:
            'Write a cancellation-specific message for each product feature',
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Lost benefits for multi-item subscriptions',
          status: 'missing',
          description:
            "Pick which item's benefits to show when a subscription has several items",
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Retention coupon',
          status: 'missing',
          description:
            'Offer a chosen discount to a customer who starts to cancel',
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Pause subscriptions',
          status: 'missing',
          description:
            'Let customers pause their subscription from the end of the current period',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Pause durations',
          status: 'missing',
          description: 'Offer customers a choice of pause lengths',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Pause summary before confirming',
          status: 'missing',
          description:
            'Show the pause and resume dates before the customer confirms',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Remove an upcoming pause',
          status: 'missing',
          description:
            'Let a customer call off a pause that has not started yet',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Resume early or cancel while paused',
          status: 'missing',
          description: 'Let a paused customer come back early or cancel',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Pause limit of once a year',
          status: 'missing',
          description:
            'Limit portal pauses to one per subscription every 12 months',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Resume only after payment',
          status: 'missing',
          description:
            'Resume a paused subscription only when the payment for the new period succeeds',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          name: 'Update billing information',
          status: 'missing',
          description:
            'Let customers edit their name, email, addresses, phone and tax ID, as the merchant allows',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Tax ID self-service',
          status: 'missing',
          description:
            'Let customers add and change the tax IDs shown on their invoices',
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          name: 'Update payment methods',
          status: 'missing',
          description:
            'Let customers add, remove and choose the payment method used for their subscription',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Supported payment methods in the portal',
          status: 'missing',
          description:
            'Accept a set list of payment method types in the portal, stablecoins among them',
          docs: 'customer-management',
        },
        {
          name: 'Invoice history',
          status: 'missing',
          description:
            'Let customers see, download and pay their current and past invoices',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Invoice-only use',
          status: 'missing',
          description:
            'Use the portal for one-off invoices when there are no subscriptions',
          docs: 'customer-management',
        },
        {
          name: 'Pay to unlock a past-due subscription',
          status: 'missing',
          description:
            'Show a pay action in place of cancel and update when a subscription is past due',
          docs: 'customer-management',
        },
        {
          name: 'Headline text',
          status: 'missing',
          description: 'Set the introductory line at the top of the portal',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Terms of service link',
          status: 'missing',
          description:
            "Show the merchant's terms when a customer changes a subscription or payment method",
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Default return link',
          status: 'missing',
          description: "Set where the portal's link back to the business goes",
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Custom domain',
          status: 'missing',
          description: "Serve the portal from the merchant's own domain",
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Branding',
          status: 'missing',
          description:
            "Show the portal with the account's logo, colours and business name",
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Connected-account branding',
          status: 'missing',
          description:
            "Show a connected account's name and logo, and only its subscriptions and invoices",
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          name: 'Localisation',
          status: 'missing',
          description: "Show the portal in the customer's own language",
          docs: 'customer-management',
        },
        {
          name: 'Preview while configuring',
          status: 'missing',
          description:
            'Open a read-only preview of the portal from its settings',
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          name: 'Open customer portal from a customer',
          status: 'missing',
          description:
            'Open the portal as a given customer from their page, for testing',
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Short-lived sessions',
          status: 'missing',
          description:
            'Expire a portal link after a few minutes unused, or an hour after the last activity',
          docs: 'customer-management',
        },
        {
          name: 'Multiple configurations',
          status: 'missing',
          description:
            'Give different groups of customers different portal features and catalogues',
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          name: 'Deep link: update payment method',
          status: 'missing',
          description: 'Send a customer straight to adding a payment method',
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'Deep link: cancel',
          status: 'missing',
          description:
            'Send a customer straight to cancelling one subscription',
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'Deep link: pause',
          status: 'missing',
          description: 'Send a customer straight to pausing one subscription',
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'Deep link: choose a new plan',
          status: 'missing',
          description:
            'Send a customer straight to the plan and quantity picker',
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'Deep link: confirm a chosen change',
          status: 'missing',
          description:
            "Show the invoice for a change picked on the merchant's site and take confirmation",
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'Deep link: update billing details',
          status: 'missing',
          description:
            'Send a customer straight to editing their billing address and tax ID',
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'After-completion behaviour',
          status: 'missing',
          description:
            'Choose what a customer sees after a deep-linked task: a message, a redirect or the portal',
          docs: 'customer-management/portal-deep-links',
        },
        {
          name: 'Works with Checkout, pricing table and Payment Links',
          status: 'missing',
          description:
            'Manage subscriptions started on any hosted page in the same portal',
          docs: 'customer-management',
        },
        {
          name: 'Portal on iOS',
          status: 'missing',
          description: 'Present the portal inside an iOS app with a native SDK',
          docs: 'billing/subscriptions/manage-ios',
        },
        {
          name: 'Not embeddable in an iframe',
          status: 'missing',
          description:
            'Open the portal only as its own page, never framed inside another site',
          docs: 'customer-management',
        },
        {
          name: 'Newer portal experience (preview)',
          status: 'missing',
          description:
            'Opt in to a newer, mobile-friendly portal that also lets customers pause',
        },
      ],
    },
    {
      name: 'Customer emails',
      features: [
        {
          name: 'Subscription email settings',
          status: 'missing',
          description:
            'Switch each automatic customer email on or off from one screen',
          note: 'Zoneless sends no email of any kind',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Failed payment email',
          status: 'missing',
          description:
            'Tell a customer their subscription payment failed and link to a page to fix it',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Unpaid recurring invoice reminders',
          status: 'missing',
          description:
            'Send scheduled reminders for subscription invoices that await manual payment',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Trial ending reminder',
          status: 'missing',
          description:
            'Email a customer 7 days before a free trial ends, with a link to add a payment method or cancel',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Upcoming renewal reminder',
          status: 'missing',
          description:
            'Email a customer a set number of days before their subscription renews',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Payment confirmation email',
          status: 'not_applicable',
          description:
            'Email a link to confirm a payment that needs the customer to act',
          note: '3D Secure and Boleto confirmations are card and bank steps',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Payment confirmation reminders',
          status: 'not_applicable',
          description:
            'Keep reminding a customer until they confirm a payment or it expires',
          note: '3D Secure and Boleto confirmations are card and bank steps',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Expiring card email',
          status: 'not_applicable',
          description: 'Email a customer a month before their card expires',
          note: 'A wallet has no expiry date',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Link destination: hosted page or own page',
          status: 'missing',
          description:
            "Choose whether email links open a hosted page or the merchant's own page",
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Hosted payment method update page',
          status: 'missing',
          description:
            'Give a customer a private page to replace the payment method for one subscription',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Activate a paused trial from the email',
          status: 'missing',
          description:
            'Let a customer whose trial paused add a payment method and start from an emailed link',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Manage subscription link',
          status: 'missing',
          description:
            'Put a link in emails that takes the customer to manage or cancel',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Test emails in a sandbox',
          status: 'missing',
          description:
            "Send test-mode emails only to a team member's confirmed address",
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Email log on the customer',
          status: 'missing',
          description:
            "See on a customer's page which emails they were sent recently",
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          name: 'Hosted or self-sent trial reminders',
          status: 'partial',
          description:
            'Have the trial reminder sent for you, or send your own from the trial-ending event',
          note: 'No hosted reminder. The trial-ending event is sent only when a trial is created or changed within 3 days of its end',
          docs: 'billing/subscriptions/trials/manage-trial-compliance',
        },
        {
          name: 'Email choices and custom sending domain',
          status: 'missing',
          description:
            "Control every customer email from one page and send them from the merchant's own domain",
          docs: 'customer-management/configure-portal',
        },
        {
          name: 'Email finalised invoices and credit notes',
          status: 'missing',
          description:
            'Send customers their finalised subscription invoices and credit notes by email',
        },
      ],
    },
    {
      name: 'Revenue recovery',
      features: [
        {
          name: 'Smart Retries',
          status: 'partial',
          description:
            'Retry a failed subscription payment at times a model picks, within a set count and window',
          note: 'Failed renewals are retried, but on a fixed schedule: no model, and no count or window to set',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'Custom retry schedule',
          status: 'partial',
          description:
            'Define up to three retries, each a set number of days after the last attempt',
          note: 'Three retries run 1, 3 and 5 days after each failure; the schedule cannot be changed',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'Subscription status when all retries fail',
          status: 'partial',
          description:
            'Choose what happens to a subscription after the last retry: cancel, unpaid, past due or pause',
          note: 'Past due while retrying, then always unpaid; there is no setting',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'Invoice status when all retries fail',
          status: 'partial',
          description:
            'Choose whether the invoice is left open or written off after the last retry',
          note: 'Always marked uncollectible; there is no setting',
          docs: 'billing/collection-method',
        },
        {
          name: 'Payment method order on retry',
          status: 'partial',
          description:
            "Retry with the subscription's default payment method, then the customer's default",
          note: 'A retry charges the wallet authorised at checkout; there is no customer default to fall back on',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'Retries for one-time invoices',
          status: 'missing',
          description:
            'Apply automatic retries to invoices that do not come from subscriptions',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'No retry after a hard decline',
          status: 'missing',
          description:
            'Stop retrying when the payment method is refused outright, until a new one is supplied',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'Local payment method retries',
          status: 'not_applicable',
          description:
            'Turn on retries for each kind of bank debit, with its own limits',
          note: 'Bank debits only',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          name: 'Smart Retries Signal',
          status: 'not_applicable',
          description:
            'Be told when a failed card payment is likely to succeed if retried now',
          note: 'A signal about failed card payments',
          docs: 'billing/revenue-recovery/smart-retries-signal',
        },
        {
          name: 'Pause after first failed renewal',
          status: 'missing',
          description:
            'Pause a subscription as soon as the first attempt on a renewal fails',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          name: 'Pause after retries are exhausted',
          status: 'missing',
          description: 'Pause instead of cancelling when the last retry fails',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          name: 'Resume when the failed invoice is settled',
          status: 'missing',
          description:
            'Choose whether a subscription paused for non-payment resumes by itself once paid',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          name: 'Reset billing date on resume',
          status: 'missing',
          description:
            'Start a fresh billing period on the day a subscription resumes',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          name: 'Automatic card updates',
          status: 'not_applicable',
          description:
            'Replace a saved card number when the bank issues a new card',
          note: 'Saved cards only',
          docs: 'billing/revenue-recovery',
        },
        {
          name: 'Outcome when a payment stays unconfirmed',
          status: 'not_applicable',
          description:
            'Choose what happens to a subscription and its invoice left waiting on confirmation',
          note: 'Confirmation by 3D Secure is a card step',
        },
        {
          name: 'Revenue recovery overview',
          status: 'missing',
          description:
            'See failed-payment and recovery figures for recurring payments on one page',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          name: 'Failed and recovered payment figures',
          status: 'missing',
          description:
            'See how much subscription volume failed first time and how much was later recovered',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          name: 'Recovery breakdown chart',
          status: 'missing',
          description:
            'Split failed volume by month into recovered, still in recovery and lost',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          name: 'Recovered volume by method',
          status: 'missing',
          description:
            'See how much was recovered by retries, by emails and by other means',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          name: 'Failed volume by decline reason',
          status: 'missing',
          description: 'See the top reasons payments failed, by volume',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          name: 'Top customers in recovery',
          status: 'missing',
          description:
            'List customers whose payments are still being retried, so staff can reach out',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          name: 'Recovery setup checklist',
          status: 'missing',
          description: 'Follow a checklist of the recovery options to turn on',
          docs: 'billing/revenue-recovery',
        },
        {
          name: 'Pay-as-you-go abuse signal',
          status: 'missing',
          description:
            'Use a risk signal on usage invoices to cancel or restrict a risky customer early',
          docs: 'billing/subscriptions/manage-fraud',
        },
      ],
    },
    {
      name: 'Coupons and promotion codes',
      features: [
        {
          name: 'Create a coupon',
          status: 'missing',
          description:
            'Create a discount with a name, type and amount from the product catalogue',
          note: 'There are no coupons or promotion codes',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Percentage or fixed amount off',
          status: 'missing',
          description: 'Take a percentage or a flat amount off',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Coupon duration',
          status: 'missing',
          description:
            'Apply a discount once, for a number of months, or forever',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Apply to specific products',
          status: 'missing',
          description: 'Restrict a coupon to chosen products',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Coupon redemption limit and expiry',
          status: 'missing',
          description:
            'Cap how many times a coupon can be used and set a last date for it',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Coupon name on invoices and receipts',
          status: 'missing',
          description:
            "Show the coupon's name to customers on their invoice and receipt",
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Add coupon to a subscription',
          status: 'missing',
          description:
            'Apply coupons to a whole subscription or to one product line',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Stacked discounts',
          status: 'missing',
          description: 'Apply several coupons or codes together, in order',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Delete a coupon',
          status: 'missing',
          description:
            'Stop a coupon being used again without removing it where already applied',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Customer-facing promotion codes',
          status: 'missing',
          description: 'Create codes that customers type to redeem a coupon',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Code limited to one customer',
          status: 'missing',
          description: 'Let only a named customer redeem a code',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Code for first-time orders only',
          status: 'missing',
          description:
            'Make a code work only for customers with no earlier purchase',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Minimum order value',
          status: 'missing',
          description: 'Make a code work only above a minimum amount',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Code expiry and redemption cap',
          status: 'missing',
          description:
            'Give each code its own expiry date and maximum number of uses',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Archive a promotion code',
          status: 'missing',
          description: 'Deactivate one code without touching its coupon',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Promotion code box in Checkout',
          status: 'missing',
          description:
            'Show a field at checkout where the customer enters a code',
          note: 'The box can be shown at checkout, but a code typed into it is never applied',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Applied codes shown in the portal',
          status: 'missing',
          description:
            'Show customers which promotion codes are on their subscription',
          docs: 'billing/subscriptions/coupons',
        },
        {
          name: 'Custom coupon type',
          status: 'missing',
          description:
            'Work out a discount with a script chosen in the coupon form',
          docs: 'billing/subscriptions/script-coupons',
        },
        {
          name: 'Percent off up to a maximum',
          status: 'missing',
          description: 'Give a percentage off, capped at a fixed amount',
          docs: 'billing/scripts/stripe-authored/discount-calculation',
        },
        {
          name: 'Buy one get one and quantity promotions',
          status: 'missing',
          description: 'Discount by the quantity bought',
          docs: 'billing/scripts/stripe-authored/discount-calculation',
        },
        {
          name: 'Price-targeted amount or percent off',
          status: 'missing',
          description: 'Discount only the lines that carry chosen prices',
          docs: 'billing/scripts/stripe-authored/discount-calculation',
        },
        {
          name: 'Service period coupons',
          status: 'missing',
          description:
            'Make a discount follow the dates of service rather than the invoice dates',
          docs: 'billing/subscriptions/service-period-coupons',
        },
      ],
    },
    {
      name: 'Trials',
      features: [
        {
          name: 'Free trial period (days)',
          status: 'partial',
          description: 'Give a number of free days before the first charge',
          note: 'Trial days set on a price by API or CLI give a free trial at checkout; there is no dashboard field',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'End a trial early or add another',
          status: 'partial',
          description:
            'End a running trial at once, or give an active subscription a new trial',
          note: 'API only (trial_end on a subscription); there is no dashboard action',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'Free trial without a payment method',
          status: 'missing',
          description: 'Start a trial with no payment method on file',
          note: 'A trial starts at checkout, where the wallet is authorised first',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'Trial end with no payment method',
          status: 'missing',
          description:
            'Choose to cancel, pause or invoice when a trial ends and no payment method was added',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'Start from the portal after a paused trial',
          status: 'missing',
          description:
            'Let a customer whose trial ended paused add a payment method in the portal and start',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'Resume a paused trial from the hosted invoice page',
          status: 'missing',
          description:
            'Let a customer pay the hosted invoice to restart a paused trial',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'One-time fee at trial start',
          status: 'missing',
          description:
            'Invoice a setup fee at once while the recurring charge waits for the trial to end',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          name: 'Trial offers on a product',
          status: 'missing',
          description:
            'Define a reusable trial on a product: its price, its length and the price it moves to',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Paid (discounted) trial',
          status: 'missing',
          description:
            'Charge a low introductory price for a while, then switch to the regular price',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Upgrade trial',
          status: 'missing',
          description:
            'Give a customer a higher plan at their current rate for a limited time',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Item-level trial',
          status: 'missing',
          description:
            'Put one item of a subscription on trial while the rest bill in full',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Add trial in the subscription editor',
          status: 'missing',
          description:
            'Pick or create a trial offer while creating or updating a subscription',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Archive a trial offer',
          status: 'missing',
          description: 'Stop a trial offer being used on new subscriptions',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Opt-in renewal after a paid trial',
          status: 'missing',
          description:
            "Cancel on the trial's last day unless the customer chooses to continue",
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Billing date after a trial offer',
          status: 'missing',
          description:
            'Choose whether billing restarts when the trial ends or keeps the original date',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Trial ending event timing setting',
          status: 'missing',
          description:
            'Set how many days before the end the trial-ending event is sent',
          docs: 'billing/subscriptions/trials',
        },
        {
          name: 'Trial and cancellation details on receipts',
          status: 'missing',
          description:
            'Show trial terms and a link to the cancellation policy on payment receipts',
          docs: 'billing/subscriptions/trials/manage-trial-compliance',
        },
        {
          name: 'Trial text in statement descriptors',
          status: 'not_applicable',
          description:
            'Mark the card statement text when a trial has ended and the first full charge is taken',
          note: 'Card statements only',
          docs: 'billing/subscriptions/trials/manage-trial-compliance',
        },
        {
          name: 'Trials in portal limits',
          status: 'missing',
          description:
            'Limit what a customer on a trial offer can do in the portal',
          docs: 'billing/subscriptions/trials/compare',
        },
      ],
    },
    {
      name: 'Checkout surfaces for subscriptions',
      features: [
        {
          name: 'Hosted subscription checkout',
          status: 'supported',
          description: 'Start a subscription from a hosted payment page',
          note: 'Hosted Checkout: the customer authorises the plan from a Solana wallet',
          docs: 'billing/subscriptions/build-subscriptions',
        },
        {
          name: 'Stablecoin subscriptions',
          status: 'supported',
          description:
            'Have the customer authorise a crypto wallet once, then collect each renewal from it',
          note: 'How every subscription works: one wallet approval at checkout, then automatic renewals in USDC',
          docs: 'billing/subscriptions/stablecoins',
        },
        {
          name: 'Payment link for a subscription',
          status: 'supported',
          description:
            'Share a no-code link that opens a hosted page to start a subscription',
          note: 'Payment Links: build a link for a product whose default price is recurring',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          name: 'Subscriptions without code',
          status: 'partial',
          description:
            'Sell subscriptions with no integration, from the dashboard and payment links',
          note: 'A payment link sells a subscription with no code; one cannot be created in the dashboard',
          docs: 'subscriptions',
        },
        {
          name: 'Testnet testing for stablecoin subscriptions',
          status: 'supported',
          description:
            'Try the stablecoin flow with a test wallet and test tokens of no real value',
          note: 'A test instance uses devnet with faucet links, or a simulated test wallet',
          docs: 'billing/subscriptions/stablecoins',
        },
        {
          name: 'Save a payment method with no first payment',
          status: 'partial',
          description:
            'Authorise and keep a payment method even when nothing is due at the start',
          note: 'Checkout for a price with trial days authorises the wallet and collects nothing until the trial ends',
          docs: 'billing/subscriptions/deferred-payment',
        },
        {
          name: 'Checkout look and feel',
          status: 'partial',
          description:
            'Style the hosted page with fonts, corner styles, colours and a logo',
          note: 'The page takes the business name and logo; there are no fonts, colours or shapes to choose',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          name: 'Embedded subscription checkout',
          status: 'missing',
          description:
            "Embed the subscription payment page in the merchant's own site",
          docs: 'billing/subscriptions/build-subscriptions',
        },
        {
          name: 'Pricing table',
          status: 'missing',
          description: 'Embed a table of plans that leads straight to checkout',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          name: 'One-click wallet buttons',
          status: 'not_applicable',
          description:
            'Start a subscription in one step with Apple Pay, Google Pay or PayPal',
          note: 'Apple Pay, Google Pay and PayPal run on cards and bank accounts',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          name: 'Buy buttons and SDK in an iOS app',
          status: 'missing',
          description:
            'Show buy buttons and open checkout inside an iOS app with a native SDK',
          docs: 'billing/subscriptions/manage-ios',
        },
      ],
    },
    {
      name: 'Products and prices',
      features: [
        {
          name: 'Add a product',
          status: 'supported',
          description:
            'Create a product with a name, description, image and at least one price',
          note: 'Product Catalog > Create: name, description, image URL, unit label, features and one price',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Edit a product',
          status: 'supported',
          description: "Change a product's details from its menu or its page",
          note: "Edit from the catalogue's row menu or the product page",
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Archive and unarchive a product',
          status: 'partial',
          description:
            'Retire a product from new sales while existing subscriptions continue',
          note: 'Archive, unarchive and an Archived filter; archiving does not stop its payment links or prices being used',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Delete a product',
          status: 'supported',
          description: 'Remove a product for good',
          note: "Delete from the catalogue's row menu, behind a confirmation",
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Add a price: one-time or recurring',
          status: 'partial',
          description:
            'Add a price with an amount, a billing period and an internal description',
          note: 'Product page > add a price, with preset periods; a custom period needs the API or CLI',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Several prices per product',
          status: 'supported',
          description:
            'Give one product several prices, such as monthly, yearly and one-time',
          note: 'A product page lists all of its prices',
          docs: 'products-prices/how-products-and-prices-work',
        },
        {
          name: 'Default price',
          status: 'supported',
          description: "Mark one price as the product's default",
          note: 'Price row menu > Set as default',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Edit a price',
          status: 'supported',
          description:
            "Change a price's description and metadata; its amount and period stay fixed",
          note: 'Edit changes the description, lookup key and metadata; amount and period are locked',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Archive, unarchive or delete a price',
          status: 'partial',
          description:
            'Retire a price from new use, bring it back, or delete one never used',
          note: 'Archive and unarchive from the product page; a price cannot be deleted in the dashboard',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Lookup keys',
          status: 'partial',
          description:
            'Give a price a stable key so a pricing page can fetch the current price',
          note: 'A key can be set in the price form and queried by API; it cannot be moved to a new price in one step',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Import a catalogue',
          status: 'supported',
          description: 'Load a large catalogue by script through the API',
          note: 'Products and prices can be created through the API, the SDKs or the CLI',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Product image at checkout',
          status: 'partial',
          description: 'Show an uploaded product image on the checkout page',
          note: 'The image shows at checkout; it is one pasted URL, with no upload',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Marketing features list',
          status: 'partial',
          description:
            "List a product's selling points for customers to see in the portal",
          note: 'Edited in the product form and shown on the product page; customers never see it',
          docs: 'customer-management/cancellation-page',
        },
        {
          name: 'Product description shown to customers',
          status: 'missing',
          description:
            "Show the product's description at checkout, in the portal and on quotes",
          note: 'The description is kept and shown in the dashboard only',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Unit label',
          status: 'missing',
          description:
            'Make line items read "per seat" or similar at checkout and on invoices',
          note: 'A unit label can be saved on a product but is not shown to customers',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Product statement descriptor',
          status: 'not_applicable',
          description:
            "Set the text shown on the customer's bank statement for a product's charges",
          note: 'There is no bank statement; the field is saved but nothing shows it to the payer',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Tax code on a product',
          status: 'missing',
          description:
            'Pick the tax category used to work out tax for a product',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Choose your own product ID',
          status: 'missing',
          description: "Set a product's ID to match the merchant's own system",
          note: 'Product IDs are always generated',
          docs: 'products-prices/how-products-and-prices-work',
        },
        {
          name: 'Include tax in price',
          status: 'missing',
          description:
            'State whether a price already includes tax or tax is added on top',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Multi-currency prices',
          status: 'not_applicable',
          description:
            "Hold an amount per currency on one price and charge in the customer's own",
          note: 'Everything is priced and settled in USDC',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Tax rounding setting',
          status: 'missing',
          description:
            'Choose whether manual taxes are rounded per line or on the subtotal',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Copy to live mode',
          status: 'missing',
          description:
            'Copy a test product and its prices into live mode with one button',
          docs: 'products-prices/manage-prices',
        },
      ],
    },
    {
      name: 'Pricing models',
      features: [
        {
          name: 'Flat-rate pricing',
          status: 'supported',
          description:
            'Charge a fixed amount per period, with a price for each plan',
          note: 'The one pricing model: a fixed USDC amount, one-time or per period',
          docs: 'subscriptions/pricing-models/flat-rate-pricing',
        },
        {
          name: 'Inline (ad-hoc) prices',
          status: 'supported',
          description:
            'Define a one-off price in place without adding it to the catalogue first',
          note: 'Checkout Sessions take price_data through the API',
          docs: 'products-prices/how-products-and-prices-work',
        },
        {
          name: 'Customer chooses price',
          status: 'partial',
          description: 'Let the payer type the amount, for tips and donations',
          note: 'A link can carry suggested, minimum and maximum amounts, but checkout always charges the suggested one',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Per-seat pricing',
          status: 'missing',
          description: 'Charge a unit price times the number of seats',
          note: 'A recurring line item is refused a quantity above 1',
          docs: 'subscriptions/pricing-models/per-seat-pricing',
        },
        {
          name: 'Package pricing',
          status: 'missing',
          description:
            'Charge per block of units, rounding the quantity up or down to whole blocks',
          docs: 'products-prices/manage-prices',
        },
        {
          name: 'Volume tiered pricing',
          status: 'missing',
          description:
            'Charge the whole quantity at the rate of the tier it falls in',
          docs: 'subscriptions/pricing-models/tiered-pricing',
        },
        {
          name: 'Graduated tiered pricing',
          status: 'missing',
          description:
            'Charge each band of units at its own rate and add the bands up',
          docs: 'subscriptions/pricing-models/tiered-pricing',
        },
        {
          name: 'Flat fee per tier',
          status: 'missing',
          description: 'Add a fixed fee to a tier on top of its per-unit rate',
          docs: 'subscriptions/pricing-models/tiered-pricing',
        },
        {
          name: 'Usage-based pricing',
          status: 'missing',
          description: 'Charge for metered use after the fact',
          docs: 'products-prices/pricing-models',
        },
        {
          name: 'Flat fee and overages',
          status: 'missing',
          description:
            'Pair a fixed recurring fee with a charge for use beyond what is included',
          docs: 'billing/subscriptions/usage-based-v1/use-cases/flat-fee-and-overages',
        },
        {
          name: 'Credit-based pricing',
          status: 'missing',
          description: 'Sell credits upfront that metered use draws down',
          docs: 'billing/subscriptions/usage-based/use-cases/credits-based-pricing-model',
        },
        {
          name: 'Decimal unit amounts',
          status: 'missing',
          description:
            'Price a unit at a fraction of the smallest currency unit',
          docs: 'billing/subscriptions/usage-based-legacy/pricing-models',
        },
      ],
    },
    {
      name: 'Prorations',
      features: [
        {
          name: 'Automatic proration on changes',
          status: 'missing',
          description:
            'Credit unused time and charge for the new terms when a subscription changes mid-period',
          note: 'There is no proration',
          docs: 'billing/subscriptions/prorations',
        },
        {
          name: 'Prorate changes toggle',
          status: 'missing',
          description:
            'Switch proration on or off for a change and choose when it is billed',
          docs: 'billing/subscriptions/prorations',
        },
        {
          name: 'Proration preview',
          status: 'missing',
          description:
            'See the credit and charge a change would produce before applying it',
          docs: 'billing/subscriptions/prorations',
        },
        {
          name: 'Prorations use the discounted price',
          status: 'missing',
          description:
            'Work out proration from what the customer actually pays after discounts',
          docs: 'billing/subscriptions/prorations',
        },
        {
          name: 'Credit prorations traced to the original charge',
          status: 'missing',
          description:
            'Record which earlier charge a proration credit reverses',
          docs: 'billing/subscriptions/prorations',
        },
        {
          name: 'Proration granularity',
          status: 'missing',
          description:
            'Round proration to the day, hour, week or month instead of the second',
          docs: 'billing/subscriptions/prorations',
        },
        {
          name: 'Defer credit prorations',
          status: 'missing',
          description:
            'Hold back a downgrade credit until the charge it reverses has been paid',
          docs: 'billing/subscriptions/credit-proration-deferral',
        },
      ],
    },
    {
      name: 'Subscription invoices',
      features: [
        {
          name: 'Billing method shown on the subscription',
          status: 'supported',
          description:
            'See on a subscription whether it charges automatically or sends an invoice',
          note: 'Subscription page > Details > Billing method',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Renewal invoice one-hour draft',
          status: 'missing',
          description:
            'Keep each renewal invoice as an editable draft for about an hour before it is charged',
          note: 'A renewal invoice is finalised and collected at once',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Pending invoice items on the customer page',
          status: 'missing',
          description:
            'List items waiting for the next invoice on the customer page, add one, or invoice them now',
          note: 'The section on the customer page is an empty placeholder',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'One-off invoice outside the cycle',
          status: 'missing',
          description:
            'Raise an invoice between renewals that sweeps up pending items',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Invoice pending items on an interval',
          status: 'missing',
          description: 'Invoice pending items on their own recurring schedule',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Pause subscription invoices for review',
          status: 'missing',
          description:
            'Hold every subscription invoice as a draft until staff release it',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Tax-inclusive or exclusive prices on the PDF',
          status: 'missing',
          description:
            'Choose whether the invoice PDF shows line prices with or without tax',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Voiding an invoice updates the subscription',
          status: 'missing',
          description:
            'Move a subscription to the status its remaining invoices imply when one is voided',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Edit finalised subscription invoices',
          status: 'missing',
          description:
            'Revise a subscription invoice after it has been finalised',
          docs: 'billing/invoices/subscription',
        },
        {
          name: 'Consolidated invoices (Billing Groups)',
          status: 'missing',
          description:
            "Put charges from several of a customer's subscriptions on one invoice",
          docs: 'billing/subscriptions/consolidate-subscription-invoices',
        },
      ],
    },
    {
      name: 'Subscription schedules',
      features: [
        {
          name: 'Phases in the subscription editor',
          status: 'missing',
          description:
            'Plan changes over time by adding phases to a subscription',
          note: 'There are no subscription schedules',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          name: 'Changes per phase',
          status: 'missing',
          description:
            'Change quantity, price, coupons or billing date when a phase starts',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          name: 'Start a subscription in the future',
          status: 'missing',
          description: 'Schedule a subscription to begin on a later date',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Scheduled upgrade or downgrade',
          status: 'missing',
          description: 'Switch to a different price by itself on a set date',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Scheduled quantity change',
          status: 'missing',
          description: 'Change the seat count on a set date',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Time-limited discount by phase',
          status: 'missing',
          description:
            'Apply a coupon in the first phase and drop it in the next',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Tax rate change by phase',
          status: 'missing',
          description: 'Apply a different tax rate from a later phase',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Reset billing date at a phase start',
          status: 'missing',
          description:
            'Restart the billing period on the day a later phase begins',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Installment plan',
          status: 'missing',
          description:
            'Take a set number of payments, then end the subscription',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'Trial days on the first phase',
          status: 'missing',
          description:
            'Set free trial days covering all or part of the first phase',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          name: 'Upcoming invoice for a scheduled subscription',
          status: 'partial',
          description:
            'See the next invoice a scheduled subscription will produce',
          note: 'The subscription page previews the next invoice, but there are no schedules',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          name: 'Delete a scheduled subscription before it starts',
          status: 'missing',
          description:
            'Remove a future-dated subscription before it creates anything',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          name: 'End behaviour: release or cancel',
          status: 'missing',
          description:
            'Choose whether a subscription carries on or cancels when its last phase ends',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          name: 'Dashboard edits keep the schedule in step',
          status: 'missing',
          description:
            'Keep a schedule up to date when its subscription is edited by hand',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          name: 'First invoice of a schedule starts as a draft',
          status: 'missing',
          description:
            'Leave the first invoice of a scheduled subscription editable for about an hour',
          docs: 'billing/subscriptions/subscription-schedules',
        },
      ],
    },
    {
      name: 'Retention',
      features: [
        {
          name: 'Retention rules',
          status: 'missing',
          description:
            'Define which offer a cancelling customer is shown in the portal',
          docs: 'billing/retention/rules',
        },
        {
          name: 'Rule scope: all prices or specific prices',
          status: 'missing',
          description:
            'Apply a retention rule to every price or only to chosen ones',
          docs: 'billing/retention/rules',
        },
        {
          name: 'Rule conditions',
          status: 'missing',
          description:
            'Target an offer by cancellation reason, tenure, spend, status or metadata',
          docs: 'billing/retention/rules',
        },
        {
          name: 'Discount offer',
          status: 'missing',
          description:
            'Offer a chosen coupon to keep a customer who is cancelling',
          docs: 'billing/retention/rules',
        },
        {
          name: 'Downgrade offer',
          status: 'missing',
          description: 'Offer a cheaper plan in place of cancelling',
          docs: 'billing/retention/rules',
        },
        {
          name: 'Offer preview',
          status: 'missing',
          description: 'See how a retention offer will look in the portal',
          docs: 'billing/retention/rules',
        },
        {
          name: 'Voluntary churn rate chart',
          status: 'missing',
          description:
            'Chart the share of subscriptions that customers cancelled themselves each period',
          docs: 'billing/retention/performance',
        },
        {
          name: 'MRR lost to voluntary churn chart',
          status: 'missing',
          description:
            'Chart the recurring revenue lost to customer cancellations',
          docs: 'billing/retention/performance',
        },
        {
          name: 'Cancellation reasons breakdown',
          status: 'missing',
          description: 'See how often each cancellation reason was chosen',
          docs: 'billing/retention/performance',
        },
        {
          name: 'Cancellation comments themes',
          status: 'missing',
          description:
            "Group customers' cancellation comments into themes with counts",
          docs: 'billing/retention/performance',
        },
        {
          name: 'Save rate chart',
          status: 'missing',
          description:
            'See the share of cancellation attempts where the customer took an offer and stayed',
          docs: 'billing/retention/performance',
        },
        {
          name: 'Saved MRR chart',
          status: 'missing',
          description: 'See the recurring revenue kept by retention offers',
          docs: 'billing/retention/performance',
        },
        {
          name: 'Retention funnel',
          status: 'missing',
          description:
            'See drop-off from trying to cancel, to seeing an offer, to staying',
          docs: 'billing/retention/performance',
        },
        {
          name: 'Migration from Managed Operations',
          status: 'missing',
          description:
            'Move older retention settings into the newer portal and rule settings',
          docs: 'billing/retention/migrate-from-managed-operations',
        },
      ],
    },
    {
      name: 'Automations',
      features: [
        {
          name: 'Automation builder',
          status: 'missing',
          description:
            'Build a workflow from a trigger, conditions, actions and delays with no code',
          note: 'There is no automation builder',
          docs: 'billing/automations',
        },
        {
          name: 'Trigger: subscription payment fails',
          status: 'missing',
          description:
            'Start a workflow when the first attempt on a subscription invoice fails',
          docs: 'billing/automations',
        },
        {
          name: 'Trigger: standalone invoice payment fails',
          status: 'missing',
          description:
            'Start a workflow when the first attempt on a one-off invoice fails',
          docs: 'billing/automations',
        },
        {
          name: 'Trigger: subscription is cancelled',
          status: 'missing',
          description: 'Start a workflow when a subscription is cancelled',
          docs: 'billing/automations',
        },
        {
          name: 'Trigger: invoice is finalised',
          status: 'missing',
          description: 'Start a workflow when an invoice is finalised',
          docs: 'billing/automations',
        },
        {
          name: 'Trigger: invoice is overdue',
          status: 'missing',
          description:
            'Start a workflow when a sent invoice passes its due date',
          docs: 'billing/automations',
        },
        {
          name: 'Trigger: invoice due date upcoming',
          status: 'missing',
          description:
            'Run actions at chosen times before an invoice falls due',
          docs: 'billing/automations',
        },
        {
          name: 'Filter conditions',
          status: 'missing',
          description:
            'Limit a workflow by metadata, invoice amount, billing interval or product',
          docs: 'billing/automations',
        },
        {
          name: 'Action: start retry policy',
          status: 'missing',
          description:
            'Attach a custom retry policy to a failed invoice, by customer segment',
          docs: 'billing/automations',
        },
        {
          name: 'Action: mark subscription unpaid',
          status: 'missing',
          description: 'Set a subscription unpaid as a step in a workflow',
          docs: 'billing/automations',
        },
        {
          name: 'Action: cancel subscription',
          status: 'missing',
          description: 'Cancel a subscription as a step in a workflow',
          docs: 'billing/automations',
        },
        {
          name: 'Action: mark invoice uncollectible',
          status: 'missing',
          description: 'Write an invoice off as a step in a workflow',
          docs: 'billing/automations',
        },
        {
          name: 'Action: send team email',
          status: 'missing',
          description:
            "Email a memo and the trigger's details to a team member",
          docs: 'billing/automations',
        },
        {
          name: 'Action: send cancellation email to customer',
          status: 'missing',
          description:
            'Send the customer a confirmation that their subscription was cancelled',
          docs: 'billing/automations',
        },
        {
          name: 'Action: send invoice-will-be-due webhook',
          status: 'missing',
          description:
            "Fire a webhook at chosen delays before an invoice's due date",
          docs: 'billing/automations',
        },
        {
          name: 'Delays between actions',
          status: 'missing',
          description:
            'Wait a set number of days between the steps of a workflow',
          docs: 'billing/automations',
        },
        {
          name: 'Priority order',
          status: 'missing',
          description:
            'Order automations that share a trigger so that only the first match runs',
          docs: 'billing/automations',
        },
        {
          name: 'Turn an automation on or off',
          status: 'missing',
          description: 'Pause an automation with a toggle',
          docs: 'billing/automations',
        },
      ],
    },
    {
      name: 'Events and notifications',
      features: [
        {
          name: 'Upcoming renewal events setting',
          status: 'missing',
          description:
            'Set how many days before renewal the upcoming-invoice event is sent',
          note: 'No upcoming-invoice event is sent',
          docs: 'billing/subscriptions/webhooks',
        },
        {
          name: 'Invoice held until the webhook is acknowledged',
          status: 'missing',
          description:
            "Hold a renewal invoice until the merchant's endpoint acknowledges it was created",
          docs: 'billing/subscriptions/webhooks',
        },
        {
          name: 'Schedule expiring notice',
          status: 'missing',
          description:
            'Send an event 7 days before a subscription schedule ends',
          docs: 'billing/subscriptions/webhooks',
        },
      ],
    },
    {
      name: 'Payment methods for subscriptions',
      features: [
        {
          name: 'Out-of-band payments',
          status: 'partial',
          description:
            'Mark an invoice as paid elsewhere so that its subscription carries on',
          note: "API only: an invoice can be recorded as paid outside Zoneless, but its subscription's status does not follow",
          docs: 'billing/subscriptions/third-party-payment-processing',
        },
        {
          name: 'Custom payment methods on subscriptions',
          status: 'missing',
          description:
            "Charge subscriptions through the merchant's own processor and record the payments",
          docs: 'billing/subscriptions/third-party-payment-processing',
        },
        {
          name: 'Card and wallet payment method guides',
          status: 'not_applicable',
          description:
            'Set up subscriptions paid by cards and by consumer wallets such as PayPal',
          note: 'Cards and card-funded wallets',
          docs: 'billing/subscriptions/paypal',
        },
        {
          name: 'Bank debit guides and mandates',
          status: 'not_applicable',
          description:
            'Set up subscriptions paid by bank debit, with mandates and verification',
          note: 'Bank debits and their mandates',
          docs: 'billing/subscriptions/ach-debit',
        },
        {
          name: 'Bank transfer subscriptions',
          status: 'not_applicable',
          description:
            'Email an invoice that the customer pays by bank transfer',
          note: 'Bank transfers into a cash balance',
          docs: 'billing/subscriptions/bank-transfer',
        },
      ],
    },
    {
      name: 'Customers (billing)',
      features: [
        {
          name: 'Add a customer',
          status: 'supported',
          description: 'Create a customer by hand before billing them',
          note: 'Customers > add: individual or company, contact details, addresses, language and tax IDs',
          docs: 'billing/customer',
        },
        {
          name: 'Edit or delete a customer',
          status: 'supported',
          description: "Change a customer's profile or delete them",
          note: 'Edit in a side panel; delete from the list, one customer at a time',
          docs: 'billing/customer',
        },
        {
          name: 'Customer currency lock',
          status: 'supported',
          description: "Fix a customer's currency after their first invoice",
          note: 'Every customer is billed in USDC, so the currency can never change',
          docs: 'billing/customer',
        },
        {
          name: 'Billing and shipping addresses on documents',
          status: 'partial',
          description:
            "Print the customer's billing address on invoices, credit notes and receipts",
          note: 'Addresses are saved and the invoice page shows billing details; there are no PDFs, credit notes or receipts',
          docs: 'billing/customer',
        },
        {
          name: 'Tax status',
          status: 'partial',
          description: 'Mark a customer taxable, exempt or reverse charge',
          note: 'Set in the customer form; it changes nothing, since no tax is calculated and there are no PDFs',
          docs: 'billing/customer',
        },
        {
          name: 'Language of emails and PDFs',
          status: 'missing',
          description:
            'Send a customer emails and PDFs in their preferred language',
          note: 'A language can be saved on a customer but nothing uses it',
          docs: 'billing/customer',
        },
        {
          name: 'Per-customer invoice settings',
          status: 'missing',
          description:
            "Set custom fields, a footer and a number prefix for one customer's invoices",
          docs: 'billing/customer',
        },
        {
          name: 'Attach a business profile',
          status: 'missing',
          description:
            "Fill in a customer's business details from a matching network profile",
          docs: 'billing/customer',
        },
        {
          name: 'Entitlements section on the customer',
          status: 'missing',
          description:
            "See on a customer's page which features they have access to",
          note: 'The section on the customer page is an empty placeholder',
          docs: 'billing/entitlements',
        },
      ],
    },
    {
      name: 'Customer balance',
      features: [
        {
          name: 'Adjust balance',
          status: 'missing',
          description:
            "Credit or debit a customer's invoice balance, with an internal note",
          docs: 'billing/customer/balance',
        },
        {
          name: 'Balance applied to the next invoice',
          status: 'missing',
          description:
            'Take a credit balance off the next invoice automatically',
          docs: 'billing/customer/balance',
        },
        {
          name: 'Balance transaction history',
          status: 'missing',
          description:
            "See a customer's balance and every transaction behind it",
          docs: 'billing/customer/balance',
        },
        {
          name: 'Tiny invoices rolled into the balance',
          status: 'missing',
          description:
            'Carry an invoice too small to charge over to the next one',
          docs: 'billing/customer/balance',
        },
        {
          name: 'Apply credit to an open invoice',
          status: 'missing',
          description: 'Apply existing credit by hand to a chosen open invoice',
          docs: 'billing/customer/balance',
        },
        {
          name: 'Credit note to balance or refund',
          status: 'missing',
          description:
            "Send a credit note's amount to a refund or to the customer's balance",
          docs: 'billing/customer/balance',
        },
        {
          name: 'Cash balance',
          status: 'not_applicable',
          description:
            'Hold money a customer sent by bank transfer and match it to invoices',
          note: 'Holds money sent by bank transfer',
          docs: 'billing/customer/balance',
        },
      ],
    },
    {
      name: 'Tax IDs',
      features: [
        {
          name: 'Add tax IDs to a customer',
          status: 'partial',
          description: "Add one or more tax IDs to a customer's details",
          note: 'Entered when a customer is created, or by the buyer at checkout; the dashboard cannot change them later',
          docs: 'billing/customer/tax-ids',
        },
        {
          name: 'Tax IDs on invoice and credit note PDFs',
          status: 'missing',
          description:
            "Print a customer's tax IDs in the header of their invoice and credit note PDFs",
          docs: 'billing/customer/tax-ids',
        },
        {
          name: 'Automatic validation',
          status: 'missing',
          description:
            'Check tax IDs for format and against government registers',
          docs: 'billing/customer/tax-ids',
        },
        {
          name: 'Validation result in the Dashboard',
          status: 'missing',
          description:
            "See a tax ID's status and the registered name and address behind it",
          docs: 'billing/customer/tax-ids',
        },
        {
          name: 'Test tax ID numbers',
          status: 'missing',
          description:
            'Force a verified, unverified or pending result with special test numbers',
          docs: 'billing/customer/tax-ids',
        },
      ],
    },
    {
      name: 'Tax in billing',
      features: [
        {
          name: 'Collect tax automatically on a subscription',
          status: 'missing',
          description:
            "Have tax worked out from the customer's location and the product's tax code",
          note: 'Zoneless calculates no tax',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Tax registrations',
          status: 'missing',
          description: 'Collect tax only where the merchant has registered',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Manual tax rates on subscriptions',
          status: 'missing',
          description:
            'Attach fixed tax rates to a subscription or to one item',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Tax rates on a draft renewal invoice',
          status: 'missing',
          description:
            'Correct the tax rates on a renewal invoice while it is still a draft',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Tax rates in Checkout',
          status: 'missing',
          description:
            'Apply fixed tax rates to a subscription started at checkout',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Tax data exports',
          status: 'missing',
          description: 'Export collected tax for periodic returns',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Third-party tax apps',
          status: 'missing',
          description: 'Connect an outside tax provider as an app',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          name: 'Tax migration tool',
          status: 'missing',
          description:
            'Move subscriptions in bulk from manual rates to automatic tax',
          docs: 'billing/taxes/migration',
        },
        {
          name: 'Customer tax location status',
          status: 'missing',
          description:
            "See whether a customer's address is usable for working out tax",
          docs: 'billing/taxes/migration',
        },
        {
          name: 'Inferred customer location',
          status: 'missing',
          description:
            'Give a customer with no address a location inferred from earlier activity',
          docs: 'billing/taxes/migration',
        },
      ],
    },
    {
      name: 'Billing customisations',
      features: [
        {
          name: 'Billing customisations page',
          status: 'missing',
          description:
            'Pick and activate scripts that change how billing behaves, from one settings page',
          docs: 'billing/scripts/configure',
        },
        {
          name: 'Revert to default behaviour',
          status: 'missing',
          description:
            'Switch a customised billing behaviour back to the standard one',
          docs: 'billing/scripts/configure',
        },
        {
          name: 'Extension runs on a subscription or invoice',
          status: 'missing',
          description:
            'See recent script runs on a subscription or invoice, with a link to the full log',
          docs: 'billing/scripts/configure',
        },
        {
          name: 'Minimum amount before collection',
          status: 'missing',
          description:
            "Roll small invoices into the customer's balance until a minimum is owed",
          docs: 'billing/scripts/stripe-authored/customer-balance',
        },
        {
          name: 'Maximum credit per invoice',
          status: 'missing',
          description:
            "Cap how much of a customer's credit one invoice can use",
          docs: 'billing/scripts/stripe-authored/customer-balance',
        },
        {
          name: 'Credit and debit full product price',
          status: 'missing',
          description:
            'Credit and charge the whole price on a mid-period change, not a time fraction',
          docs: 'billing/scripts/stripe-authored/proration',
        },
        {
          name: 'Separate invoice for metered items',
          status: 'missing',
          description:
            'Put usage charges on their own invoice, apart from fixed fees',
          docs: 'billing/scripts/stripe-authored/invoice-item-creation-and-routing',
        },
        {
          name: 'Skip partial-period proration item',
          status: 'missing',
          description: 'Leave out the proration line for a partial period',
          docs: 'billing/scripts/stripe-authored/invoice-item-creation-and-routing',
        },
        {
          name: 'Remove zero-quantity metered items',
          status: 'missing',
          description: 'Leave usage lines with no usage off the invoice',
          docs: 'billing/scripts/stripe-authored/invoice-item-creation-and-routing',
        },
        {
          name: 'Author your own script',
          status: 'missing',
          description: 'Write billing logic in code and select it in settings',
          docs: 'billing/scripts/author-your-own',
        },
      ],
    },
    {
      name: 'Usage-based billing',
      features: [
        {
          name: 'Create a meter',
          status: 'missing',
          description:
            'Define a meter with a name, an event name and a way of adding events up',
          note: 'There is no usage-based billing and there are no meters',
          docs: 'billing/subscriptions/usage-based/meters/configure',
        },
        {
          name: 'Meter ingestion mode and payload keys',
          status: 'missing',
          description:
            'Choose whether a meter reads raw or pre-aggregated events, and which fields hold the values',
          docs: 'billing/subscriptions/usage-based/meters/configure',
        },
        {
          name: 'Correct wrong usage',
          status: 'missing',
          description:
            'Cancel a recent usage event or record a negative amount to fix a mistake',
          docs: 'billing/subscriptions/usage-based/meters/configure',
        },
        {
          name: 'Usage alerts',
          status: 'missing',
          description: "Be alerted when a customer's usage passes a threshold",
          docs: 'billing/subscriptions/usage-based/alerts',
        },
        {
          name: 'Spend and credit balance alerts',
          status: 'missing',
          description: 'Be alerted on money spent or on a low credit balance',
          docs: 'billing/subscriptions/usage-based/monitor',
        },
        {
          name: 'Monetary billing threshold',
          status: 'missing',
          description:
            'Invoice as soon as accrued usage reaches an amount, to limit what is owed',
          docs: 'billing/subscriptions/usage-based/thresholds',
        },
        {
          name: 'Usage threshold per item',
          status: 'missing',
          description: 'Invoice when the usage of one item reaches a quantity',
          docs: 'billing/subscriptions/usage-based/thresholds',
        },
        {
          name: 'Reset the billing date at a threshold',
          status: 'missing',
          description: 'Start a new period each time a threshold is reached',
          docs: 'billing/subscriptions/usage-based/thresholds',
        },
        {
          name: 'Invoice finalisation grace period',
          status: 'missing',
          description:
            'Set how long invoices stay in draft so late usage lands on the right one',
          docs: 'billing/subscriptions/usage-based/configure-grace-period',
        },
        {
          name: 'Grace period rules',
          status: 'missing',
          description:
            'Give different draft delays to different kinds of invoice',
          docs: 'billing/subscriptions/usage-based/configure-grace-period',
        },
        {
          name: 'Usage-based price in the product editor',
          status: 'missing',
          description:
            'Add a usage-based price to a product and choose the meter that feeds it',
          docs: 'billing/subscriptions/usage-based/implementation-guide',
        },
        {
          name: 'Add usage manually',
          status: 'missing',
          description: 'Enter a usage value for a customer by hand',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk-dashboard',
        },
        {
          name: 'Upload usage CSV',
          status: 'missing',
          description:
            'Upload a file of usage events and download the rows that were rejected',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk-dashboard',
        },
        {
          name: 'Live meter feed and upload status',
          status: 'missing',
          description:
            'Watch usage events arrive on a meter and check the status of uploads',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk-dashboard',
        },
        {
          name: 'Bulk usage import from a storage bucket',
          status: 'missing',
          description:
            'Pull usage files from a cloud storage bucket on a schedule',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk',
        },
        {
          name: 'Usage analytics query',
          status: 'missing',
          description:
            "Fetch a customer's usage by period to build usage screens for them",
          docs: 'billing/subscriptions/usage-based/analytics',
        },
      ],
    },
    {
      name: 'Billing credits',
      features: [
        {
          name: 'Create a credit grant',
          status: 'missing',
          description:
            'Grant a customer prepaid or promotional credits to spend on usage',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          name: 'Credits applied automatically at finalisation',
          status: 'missing',
          description:
            'Take eligible credits off usage charges when an invoice is finalised',
          docs: 'billing/subscriptions/usage-based/billing-credits',
        },
        {
          name: 'Applied credit shown on the invoice',
          status: 'missing',
          description: 'Show under the subtotal how much credit was applied',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          name: 'Available credit balance on the customer',
          status: 'missing',
          description:
            'See each credit grant and what is left of it on the customer page',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          name: 'Credit grant transaction history',
          status: 'missing',
          description: 'See every credit and debit against a grant',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          name: 'Expire or void a grant',
          status: 'missing',
          description:
            'Expire remaining credits at once, or void a grant that was never used',
          docs: 'billing/subscriptions/usage-based/billing-credits',
        },
        {
          name: 'Fund credits with an invoice',
          status: 'missing',
          description:
            'Invoice a prepayment and grant the credits once it is paid',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          name: 'Credits restored when an invoice is voided',
          status: 'missing',
          description:
            'Give applied credits back to the grant when an invoice is voided',
          docs: 'billing/subscriptions/usage-based/billing-credits',
        },
      ],
    },
    {
      name: 'Advanced usage billing (Metronome)',
      features: [
        {
          name: 'Separate usage billing platform',
          status: 'missing',
          description:
            'Run real-time metering, rating and commitments in a dedicated usage billing product',
          docs: 'billing/usage-based',
        },
        {
          name: 'Real-time usage and credit balance visibility',
          status: 'missing',
          description:
            'See usage totals and remaining credits during the period, not only at invoice time',
          docs: 'billing/subscriptions/usage-based/compare-metronome',
        },
        {
          name: 'Commits, minimums and ramp schedules',
          status: 'missing',
          description:
            'Commit a customer to a minimum spend that can step up over time',
          docs: 'billing/subscriptions/usage-based/compare-metronome',
        },
        {
          name: 'Draft or auto-finalise invoices from the usage platform',
          status: 'missing',
          description:
            'Decide whether invoices pushed from the usage platform finalise by themselves or wait for review',
          docs: 'billing/metronome-invoice-payment-reference',
        },
        {
          name: 'Migration to the usage platform',
          status: 'missing',
          description:
            'Follow a staged guide to move from meters to the usage platform',
          docs: 'billing/subscriptions/usage-based/migrate-to-metronome',
        },
        {
          name: 'Token billing for AI',
          status: 'missing',
          description:
            "Resell model tokens at a markup that tracks the providers' prices",
          docs: 'billing/token-billing',
        },
      ],
    },
    {
      name: 'Quotes',
      features: [
        {
          name: 'Quote editor',
          status: 'missing',
          description:
            'Build a price estimate for a customer from catalogue items, with no code',
          note: 'There are no quotes',
          docs: 'quotes/create',
        },
        {
          name: 'Add a customer while quoting',
          status: 'missing',
          description: 'Create a new customer from inside the quote editor',
          docs: 'quotes/create',
        },
        {
          name: 'Expiration date',
          status: 'missing',
          description:
            'Give a quote a date after which it can no longer be accepted',
          docs: 'quotes/create',
        },
        {
          name: 'Memo, header and footer',
          status: 'missing',
          description:
            'Write a memo, header and footer that are printed on the quote',
          docs: 'quotes/create',
        },
        {
          name: 'Quote template defaults',
          status: 'missing',
          description:
            'Store default header, footer and memo text for future quotes',
          docs: 'quotes/create',
        },
        {
          name: 'Default quote expiry',
          status: 'missing',
          description:
            'Set how many days after creation new quotes expire by default',
        },
        {
          name: 'Download preview',
          status: 'missing',
          description: 'Download a preview of the quote PDF before finalising',
          docs: 'quotes/create',
        },
        {
          name: 'Finalise a quote',
          status: 'missing',
          description: 'Lock a draft quote and give it a number',
          docs: 'quotes',
        },
        {
          name: 'Quote PDF',
          status: 'missing',
          description:
            'Download a branded PDF of the quote to send to the customer',
          docs: 'quotes',
        },
        {
          name: 'Quote statuses',
          status: 'missing',
          description:
            'Follow a quote through draft, open, accepted and cancelled',
          docs: 'quotes',
        },
        {
          name: 'Convert to invoice',
          status: 'missing',
          description:
            'Turn an accepted quote of one-time prices into a draft invoice',
          docs: 'quotes/create',
        },
        {
          name: 'Convert to subscription',
          status: 'missing',
          description:
            'Turn an accepted quote with a recurring price into a subscription',
          docs: 'quotes/create',
        },
        {
          name: 'Start now or schedule the start',
          status: 'missing',
          description:
            'Choose whether the quoted subscription begins at acceptance or on a set date',
          docs: 'quotes/create',
        },
        {
          name: 'Cancel a quote',
          status: 'missing',
          description: 'Cancel a draft or open quote from its menu',
          docs: 'quotes',
        },
        {
          name: 'Revise a quote',
          status: 'missing',
          description:
            'Create a new revision of an open quote that keeps its number',
          docs: 'quotes/clone',
        },
        {
          name: 'Duplicate a quote',
          status: 'missing',
          description: 'Copy a quote into a new draft',
          docs: 'quotes/clone',
        },
        {
          name: 'Quotes list page',
          status: 'missing',
          description: 'See all quotes with their status on one page',
          docs: 'quotes',
        },
        {
          name: 'Paid plan gate for quotes',
          status: 'missing',
          description:
            'Require a paid invoicing plan to finalise or accept quotes in live mode',
          docs: 'quotes',
        },
        {
          name: 'Custom coupons on quotes',
          status: 'missing',
          description: 'Apply a scripted coupon to a quote',
          docs: 'billing/scripts/discount-calculation',
        },
        {
          name: 'Multi-phase quotes',
          status: 'missing',
          description: 'Describe a staged deal as several phases in one quote',
          docs: 'billing/subscriptions/sales-led-billing',
        },
      ],
    },
    {
      name: 'Contracts',
      features: [
        {
          name: 'Contracts page',
          status: 'missing',
          description:
            'Create, edit, activate and cancel negotiated agreements from a list',
          docs: 'billing/contracts',
        },
        {
          name: 'Contract editor',
          status: 'missing',
          description:
            "Enter a contract's customer and recurring fees, with dates and quantities",
          docs: 'billing/contracts',
        },
        {
          name: 'Scheduled price override',
          status: 'missing',
          description:
            "Replace a fee's list price with a negotiated amount for a date range",
          docs: 'billing/contracts',
        },
        {
          name: 'Contract discount or markup',
          status: 'missing',
          description:
            'Apply a percentage discount or markup to chosen fees for a date range',
          docs: 'billing/contracts',
        },
        {
          name: 'Activate contract with review',
          status: 'missing',
          description:
            'Confirm the amount due and invoice date, then start billing',
          docs: 'billing/contracts',
        },
        {
          name: 'Contract lifecycle statuses',
          status: 'missing',
          description:
            'Follow a contract through draft, active, ended and cancelled',
          docs: 'billing/contracts',
        },
        {
          name: 'Contract collection method',
          status: 'missing',
          description:
            'Choose to send invoices or charge the payment method on file for a contract',
          docs: 'billing/contracts',
        },
        {
          name: 'Scheduled fees',
          status: 'missing',
          description: 'Bill fixed charges such as setup fees on set dates',
          docs: 'billing/contracts',
        },
        {
          name: 'Mid-contract quantity changes',
          status: 'missing',
          description:
            'Change seat counts during the term without rewriting the contract',
          docs: 'billing/contracts',
        },
        {
          name: 'Recover a failed contract payment',
          status: 'missing',
          description:
            'Send the customer a hosted invoice link when a contract payment fails',
          docs: 'billing/contracts/automatic-collection',
        },
      ],
    },
    {
      name: 'Sales-led billing',
      features: [
        {
          name: 'Deal flow from quote to contract',
          status: 'missing',
          description:
            'Take a deal from quote to subscription or invoice, then amend or renew it',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          name: 'Amendments',
          status: 'missing',
          description:
            'Apply an agreed change to a multi-phase deal in one step',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          name: 'Price migrations',
          status: 'missing',
          description:
            'Move existing subscriptions from an old price to a new one in bulk',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          name: 'Multiple and line-level discounts',
          status: 'missing',
          description:
            'Apply several discounts to a phase, or one to a single line',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          name: 'CRM app',
          status: 'missing',
          description: 'Manage subscriptions from inside a sales CRM',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          name: 'One account per legal entity',
          status: 'partial',
          description:
            'Run each legal entity as its own account with its own customers, catalogue and settings',
          note: 'An operator can host separate platforms on one instance through its API; no shared key or screen',
          docs: 'billing/multi-entity-business',
        },
        {
          name: 'Consolidated reporting across accounts',
          status: 'missing',
          description:
            'Export data from every account for combined metrics and accounting',
          docs: 'billing/multi-entity-business',
        },
      ],
    },
    {
      name: 'Entitlements',
      features: [
        {
          name: 'Features tab',
          status: 'missing',
          description:
            'Create named features with a lookup key in the product catalogue',
          note: '"Features" on a product page is an empty placeholder',
          docs: 'billing/entitlements',
        },
        {
          name: 'Attach a feature to products',
          status: 'missing',
          description: 'Attach a feature to one or more products, or remove it',
          docs: 'billing/entitlements',
        },
        {
          name: 'Automatic entitlements',
          status: 'missing',
          description:
            'Grant a customer each feature of their products for as long as they subscribe',
          docs: 'billing/entitlements',
        },
        {
          name: 'Edit or archive a feature',
          status: 'missing',
          description: 'Rename a feature or retire it',
          docs: 'billing/entitlements',
        },
        {
          name: 'Entitlement checks on iOS',
          status: 'missing',
          description: "Check a customer's entitlements inside an iOS app",
          docs: 'billing/subscriptions/manage-ios',
        },
      ],
    },
    {
      name: 'Billing analytics',
      features: [
        {
          name: 'Billing overview page',
          status: 'missing',
          description:
            'See recurring revenue, subscribers, trials, churn and usage on one page',
          note: 'Home charts cover gross volume, net volume and new customers only',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'MRR',
          status: 'missing',
          description: 'Chart monthly recurring revenue',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'MRR growth roll-forward',
          status: 'missing',
          description:
            'Break the change in MRR into new, expansion, contraction and churn',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Active subscribers and growth',
          status: 'missing',
          description: 'Count paying subscribers and how the number changed',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'New subscribers',
          status: 'missing',
          description:
            'Count customers who started paying for the first time in a period',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'ARPU',
          status: 'missing',
          description: 'See average recurring revenue per paying subscriber',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Subscriber lifetime value',
          status: 'missing',
          description:
            'Estimate what a subscriber is worth over their lifetime',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'New trials and trial conversion rate',
          status: 'missing',
          description: 'Count trials started and the share that became paid',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Subscriber churn rate and churned revenue',
          status: 'missing',
          description:
            'See the share of subscribers lost and the revenue that went with them',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Retention by cohort',
          status: 'missing',
          description:
            'See how many subscribers and how much revenue remain each month after first paying',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Aggregate usage and usage revenue',
          status: 'missing',
          description: 'Chart total metered usage and the revenue it produced',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Usage MRR',
          status: 'missing',
          description: 'Report the recurring revenue that comes from usage',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Accounts receivable aging',
          status: 'missing',
          description:
            'Group unpaid invoice balances by how long they have been outstanding',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Export a metric to CSV',
          status: 'missing',
          description:
            "Download a metric's series or its underlying rows as a file",
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Prebuilt report downloads',
          status: 'missing',
          description:
            'Download fixed-format reports of MRR and subscription metrics',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Configure metric definitions',
          status: 'missing',
          description:
            'Choose how discounts and trials count towards MRR and active subscribers',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Explore: drill-down',
          status: 'missing',
          description:
            'Click into a chart to see the customers and events behind each point',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Explore: filter and group',
          status: 'missing',
          description: 'Filter and group billing charts by product or price',
          docs: 'billing/subscriptions/analytics',
        },
        {
          name: 'Benchmarks',
          status: 'missing',
          description:
            'Compare churn, growth and other metrics with similar businesses',
          docs: 'billing/subscriptions/analytics/benchmarking',
        },
        {
          name: 'Compare with a previous period',
          status: 'missing',
          description: 'Set billing charts against the previous period',
          note: "Home's volume and customer charts compare with the previous period; there are no billing charts",
          docs: 'billing/subscriptions/analytics/benchmarking',
        },
      ],
    },
    {
      name: 'Testing and test clocks',
      features: [
        {
          name: 'Run simulation on a subscription',
          status: 'missing',
          description:
            'Advance time on a test subscription to watch renewals and trials play out',
          note: 'There are no test clocks',
          docs: 'billing/testing',
        },
        {
          name: 'Simulations page',
          status: 'missing',
          description:
            'Create and list simulations, each with a frozen start time',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          name: 'Add customers and subscriptions to a simulation',
          status: 'missing',
          description:
            'Create customers and their subscriptions inside a simulation',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          name: 'Advance time',
          status: 'missing',
          description:
            "Move a simulation's clock forward and fire the billing events due in between",
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          name: 'Finish simulation',
          status: 'missing',
          description: 'Delete a simulation with everything created in it',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          name: 'Simulation limits',
          status: 'missing',
          description:
            'Keep each simulation to a few customers and subscriptions',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          name: 'Test payment failures and confirmation steps',
          status: 'partial',
          description:
            'Make a test renewal fail or need confirmation, to try out dunning',
          note: 'The simulated test wallet can decline a checkout payment; a renewal cannot be made to fail on demand',
          docs: 'billing/testing',
        },
        {
          name: 'Trigger test webhook events',
          status: 'missing',
          description:
            'Send made-up subscription events to test a webhook handler',
          docs: 'billing/testing',
        },
        {
          name: 'Clean up test subscriptions',
          status: 'missing',
          description: 'Cancel test subscriptions in bulk with one button',
          docs: 'billing/testing/bestpractices',
        },
      ],
    },
    {
      name: 'Migration tools',
      features: [
        {
          name: 'Billing migration toolkit',
          status: 'missing',
          description:
            'Import existing subscriptions from another billing system with no code',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'CSV templates',
          status: 'missing',
          description: 'Download templates for the import file',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Upload and validate CSV',
          status: 'missing',
          description:
            'Upload an import file and have each row checked before anything is created',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Default payment source check',
          status: 'missing',
          description:
            'Block imported subscriptions whose customer has no payment method',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Review summary and start',
          status: 'missing',
          description:
            'Review the counts and first go-live date before committing an import',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Track and list migrations',
          status: 'missing',
          description: 'See every import with its file, count and status',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Cancel a migration',
          status: 'missing',
          description: 'Roll back an import soon after scheduling it',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Download and fix validation errors',
          status: 'missing',
          description:
            'Download a file of rejected rows, fix them and upload again',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          name: 'Payment data import from another processor',
          status: 'not_applicable',
          description:
            'Move saved card details over from the previous processor',
          note: 'Moves saved card details; a wallet has to be authorised again by its owner',
          docs: 'billing/subscriptions/migrate-subscriptions',
        },
        {
          name: 'Import with the API',
          status: 'missing',
          description:
            'Recreate subscriptions by script with their old start and renewal dates',
          note: 'A subscription can only collect once its customer has authorised it at checkout',
          docs: 'billing/subscriptions/import-subscriptions',
        },
        {
          name: 'Migrate legacy usage records to meters',
          status: 'missing',
          description: 'Move older metered prices over to meters',
          docs: 'billing/subscriptions/usage-based-legacy/migration-guide',
        },
      ],
    },
  ],
};
