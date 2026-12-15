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
          id: 'billing.subscription-management.create-a-subscription-in-the-dashboard',
          name: 'Create a subscription in the Dashboard',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Start a subscription for a customer by picking products and prices, with no code',
          note: '"Create subscription" is disabled; subscriptions start from checkout or a payment link',
          docs: 'billing/subscriptions/overview',
        },
        {
          id: 'billing.subscription-management.subscription-list-filtered-by-status',
          name: 'Subscription list filtered by status',
          status: 'partial',
          needs: ['search-filters'],
          description:
            'Browse every subscription on one page and narrow the list by status',
          note: 'The list has Active, Paused, Canceled and All filters; none for trialing, past due or unpaid',
          docs: 'billing/subscriptions/overview',
        },
        {
          id: 'billing.subscription-management.23-hour-window-for-the-first-payment',
          name: '23-hour window for the first payment',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Let a new subscription lapse by itself when its first invoice is not paid within about a day',
          docs: 'billing/subscriptions/overview',
        },
        {
          id: 'billing.subscription-management.status-resolution-setting',
          name: 'Status resolution setting',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose whether a subscription is active again once its latest invoice is paid, or only when all are',
          docs: 'billing/subscriptions/overview',
        },
        {
          id: 'billing.subscription-management.cancel-from-the-dashboard',
          name: 'Cancel from the Dashboard',
          status: 'partial',
          needs: ['subscription-editor'],
          description:
            'Cancel a subscription now, at the end of the period, or on a chosen date',
          note: 'Subscriptions > Cancel ends it now or at the end of the period; there is no custom date',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.refund-choice-on-cancel',
          name: 'Refund choice on cancel',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Refund the unused time or the last payment when cancelling',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.final-invoice-on-cancel',
          name: 'Final invoice on cancel',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
          description:
            'Bill outstanding prorations and usage on a last invoice when cancelling',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.don-t-cancel',
          name: "Don't cancel",
          status: 'supported',
          description: 'Undo a scheduled cancellation before the period ends',
          note: '"Don\'t cancel" on a subscription that is set to cancel at the end of the period',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.cancel-after-a-number-of-periods',
          name: 'Cancel after a number of periods',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'End a subscription by itself after a set number of billing periods',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.automatic-cancellation-after-a-dispute',
          name: 'Automatic cancellation after a dispute',
          status: 'not_applicable',
          description:
            'Cancel a subscription when one of its charges is disputed',
          note: 'On-chain payments cannot be disputed',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.automatic-cancellation-after-failed-attempts',
          name: 'Automatic cancellation after failed attempts',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Cancel a subscription by itself after a set number of failed charges',
          note: 'After the last retry a subscription becomes unpaid; it is never cancelled automatically',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.invoices-stop-collecting-on-cancel',
          name: 'Invoices stop collecting on cancel',
          status: 'partial',
          needs: ['invoice-editor'],
          description:
            "Stop charging and chasing a cancelled subscription's open invoices",
          note: 'Open invoices of a cancelled subscription are no longer retried; they cannot be collected by hand',
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.workflow-delete-pending-invoice-items-after-canc',
          name: 'Workflow: delete pending invoice items after cancellation',
          status: 'missing',
          needs: ['automation'],
          description:
            "Remove a cancelled subscription's pending items so they are not billed later",
          docs: 'billing/subscriptions/cancel',
        },
        {
          id: 'billing.subscription-management.pause-a-subscription-from-the-dashboard',
          name: 'Pause a subscription from the Dashboard',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Pause a subscription so that service and invoices stop at once',
          docs: 'billing/subscriptions/pause',
        },
        {
          id: 'billing.subscription-management.resume-a-subscription-from-the-dashboard',
          name: 'Resume a subscription from the Dashboard',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Restart a paused subscription and choose how the restart is billed',
          docs: 'billing/subscriptions/pause',
        },
        {
          id: 'billing.subscription-management.preview-the-pause-or-resume-invoice',
          name: 'Preview the pause or resume invoice',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'See the credits and charges a pause or resume would create before doing it',
          docs: 'billing/subscriptions/pause',
        },
        {
          id: 'billing.subscription-management.pause-reason-on-the-subscription',
          name: 'Pause reason on the subscription',
          status: 'missing',
          needs: ['subscription-editor'],
          description: 'See when and why a subscription was paused',
          docs: 'billing/subscriptions/pause',
        },
        {
          id: 'billing.subscription-management.pause-payment-collection',
          name: 'Pause payment collection',
          status: 'partial',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Keep a subscription active but stop collecting, for now or until a chosen date',
          note: 'API only (pause_collection): renewals stop being collected. No dashboard action, and an end date is not acted on',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          id: 'billing.subscription-management.invoice-behaviour-while-collection-is-paused',
          name: 'Invoice behaviour while collection is paused',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose whether invoices raised during a pause are kept as drafts, written off or voided',
          note: 'No invoices are raised while collection is paused',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          id: 'billing.subscription-management.resume-payment-collection',
          name: 'Resume payment collection',
          status: 'partial',
          needs: ['subscription-editor'],
          description:
            'Start collecting again on a subscription whose collection was paused',
          note: 'API only: clearing pause_collection restarts renewals; there is no dashboard action',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          id: 'billing.subscription-management.workflow-resume-collection-on-draft-invoices',
          name: 'Workflow: resume collection on draft invoices',
          status: 'missing',
          needs: ['automation'],
          description:
            'Turn collection back on for every draft invoice once a pause ends',
          docs: 'billing/subscriptions/pause-payment',
        },
        {
          id: 'billing.subscription-management.query-paused-subscriptions-in-sigma',
          name: 'Query paused subscriptions in Sigma',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'List paused subscriptions with their reason and time using SQL',
          docs: 'billing/subscriptions/pause',
        },
        {
          id: 'billing.subscription-management.schedule-a-future-pause',
          name: 'Schedule a future pause',
          status: 'missing',
          needs: ['subscription-editor'],
          description: 'Pick a later date for a pause to start',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.schedule-a-resume-date',
          name: 'Schedule a resume date',
          status: 'missing',
          needs: ['subscription-editor'],
          description: 'Keep a subscription paused until a chosen date',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.resume-condition',
          name: 'Resume condition',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose whether a resume needs its payment to succeed before it takes effect',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.reschedule-pause-don-t-pause',
          name: "Reschedule pause / Don't pause",
          status: 'missing',
          needs: ['subscription-editor'],
          description: 'Move or call off a planned pause before it starts',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.reschedule-resume-don-t-resume',
          name: "Reschedule resume / Don't resume",
          status: 'missing',
          needs: ['subscription-editor'],
          description: 'Move a planned resume, start it now, or remove it',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.resume-now-with-invoice-preview',
          name: 'Resume now with invoice preview',
          status: 'missing',
          needs: ['subscription-editor'],
          description: 'See what a resume will charge before confirming it',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.pause-and-resume-status-tracking',
          name: 'Pause and resume status tracking',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Follow each planned pause and resume through its own status, with any error',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.resolve-a-pending-resume',
          name: 'Resolve a pending resume',
          status: 'missing',
          needs: ['subscription-editor', 'invoice-editor'],
          description:
            'Pay, write off or void the resume invoice to finish or abandon a resume',
          docs: 'billing/subscriptions/pause/schedules',
        },
        {
          id: 'billing.subscription-management.update-subscription-form',
          name: 'Update subscription form',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            "Change a subscription's prices, quantities, trial, discounts or billing date in place",
          note: '"Update subscription" is disabled; only cancellation and metadata can be changed',
          docs: 'billing/subscriptions/change',
        },
        {
          id: 'billing.subscription-management.upgrade-or-downgrade-price',
          name: 'Upgrade or downgrade price',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description: 'Move a subscription to a different price',
          docs: 'billing/subscriptions/change-price',
        },
        {
          id: 'billing.subscription-management.bill-immediately-for-a-change',
          name: 'Bill immediately for a change',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Invoice a change at once instead of adding it to the next invoice',
          docs: 'billing/subscriptions/change-price',
        },
        {
          id: 'billing.subscription-management.backdate-a-new-subscription',
          name: 'Backdate a new subscription',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
          description:
            'Record a subscription as starting in the past and invoice the time since',
          docs: 'billing/subscriptions/backdating',
        },
        {
          id: 'billing.subscription-management.backdate-without-charging',
          name: 'Backdate without charging',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Record a past start date with no charge for the time already gone',
          docs: 'billing/subscriptions/backdating',
        },
        {
          id: 'billing.subscription-management.backdate-with-a-chosen-next-billing-date',
          name: 'Backdate with a chosen next billing date',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Set a past start date and the next renewal date, so a migrated subscription keeps its cycle',
          docs: 'billing/subscriptions/backdating',
        },
        {
          id: 'billing.subscription-management.backdating-in-checkout',
          name: 'Backdating in Checkout',
          status: 'missing',
          needs: ['billing-logic', 'checkout-behaviour'],
          description:
            'Start a subscription from hosted checkout with a start date in the past',
          docs: 'billing/subscriptions/backdating',
        },
        {
          id: 'billing.subscription-management.coupon-duration-counts-from-the-backdated-start',
          name: 'Coupon duration counts from the backdated start',
          status: 'missing',
          needs: ['discounts', 'billing-logic'],
          description:
            'Use up a repeating discount from the past start date, not from the day of creation',
          docs: 'billing/subscriptions/backdating',
        },
        {
          id: 'billing.subscription-management.set-the-billing-date-on-a-new-subscription',
          name: 'Set the billing date on a new subscription',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose the day billing periods start, such as the 1st of each month',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          id: 'billing.subscription-management.end-of-month-anchoring',
          name: 'End-of-month anchoring',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Renew on the last day of shorter months when a subscription is anchored on the 31st',
          note: 'A period is a fixed length (a month is 30 days), so renewals do not follow the calendar',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          id: 'billing.subscription-management.reset-the-billing-cycle',
          name: 'Reset the billing cycle',
          status: 'missing',
          needs: ['billing-logic'],
          description: "Restart a subscription's billing period from now",
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          id: 'billing.subscription-management.reset-the-billing-period-to-a-specific-time',
          name: 'Reset the billing period to a specific time',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Move the billing date to a chosen moment',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          id: 'billing.subscription-management.shift-the-billing-date-with-a-trial',
          name: 'Shift the billing date with a trial',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
          description:
            'Add a trial to an active subscription so the next charge falls on a chosen date',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          id: 'billing.subscription-management.billing-date-in-checkout',
          name: 'Billing date in Checkout',
          status: 'missing',
          needs: ['billing-logic', 'checkout-behaviour'],
          description: 'Start a checkout subscription on a chosen billing date',
          docs: 'billing/subscriptions/billing-cycle',
        },
        {
          id: 'billing.subscription-management.multiple-products-on-one-subscription',
          name: 'Multiple products on one subscription',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Bill several products together on one subscription and one invoice',
          note: 'A subscription started at checkout holds exactly one recurring price',
          docs: 'billing/subscriptions/quantities',
        },
        {
          id: 'billing.subscription-management.quantities-per-seat',
          name: 'Quantities (per-seat)',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Set how many units of a price a customer subscribes to, and change it later',
          note: 'A recurring line item is refused a quantity above 1',
          docs: 'billing/subscriptions/quantities',
        },
        {
          id: 'billing.subscription-management.several-subscriptions-per-customer',
          name: 'Several subscriptions per customer',
          status: 'partial',
          needs: ['checkout-behaviour'],
          description:
            'Let one customer hold independent subscriptions, each with its own dates and status',
          note: 'Works when checkout is created for an existing customer by API; a payment link makes a new customer each time',
          docs: 'billing/subscriptions/quantities',
        },
        {
          id: 'billing.subscription-management.mixed-interval-subscription',
          name: 'Mixed interval subscription',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Hold items that bill on different intervals in one subscription',
          docs: 'billing/subscriptions/mixed-interval',
        },
        {
          id: 'billing.subscription-management.one-dunning-outcome-per-subscription',
          name: 'One dunning outcome per subscription',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Apply the failed-payment outcome to the whole subscription, whichever item failed',
          docs: 'billing/subscriptions/mixed-interval',
        },
        {
          id: 'billing.subscription-management.billing-mode-selector',
          name: 'Billing mode selector',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose flexible or classic billing behaviour for a subscription',
          note: 'The mode is shown on the subscription page but changes nothing',
          docs: 'billing/subscriptions/billing-mode',
        },
        {
          id: 'billing.subscription-management.default-billing-mode-setting',
          name: 'Default billing mode setting',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Set which billing mode new subscriptions start with',
          docs: 'billing/subscriptions/billing-mode',
        },
        {
          id: 'billing.subscription-management.migrate-a-subscription-to-flexible-mode',
          name: 'Migrate a subscription to flexible mode',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Switch an existing subscription to flexible billing mode',
          docs: 'billing/subscriptions/billing-mode',
        },
        {
          id: 'billing.subscription-management.collection-method-charge-automatically-or-send-i',
          name: 'Collection method: charge automatically or send invoice',
          status: 'partial',
          needs: ['email', 'hosted-invoice', 'billing-logic'],
          description:
            'Choose per subscription between charging the saved method and sending an invoice to pay',
          note: 'Renewals are always charged from the authorised wallet; there is no working send-an-invoice option',
          docs: 'billing/collection-method',
        },
        {
          id: 'billing.subscription-management.days-until-due-for-sent-invoices',
          name: 'Days until due for sent invoices',
          status: 'missing',
          needs: ['billing-logic', 'email'],
          description:
            'Set how long a customer has to pay each invoice they are sent',
          docs: 'billing/collection-method',
        },
        {
          id: 'billing.subscription-management.reminder-schedule-for-sent-invoices',
          name: 'Reminder schedule for sent invoices',
          status: 'missing',
          needs: ['email'],
          description:
            "Send up to three reminders around an invoice's due date",
          docs: 'billing/collection-method',
        },
        {
          id: 'billing.subscription-management.action-when-a-sent-invoice-stays-unpaid',
          name: 'Action when a sent invoice stays unpaid',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Cancel a subscription, or mark it unpaid, once its invoice is long overdue',
          docs: 'billing/collection-method',
        },
        {
          id: 'billing.subscription-management.payment-method-types-per-subscription',
          name: 'Payment method types per subscription',
          status: 'not_applicable',
          description:
            "Tick which payment method types a subscription's invoices accept",
          note: 'USDC from a wallet is the only payment method',
          docs: 'billing/subscriptions/payment-methods-setting',
        },
        {
          id: 'billing.subscription-management.pending-updates',
          name: 'Pending updates',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Apply a change that needs payment only if its invoice is paid',
          docs: 'billing/subscriptions/pending-updates',
        },
        {
          id: 'billing.subscription-management.bill-upfront-prebilling',
          name: 'Bill upfront (prebilling)',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Have a customer pay now for several future periods',
          docs: 'billing/subscriptions/prebilling',
        },
        {
          id: 'billing.subscription-management.early-renewal-billing',
          name: 'Early renewal billing',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Issue the renewal invoice ahead of the renewal date',
          docs: 'billing/subscriptions/prebilling',
        },
        {
          id: 'billing.subscription-management.early-cancellation-fee',
          name: 'Early cancellation fee',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Bill the rest of a committed term, then cancel',
          docs: 'billing/subscriptions/prebilling',
        },
        {
          id: 'billing.subscription-management.share-payment-update-link',
          name: 'Share payment update link',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Send a customer a single-use link to replace the payment method for one subscription',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-management.pause-collection-for-every-subscription',
          name: 'Pause collection for every subscription',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Stop collecting on all existing subscriptions at once from one setting',
        },
      ],
    },
    {
      name: 'Customer portal',
      features: [
        {
          id: 'billing.customer-portal.hosted-self-service-portal',
          name: 'Hosted self-service portal',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Give customers one hosted page to manage billing details, payment methods, subscriptions and invoices',
          note: 'There is no customer portal: a buyer cannot see, change or cancel a subscription',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.no-code-login-link',
          name: 'No-code login link',
          status: 'missing',
          needs: ['customer-portal', 'email'],
          description:
            'Share one permanent link; a customer enters their email and gets a one-time sign-in link',
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          id: 'billing.customer-portal.portal-link-added-to-customer-emails',
          name: 'Portal link added to customer emails',
          status: 'missing',
          needs: ['email', 'customer-portal'],
          description:
            'Include a link to the portal in the emails sent to customers',
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          id: 'billing.customer-portal.prefilled-email-on-the-login-link',
          name: 'Prefilled email on the login link',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            "Fill in the customer's email on the portal sign-in page from the link",
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          id: 'billing.customer-portal.login-matches-most-recent-subscribed-customer',
          name: 'Login matches most recent subscribed customer',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Sign in the newest customer with an active subscription when several share an email',
          docs: 'customer-management/activate-no-code-customer-portal',
        },
        {
          id: 'billing.customer-portal.portal-settings-page',
          name: 'Portal settings page',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Switch each portal capability on or off from one settings screen',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.switch-plan',
          name: 'Switch plan',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let customers move to another product or price from a list the merchant picks',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.update-quantities',
          name: 'Update quantities',
          status: 'missing',
          needs: ['customer-portal', 'billing-logic'],
          description:
            'Let customers raise or lower their number of seats, within set limits',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.proration-of-portal-updates',
          name: 'Proration of portal updates',
          status: 'missing',
          needs: ['customer-portal', 'billing-logic'],
          description:
            'Choose whether portal plan changes are prorated and when the difference is billed',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.schedule-downgrades-for-period-end',
          name: 'Schedule downgrades for period end',
          status: 'missing',
          needs: ['customer-portal', 'billing-logic'],
          description:
            "Make a customer's downgrade take effect at the end of the period instead of at once",
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.promotion-codes-on-updates',
          name: 'Promotion codes on updates',
          status: 'missing',
          needs: ['customer-portal', 'discounts'],
          description:
            'Let customers enter a promotion code when they change plan in the portal',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.trial-behaviour-on-portal-updates',
          name: 'Trial behaviour on portal updates',
          status: 'missing',
          needs: ['customer-portal', 'billing-logic'],
          description:
            'Decide whether a change made during a trial ends the trial or keeps it running',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.cancel-subscription',
          name: 'Cancel subscription',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let customers cancel their own subscription, at once or at the end of the period',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.renew-a-subscription-set-to-cancel',
          name: 'Renew a subscription set to cancel',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let a customer undo their own cancellation before the period closes',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.cancellation-survey',
          name: 'Cancellation survey',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Ask cancelling customers why they are leaving, from a set of standard reasons',
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.custom-cancellation-reasons',
          name: 'Custom cancellation reasons',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            "Add the merchant's own reasons to the cancellation survey",
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.review-cancellation-feedback',
          name: 'Review cancellation feedback',
          status: 'missing',
          needs: ['subscription-editor', 'customer-portal'],
          description:
            'Read the reason and comment a customer left when they cancelled',
          note: 'The API stores a reason and comment on a subscription; the dashboard does not show them',
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.lost-benefits-list',
          name: 'Lost benefits list',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Show a customer what they will lose before they confirm a cancellation',
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.lost-benefit-wording-per-feature',
          name: 'Lost-benefit wording per feature',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Write a cancellation-specific message for each product feature',
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.lost-benefits-for-multi-item-subscriptions',
          name: 'Lost benefits for multi-item subscriptions',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            "Pick which item's benefits to show when a subscription has several items",
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.retention-coupon',
          name: 'Retention coupon',
          status: 'missing',
          needs: ['customer-portal', 'discounts'],
          description:
            'Offer a chosen discount to a customer who starts to cancel',
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.customer-portal.pause-subscriptions',
          name: 'Pause subscriptions',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let customers pause their subscription from the end of the current period',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.pause-durations',
          name: 'Pause durations',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'Offer customers a choice of pause lengths',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.pause-summary-before-confirming',
          name: 'Pause summary before confirming',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Show the pause and resume dates before the customer confirms',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.remove-an-upcoming-pause',
          name: 'Remove an upcoming pause',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let a customer call off a pause that has not started yet',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.resume-early-or-cancel-while-paused',
          name: 'Resume early or cancel while paused',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'Let a paused customer come back early or cancel',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.pause-limit-of-once-a-year',
          name: 'Pause limit of once a year',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Limit portal pauses to one per subscription every 12 months',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.resume-only-after-payment',
          name: 'Resume only after payment',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Resume a paused subscription only when the payment for the new period succeeds',
          docs: 'customer-management/pause-subscriptions',
        },
        {
          id: 'billing.customer-portal.update-billing-information',
          name: 'Update billing information',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let customers edit their name, email, addresses, phone and tax ID, as the merchant allows',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.tax-id-self-service',
          name: 'Tax ID self-service',
          status: 'missing',
          needs: ['customer-portal', 'tax'],
          description:
            'Let customers add and change the tax IDs shown on their invoices',
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          id: 'billing.customer-portal.update-payment-methods',
          name: 'Update payment methods',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Let customers add, remove and choose the payment method used for their subscription',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.supported-payment-methods-in-the-portal',
          name: 'Supported payment methods in the portal',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Accept a set list of payment method types in the portal, stablecoins among them',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.invoice-history',
          name: 'Invoice history',
          status: 'missing',
          needs: ['customer-portal', 'hosted-invoice', 'pdf'],
          description:
            'Let customers see, download and pay their current and past invoices',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.invoice-only-use',
          name: 'Invoice-only use',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Use the portal for one-off invoices when there are no subscriptions',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.pay-to-unlock-a-past-due-subscription',
          name: 'Pay to unlock a past-due subscription',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Show a pay action in place of cancel and update when a subscription is past due',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.headline-text',
          name: 'Headline text',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'Set the introductory line at the top of the portal',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.terms-of-service-link',
          name: 'Terms of service link',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            "Show the merchant's terms when a customer changes a subscription or payment method",
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.default-return-link',
          name: 'Default return link',
          status: 'missing',
          needs: ['customer-portal'],
          description: "Set where the portal's link back to the business goes",
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.custom-domain',
          name: 'Custom domain',
          status: 'missing',
          needs: ['custom-domains', 'customer-portal'],
          description: "Serve the portal from the merchant's own domain",
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.branding',
          name: 'Branding',
          status: 'missing',
          needs: ['customer-portal', 'branding'],
          description:
            "Show the portal with the account's logo, colours and business name",
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.connected-account-branding',
          name: 'Connected-account branding',
          status: 'missing',
          needs: ['customer-portal', 'branding', 'connect-seller'],
          description:
            "Show a connected account's name and logo, and only its subscriptions and invoices",
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          id: 'billing.customer-portal.localisation',
          name: 'Localisation',
          status: 'missing',
          needs: ['customer-portal', 'localisation'],
          description: "Show the portal in the customer's own language",
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.preview-while-configuring',
          name: 'Preview while configuring',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Open a read-only preview of the portal from its settings',
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          id: 'billing.customer-portal.open-customer-portal-from-a-customer',
          name: 'Open customer portal from a customer',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Open the portal as a given customer from their page, for testing',
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-portal.short-lived-sessions',
          name: 'Short-lived sessions',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Expire a portal link after a few minutes unused, or an hour after the last activity',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.multiple-configurations',
          name: 'Multiple configurations',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Give different groups of customers different portal features and catalogues',
          docs: 'customer-management/integrate-customer-portal',
        },
        {
          id: 'billing.customer-portal.deep-link-update-payment-method',
          name: 'Deep link: update payment method',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'Send a customer straight to adding a payment method',
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.deep-link-cancel',
          name: 'Deep link: cancel',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Send a customer straight to cancelling one subscription',
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.deep-link-pause',
          name: 'Deep link: pause',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'Send a customer straight to pausing one subscription',
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.deep-link-choose-a-new-plan',
          name: 'Deep link: choose a new plan',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Send a customer straight to the plan and quantity picker',
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.deep-link-confirm-a-chosen-change',
          name: 'Deep link: confirm a chosen change',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            "Show the invoice for a change picked on the merchant's site and take confirmation",
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.deep-link-update-billing-details',
          name: 'Deep link: update billing details',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Send a customer straight to editing their billing address and tax ID',
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.after-completion-behaviour',
          name: 'After-completion behaviour',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Choose what a customer sees after a deep-linked task: a message, a redirect or the portal',
          docs: 'customer-management/portal-deep-links',
        },
        {
          id: 'billing.customer-portal.works-with-checkout-pricing-table-and-payment-li',
          name: 'Works with Checkout, pricing table and Payment Links',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Manage subscriptions started on any hosted page in the same portal',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.portal-on-ios',
          name: 'Portal on iOS',
          status: 'missing',
          needs: ['customer-portal', 'embedded-ui'],
          description: 'Present the portal inside an iOS app with a native SDK',
          docs: 'billing/subscriptions/manage-ios',
        },
        {
          id: 'billing.customer-portal.not-embeddable-in-an-iframe',
          name: 'Not embeddable in an iframe',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Open the portal only as its own page, never framed inside another site',
          docs: 'customer-management',
        },
        {
          id: 'billing.customer-portal.newer-portal-experience-preview',
          name: 'Newer portal experience (preview)',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Opt in to a newer, mobile-friendly portal that also lets customers pause',
        },
      ],
    },
    {
      name: 'Customer emails',
      features: [
        {
          id: 'billing.customer-emails.subscription-email-settings',
          name: 'Subscription email settings',
          status: 'missing',
          needs: ['email'],
          description:
            'Switch each automatic customer email on or off from one screen',
          note: 'Zoneless sends no email of any kind',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.failed-payment-email',
          name: 'Failed payment email',
          status: 'missing',
          needs: ['email'],
          description:
            'Tell a customer their subscription payment failed and link to a page to fix it',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.unpaid-recurring-invoice-reminders',
          name: 'Unpaid recurring invoice reminders',
          status: 'missing',
          needs: ['email'],
          description:
            'Send scheduled reminders for subscription invoices that await manual payment',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.trial-ending-reminder',
          name: 'Trial ending reminder',
          status: 'missing',
          needs: ['email'],
          description:
            'Email a customer 7 days before a free trial ends, with a link to add a payment method or cancel',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.upcoming-renewal-reminder',
          name: 'Upcoming renewal reminder',
          status: 'missing',
          needs: ['email'],
          description:
            'Email a customer a set number of days before their subscription renews',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.payment-confirmation-email',
          name: 'Payment confirmation email',
          status: 'not_applicable',
          description:
            'Email a link to confirm a payment that needs the customer to act',
          note: '3D Secure and Boleto confirmations are card and bank steps',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.payment-confirmation-reminders',
          name: 'Payment confirmation reminders',
          status: 'not_applicable',
          description:
            'Keep reminding a customer until they confirm a payment or it expires',
          note: '3D Secure and Boleto confirmations are card and bank steps',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.expiring-card-email',
          name: 'Expiring card email',
          status: 'not_applicable',
          description: 'Email a customer a month before their card expires',
          note: 'A wallet has no expiry date',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.link-destination-hosted-page-or-own-page',
          name: 'Link destination: hosted page or own page',
          status: 'missing',
          needs: ['email'],
          description:
            "Choose whether email links open a hosted page or the merchant's own page",
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.hosted-payment-method-update-page',
          name: 'Hosted payment method update page',
          status: 'missing',
          needs: ['customer-portal', 'email'],
          description:
            'Give a customer a private page to replace the payment method for one subscription',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.activate-a-paused-trial-from-the-email',
          name: 'Activate a paused trial from the email',
          status: 'missing',
          needs: ['email', 'customer-portal'],
          description:
            'Let a customer whose trial paused add a payment method and start from an emailed link',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.manage-subscription-link',
          name: 'Manage subscription link',
          status: 'missing',
          needs: ['email', 'customer-portal'],
          description:
            'Put a link in emails that takes the customer to manage or cancel',
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.test-emails-in-a-sandbox',
          name: 'Test emails in a sandbox',
          status: 'missing',
          needs: ['email'],
          description:
            "Send test-mode emails only to a team member's confirmed address",
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.email-log-on-the-customer',
          name: 'Email log on the customer',
          status: 'missing',
          needs: ['email'],
          description:
            "See on a customer's page which emails they were sent recently",
          docs: 'billing/revenue-recovery/customer-emails',
        },
        {
          id: 'billing.customer-emails.hosted-or-self-sent-trial-reminders',
          name: 'Hosted or self-sent trial reminders',
          status: 'partial',
          needs: ['email', 'billing-logic'],
          description:
            'Have the trial reminder sent for you, or send your own from the trial-ending event',
          note: 'No hosted reminder. The trial-ending event is sent only when a trial is created or changed within 3 days of its end',
          docs: 'billing/subscriptions/trials/manage-trial-compliance',
        },
        {
          id: 'billing.customer-emails.email-choices-and-custom-sending-domain',
          name: 'Email choices and custom sending domain',
          status: 'missing',
          needs: ['email', 'custom-domains'],
          description:
            "Control every customer email from one page and send them from the merchant's own domain",
          docs: 'customer-management/configure-portal',
        },
        {
          id: 'billing.customer-emails.email-finalised-invoices-and-credit-notes',
          name: 'Email finalised invoices and credit notes',
          status: 'missing',
          needs: ['email'],
          description:
            'Send customers their finalised subscription invoices and credit notes by email',
        },
      ],
    },
    {
      name: 'Revenue recovery',
      features: [
        {
          id: 'billing.revenue-recovery.smart-retries',
          name: 'Smart Retries',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            'Retry a failed subscription payment at times a model picks, within a set count and window',
          note: 'Failed renewals are retried, but on a fixed schedule: no model, and no count or window to set',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.custom-retry-schedule',
          name: 'Custom retry schedule',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            'Define up to three retries, each a set number of days after the last attempt',
          note: 'Three retries run 1, 3 and 5 days after each failure; the schedule cannot be changed',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.subscription-status-when-all-retries-fail',
          name: 'Subscription status when all retries fail',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            'Choose what happens to a subscription after the last retry: cancel, unpaid, past due or pause',
          note: 'Past due while retrying, then always unpaid; there is no setting',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.invoice-status-when-all-retries-fail',
          name: 'Invoice status when all retries fail',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            'Choose whether the invoice is left open or written off after the last retry',
          note: 'Always marked uncollectible; there is no setting',
          docs: 'billing/collection-method',
        },
        {
          id: 'billing.revenue-recovery.payment-method-order-on-retry',
          name: 'Payment method order on retry',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            "Retry with the subscription's default payment method, then the customer's default",
          note: 'A retry charges the wallet authorised at checkout; there is no customer default to fall back on',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.retries-for-one-time-invoices',
          name: 'Retries for one-time invoices',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Apply automatic retries to invoices that do not come from subscriptions',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.no-retry-after-a-hard-decline',
          name: 'No retry after a hard decline',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Stop retrying when the payment method is refused outright, until a new one is supplied',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.local-payment-method-retries',
          name: 'Local payment method retries',
          status: 'not_applicable',
          description:
            'Turn on retries for each kind of bank debit, with its own limits',
          note: 'Bank debits only',
          docs: 'billing/revenue-recovery/smart-retries',
        },
        {
          id: 'billing.revenue-recovery.smart-retries-signal',
          name: 'Smart Retries Signal',
          status: 'not_applicable',
          description:
            'Be told when a failed card payment is likely to succeed if retried now',
          note: 'A signal about failed card payments',
          docs: 'billing/revenue-recovery/smart-retries-signal',
        },
        {
          id: 'billing.revenue-recovery.pause-after-first-failed-renewal',
          name: 'Pause after first failed renewal',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Pause a subscription as soon as the first attempt on a renewal fails',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          id: 'billing.revenue-recovery.pause-after-retries-are-exhausted',
          name: 'Pause after retries are exhausted',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Pause instead of cancelling when the last retry fails',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          id: 'billing.revenue-recovery.resume-when-the-failed-invoice-is-settled',
          name: 'Resume when the failed invoice is settled',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose whether a subscription paused for non-payment resumes by itself once paid',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          id: 'billing.revenue-recovery.reset-billing-date-on-resume',
          name: 'Reset billing date on resume',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Start a fresh billing period on the day a subscription resumes',
          docs: 'billing/revenue-recovery/smart-retries/pause-on-payment-failure',
        },
        {
          id: 'billing.revenue-recovery.automatic-card-updates',
          name: 'Automatic card updates',
          status: 'not_applicable',
          description:
            'Replace a saved card number when the bank issues a new card',
          note: 'Saved cards only',
          docs: 'billing/revenue-recovery',
        },
        {
          id: 'billing.revenue-recovery.outcome-when-a-payment-stays-unconfirmed',
          name: 'Outcome when a payment stays unconfirmed',
          status: 'not_applicable',
          description:
            'Choose what happens to a subscription and its invoice left waiting on confirmation',
          note: 'Confirmation by 3D Secure is a card step',
        },
        {
          id: 'billing.revenue-recovery.revenue-recovery-overview',
          name: 'Revenue recovery overview',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See failed-payment and recovery figures for recurring payments on one page',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          id: 'billing.revenue-recovery.failed-and-recovered-payment-figures',
          name: 'Failed and recovered payment figures',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how much subscription volume failed first time and how much was later recovered',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          id: 'billing.revenue-recovery.recovery-breakdown-chart',
          name: 'Recovery breakdown chart',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Split failed volume by month into recovered, still in recovery and lost',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          id: 'billing.revenue-recovery.recovered-volume-by-method',
          name: 'Recovered volume by method',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how much was recovered by retries, by emails and by other means',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          id: 'billing.revenue-recovery.failed-volume-by-decline-reason',
          name: 'Failed volume by decline reason',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'See the top reasons payments failed, by volume',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          id: 'billing.revenue-recovery.top-customers-in-recovery',
          name: 'Top customers in recovery',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'List customers whose payments are still being retried, so staff can reach out',
          docs: 'billing/revenue-recovery/recovery-analytics',
        },
        {
          id: 'billing.revenue-recovery.recovery-setup-checklist',
          name: 'Recovery setup checklist',
          status: 'missing',
          needs: ['billing-logic', 'email'],
          description: 'Follow a checklist of the recovery options to turn on',
          docs: 'billing/revenue-recovery',
        },
        {
          id: 'billing.revenue-recovery.pay-as-you-go-abuse-signal',
          name: 'Pay-as-you-go abuse signal',
          status: 'missing',
          needs: ['usage-billing'],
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
          id: 'billing.coupons-and-promotion-codes.create-a-coupon',
          name: 'Create a coupon',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Create a discount with a name, type and amount from the product catalogue',
          note: 'There are no coupons or promotion codes',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.percentage-or-fixed-amount-off',
          name: 'Percentage or fixed amount off',
          status: 'missing',
          needs: ['discounts'],
          description: 'Take a percentage or a flat amount off',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.coupon-duration',
          name: 'Coupon duration',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Apply a discount once, for a number of months, or forever',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.apply-to-specific-products',
          name: 'Apply to specific products',
          status: 'missing',
          needs: ['discounts'],
          description: 'Restrict a coupon to chosen products',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.coupon-redemption-limit-and-expiry',
          name: 'Coupon redemption limit and expiry',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Cap how many times a coupon can be used and set a last date for it',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.coupon-name-on-invoices-and-receipts',
          name: 'Coupon name on invoices and receipts',
          status: 'missing',
          needs: ['discounts'],
          description:
            "Show the coupon's name to customers on their invoice and receipt",
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.add-coupon-to-a-subscription',
          name: 'Add coupon to a subscription',
          status: 'missing',
          needs: ['discounts', 'subscription-editor'],
          description:
            'Apply coupons to a whole subscription or to one product line',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.stacked-discounts',
          name: 'Stacked discounts',
          status: 'missing',
          needs: ['discounts'],
          description: 'Apply several coupons or codes together, in order',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.delete-a-coupon',
          name: 'Delete a coupon',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Stop a coupon being used again without removing it where already applied',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.customer-facing-promotion-codes',
          name: 'Customer-facing promotion codes',
          status: 'missing',
          needs: ['discounts'],
          description: 'Create codes that customers type to redeem a coupon',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.code-limited-to-one-customer',
          name: 'Code limited to one customer',
          status: 'missing',
          needs: ['discounts'],
          description: 'Let only a named customer redeem a code',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.code-for-first-time-orders-only',
          name: 'Code for first-time orders only',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Make a code work only for customers with no earlier purchase',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.minimum-order-value',
          name: 'Minimum order value',
          status: 'missing',
          needs: ['discounts'],
          description: 'Make a code work only above a minimum amount',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.code-expiry-and-redemption-cap',
          name: 'Code expiry and redemption cap',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Give each code its own expiry date and maximum number of uses',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.archive-a-promotion-code',
          name: 'Archive a promotion code',
          status: 'missing',
          needs: ['discounts'],
          description: 'Deactivate one code without touching its coupon',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.promotion-code-box-in-checkout',
          name: 'Promotion code box in Checkout',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Show a field at checkout where the customer enters a code',
          note: 'The box can be shown at checkout, but a code typed into it is never applied',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.applied-codes-shown-in-the-portal',
          name: 'Applied codes shown in the portal',
          status: 'missing',
          needs: ['discounts', 'customer-portal'],
          description:
            'Show customers which promotion codes are on their subscription',
          docs: 'billing/subscriptions/coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.custom-coupon-type',
          name: 'Custom coupon type',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Work out a discount with a script chosen in the coupon form',
          docs: 'billing/subscriptions/script-coupons',
        },
        {
          id: 'billing.coupons-and-promotion-codes.percent-off-up-to-a-maximum',
          name: 'Percent off up to a maximum',
          status: 'missing',
          needs: ['discounts'],
          description: 'Give a percentage off, capped at a fixed amount',
          docs: 'billing/scripts/stripe-authored/discount-calculation',
        },
        {
          id: 'billing.coupons-and-promotion-codes.buy-one-get-one-and-quantity-promotions',
          name: 'Buy one get one and quantity promotions',
          status: 'missing',
          needs: ['discounts'],
          description: 'Discount by the quantity bought',
          docs: 'billing/scripts/stripe-authored/discount-calculation',
        },
        {
          id: 'billing.coupons-and-promotion-codes.price-targeted-amount-or-percent-off',
          name: 'Price-targeted amount or percent off',
          status: 'missing',
          needs: ['discounts'],
          description: 'Discount only the lines that carry chosen prices',
          docs: 'billing/scripts/stripe-authored/discount-calculation',
        },
        {
          id: 'billing.coupons-and-promotion-codes.service-period-coupons',
          name: 'Service period coupons',
          status: 'missing',
          needs: ['discounts', 'billing-logic'],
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
          id: 'billing.trials.free-trial-period-days',
          name: 'Free trial period (days)',
          status: 'partial',
          needs: ['subscription-editor', 'dashboard-crud'],
          description: 'Give a number of free days before the first charge',
          note: 'Trial days set on a price by API or CLI give a free trial at checkout; there is no dashboard field',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.end-a-trial-early-or-add-another',
          name: 'End a trial early or add another',
          status: 'partial',
          needs: ['subscription-editor'],
          description:
            'End a running trial at once, or give an active subscription a new trial',
          note: 'API only (trial_end on a subscription); there is no dashboard action',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.free-trial-without-a-payment-method',
          name: 'Free trial without a payment method',
          status: 'missing',
          needs: ['billing-logic', 'checkout-behaviour'],
          description: 'Start a trial with no payment method on file',
          note: 'A trial starts at checkout, where the wallet is authorised first',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.trial-end-with-no-payment-method',
          name: 'Trial end with no payment method',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose to cancel, pause or invoice when a trial ends and no payment method was added',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.start-from-the-portal-after-a-paused-trial',
          name: 'Start from the portal after a paused trial',
          status: 'missing',
          needs: ['customer-portal', 'billing-logic'],
          description:
            'Let a customer whose trial ended paused add a payment method in the portal and start',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.resume-a-paused-trial-from-the-hosted-invoice-pa',
          name: 'Resume a paused trial from the hosted invoice page',
          status: 'missing',
          needs: ['hosted-invoice', 'billing-logic'],
          description:
            'Let a customer pay the hosted invoice to restart a paused trial',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.one-time-fee-at-trial-start',
          name: 'One-time fee at trial start',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Invoice a setup fee at once while the recurring charge waits for the trial to end',
          docs: 'billing/subscriptions/trials/free-trials',
        },
        {
          id: 'billing.trials.trial-offers-on-a-product',
          name: 'Trial offers on a product',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description:
            'Define a reusable trial on a product: its price, its length and the price it moves to',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.paid-discounted-trial',
          name: 'Paid (discounted) trial',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Charge a low introductory price for a while, then switch to the regular price',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.upgrade-trial',
          name: 'Upgrade trial',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Give a customer a higher plan at their current rate for a limited time',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.item-level-trial',
          name: 'Item-level trial',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Put one item of a subscription on trial while the rest bill in full',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.add-trial-in-the-subscription-editor',
          name: 'Add trial in the subscription editor',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Pick or create a trial offer while creating or updating a subscription',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.archive-a-trial-offer',
          name: 'Archive a trial offer',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description: 'Stop a trial offer being used on new subscriptions',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.opt-in-renewal-after-a-paid-trial',
          name: 'Opt-in renewal after a paid trial',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Cancel on the trial's last day unless the customer chooses to continue",
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.billing-date-after-a-trial-offer',
          name: 'Billing date after a trial offer',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose whether billing restarts when the trial ends or keeps the original date',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.trial-ending-event-timing-setting',
          name: 'Trial ending event timing setting',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Set how many days before the end the trial-ending event is sent',
          docs: 'billing/subscriptions/trials',
        },
        {
          id: 'billing.trials.trial-and-cancellation-details-on-receipts',
          name: 'Trial and cancellation details on receipts',
          status: 'missing',
          needs: ['email', 'pdf'],
          description:
            'Show trial terms and a link to the cancellation policy on payment receipts',
          docs: 'billing/subscriptions/trials/manage-trial-compliance',
        },
        {
          id: 'billing.trials.trial-text-in-statement-descriptors',
          name: 'Trial text in statement descriptors',
          status: 'not_applicable',
          description:
            'Mark the card statement text when a trial has ended and the first full charge is taken',
          note: 'Card statements only',
          docs: 'billing/subscriptions/trials/manage-trial-compliance',
        },
        {
          id: 'billing.trials.trials-in-portal-limits',
          name: 'Trials in portal limits',
          status: 'missing',
          needs: ['customer-portal', 'billing-logic'],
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
          id: 'billing.checkout-surfaces-for-subscripti.hosted-subscription-checkout',
          name: 'Hosted subscription checkout',
          status: 'supported',
          description: 'Start a subscription from a hosted payment page',
          note: 'Hosted Checkout: the customer authorises the plan from a Solana wallet',
          docs: 'billing/subscriptions/build-subscriptions',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.stablecoin-subscriptions',
          name: 'Stablecoin subscriptions',
          status: 'supported',
          description:
            'Have the customer authorise a crypto wallet once, then collect each renewal from it',
          note: 'How every subscription works: one wallet approval at checkout, then automatic renewals in USDC',
          docs: 'billing/subscriptions/stablecoins',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.payment-link-for-a-subscription',
          name: 'Payment link for a subscription',
          status: 'supported',
          description:
            'Share a no-code link that opens a hosted page to start a subscription',
          note: 'Payment Links: build a link for a product whose default price is recurring',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.subscriptions-without-code',
          name: 'Subscriptions without code',
          status: 'partial',
          needs: ['subscription-editor'],
          description:
            'Sell subscriptions with no integration, from the dashboard and payment links',
          note: 'A payment link sells a subscription with no code; one cannot be created in the dashboard',
          docs: 'subscriptions',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.testnet-testing-for-stablecoin-subscriptions',
          name: 'Testnet testing for stablecoin subscriptions',
          status: 'supported',
          description:
            'Try the stablecoin flow with a test wallet and test tokens of no real value',
          note: 'A test instance uses devnet with faucet links, or a simulated test wallet',
          docs: 'billing/subscriptions/stablecoins',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.save-a-payment-method-with-no-first-payment',
          name: 'Save a payment method with no first payment',
          status: 'partial',
          needs: ['checkout-behaviour'],
          description:
            'Authorise and keep a payment method even when nothing is due at the start',
          note: 'Checkout for a price with trial days authorises the wallet and collects nothing until the trial ends',
          docs: 'billing/subscriptions/deferred-payment',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.checkout-look-and-feel',
          name: 'Checkout look and feel',
          status: 'partial',
          needs: ['branding'],
          description:
            'Style the hosted page with fonts, corner styles, colours and a logo',
          note: 'The page takes the business name and logo; there are no fonts, colours or shapes to choose',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.embedded-subscription-checkout',
          name: 'Embedded subscription checkout',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            "Embed the subscription payment page in the merchant's own site",
          docs: 'billing/subscriptions/build-subscriptions',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.pricing-table',
          name: 'Pricing table',
          status: 'missing',
          needs: ['embedded-ui'],
          description: 'Embed a table of plans that leads straight to checkout',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.one-click-wallet-buttons',
          name: 'One-click wallet buttons',
          status: 'not_applicable',
          description:
            'Start a subscription in one step with Apple Pay, Google Pay or PayPal',
          note: 'Apple Pay, Google Pay and PayPal run on cards and bank accounts',
          docs: 'billing/subscriptions/design-an-integration',
        },
        {
          id: 'billing.checkout-surfaces-for-subscripti.buy-buttons-and-sdk-in-an-ios-app',
          name: 'Buy buttons and SDK in an iOS app',
          status: 'missing',
          needs: ['embedded-ui'],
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
          id: 'billing.products-and-prices.add-a-product',
          name: 'Add a product',
          status: 'supported',
          description:
            'Create a product with a name, description, image and at least one price',
          note: 'Product Catalog > Create: name, description, image URL, unit label, features and one price',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.edit-a-product',
          name: 'Edit a product',
          status: 'supported',
          description: "Change a product's details from its menu or its page",
          note: "Edit from the catalogue's row menu or the product page",
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.archive-and-unarchive-a-product',
          name: 'Archive and unarchive a product',
          status: 'partial',
          needs: ['dashboard-crud'],
          description:
            'Retire a product from new sales while existing subscriptions continue',
          note: 'Archive, unarchive and an Archived filter; archiving does not stop its payment links or prices being used',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.delete-a-product',
          name: 'Delete a product',
          status: 'supported',
          description: 'Remove a product for good',
          note: "Delete from the catalogue's row menu, behind a confirmation",
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.add-a-price-one-time-or-recurring',
          name: 'Add a price: one-time or recurring',
          status: 'partial',
          needs: ['dashboard-crud'],
          description:
            'Add a price with an amount, a billing period and an internal description',
          note: 'Product page > add a price, with preset periods; a custom period needs the API or CLI',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.several-prices-per-product',
          name: 'Several prices per product',
          status: 'supported',
          description:
            'Give one product several prices, such as monthly, yearly and one-time',
          note: 'A product page lists all of its prices',
          docs: 'products-prices/how-products-and-prices-work',
        },
        {
          id: 'billing.products-and-prices.default-price',
          name: 'Default price',
          status: 'supported',
          description: "Mark one price as the product's default",
          note: 'Price row menu > Set as default',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.edit-a-price',
          name: 'Edit a price',
          status: 'supported',
          description:
            "Change a price's description and metadata; its amount and period stay fixed",
          note: 'Edit changes the description, lookup key and metadata; amount and period are locked',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.archive-unarchive-or-delete-a-price',
          name: 'Archive, unarchive or delete a price',
          status: 'partial',
          needs: ['dashboard-crud'],
          description:
            'Retire a price from new use, bring it back, or delete one never used',
          note: 'Archive and unarchive from the product page; a price cannot be deleted in the dashboard',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.lookup-keys',
          name: 'Lookup keys',
          status: 'partial',
          needs: ['dashboard-crud'],
          description:
            'Give a price a stable key so a pricing page can fetch the current price',
          note: 'A key can be set in the price form and queried by API; moving it to a new price is API only (transfer_lookup_key)',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.import-a-catalogue',
          name: 'Import a catalogue',
          status: 'supported',
          description: 'Load a large catalogue by script through the API',
          note: 'Products and prices can be created through the API, the SDKs or the CLI',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.product-image-at-checkout',
          name: 'Product image at checkout',
          status: 'partial',
          needs: ['dashboard-crud'],
          description: 'Show an uploaded product image on the checkout page',
          note: 'The image shows at checkout; it is one pasted URL, with no upload',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.marketing-features-list',
          name: 'Marketing features list',
          status: 'partial',
          needs: ['customer-portal'],
          description:
            "List a product's selling points for customers to see in the portal",
          note: 'Edited in the product form and shown on the product page; customers never see it',
          docs: 'customer-management/cancellation-page',
        },
        {
          id: 'billing.products-and-prices.product-description-shown-to-customers',
          name: 'Product description shown to customers',
          status: 'missing',
          needs: ['checkout-behaviour', 'customer-portal', 'quotes'],
          description:
            "Show the product's description at checkout, in the portal and on quotes",
          note: 'The description is kept and shown in the dashboard only',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.unit-label',
          name: 'Unit label',
          status: 'missing',
          needs: ['checkout-behaviour', 'hosted-invoice'],
          description:
            'Make line items read "per seat" or similar at checkout and on invoices',
          note: 'A unit label can be saved on a product but is not shown to customers',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.product-statement-descriptor',
          name: 'Product statement descriptor',
          status: 'not_applicable',
          description:
            "Set the text shown on the customer's bank statement for a product's charges",
          note: 'There is no bank statement; the field is saved but nothing shows it to the payer',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.tax-code-on-a-product',
          name: 'Tax code on a product',
          status: 'missing',
          needs: ['tax'],
          description:
            'Pick the tax category used to work out tax for a product',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.choose-your-own-product-id',
          name: 'Choose your own product ID',
          status: 'missing',
          needs: ['dashboard-crud'],
          description: "Set a product's ID to match the merchant's own system",
          note: 'Product IDs are always generated',
          docs: 'products-prices/how-products-and-prices-work',
        },
        {
          id: 'billing.products-and-prices.include-tax-in-price',
          name: 'Include tax in price',
          status: 'missing',
          needs: ['tax'],
          description:
            'State whether a price already includes tax or tax is added on top',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.multi-currency-prices',
          name: 'Multi-currency prices',
          status: 'not_applicable',
          description:
            "Hold an amount per currency on one price and charge in the customer's own",
          note: 'Everything is priced and settled in USDC',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.tax-rounding-setting',
          name: 'Tax rounding setting',
          status: 'missing',
          needs: ['tax'],
          description:
            'Choose whether manual taxes are rounded per line or on the subtotal',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.products-and-prices.copy-to-live-mode',
          name: 'Copy to live mode',
          status: 'missing',
          needs: ['dashboard-crud'],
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
          id: 'billing.pricing-models.flat-rate-pricing',
          name: 'Flat-rate pricing',
          status: 'supported',
          description:
            'Charge a fixed amount per period, with a price for each plan',
          note: 'The one pricing model: a fixed USDC amount, one-time or per period',
          docs: 'subscriptions/pricing-models/flat-rate-pricing',
        },
        {
          id: 'billing.pricing-models.inline-ad-hoc-prices',
          name: 'Inline (ad-hoc) prices',
          status: 'supported',
          description:
            'Define a one-off price in place without adding it to the catalogue first',
          note: 'Checkout Sessions take price_data through the API',
          docs: 'products-prices/how-products-and-prices-work',
        },
        {
          id: 'billing.pricing-models.customer-chooses-price',
          name: 'Customer chooses price',
          status: 'partial',
          needs: ['checkout-behaviour'],
          description: 'Let the payer type the amount, for tips and donations',
          note: 'A link can carry suggested, minimum and maximum amounts, but checkout always charges the suggested one',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.pricing-models.per-seat-pricing',
          name: 'Per-seat pricing',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Charge a unit price times the number of seats',
          note: 'A recurring line item is refused a quantity above 1',
          docs: 'subscriptions/pricing-models/per-seat-pricing',
        },
        {
          id: 'billing.pricing-models.package-pricing',
          name: 'Package pricing',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Charge per block of units, rounding the quantity up or down to whole blocks',
          docs: 'products-prices/manage-prices',
        },
        {
          id: 'billing.pricing-models.volume-tiered-pricing',
          name: 'Volume tiered pricing',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Charge the whole quantity at the rate of the tier it falls in',
          docs: 'subscriptions/pricing-models/tiered-pricing',
        },
        {
          id: 'billing.pricing-models.graduated-tiered-pricing',
          name: 'Graduated tiered pricing',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Charge each band of units at its own rate and add the bands up',
          docs: 'subscriptions/pricing-models/tiered-pricing',
        },
        {
          id: 'billing.pricing-models.flat-fee-per-tier',
          name: 'Flat fee per tier',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Add a fixed fee to a tier on top of its per-unit rate',
          docs: 'subscriptions/pricing-models/tiered-pricing',
        },
        {
          id: 'billing.pricing-models.usage-based-pricing',
          name: 'Usage-based pricing',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Charge for metered use after the fact',
          docs: 'products-prices/pricing-models',
        },
        {
          id: 'billing.pricing-models.flat-fee-and-overages',
          name: 'Flat fee and overages',
          status: 'missing',
          needs: ['usage-billing', 'billing-logic'],
          description:
            'Pair a fixed recurring fee with a charge for use beyond what is included',
          docs: 'billing/subscriptions/usage-based-v1/use-cases/flat-fee-and-overages',
        },
        {
          id: 'billing.pricing-models.credit-based-pricing',
          name: 'Credit-based pricing',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Sell credits upfront that metered use draws down',
          docs: 'billing/subscriptions/usage-based/use-cases/credits-based-pricing-model',
        },
        {
          id: 'billing.pricing-models.decimal-unit-amounts',
          name: 'Decimal unit amounts',
          status: 'missing',
          needs: ['billing-logic'],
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
          id: 'billing.prorations.automatic-proration-on-changes',
          name: 'Automatic proration on changes',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Credit unused time and charge for the new terms when a subscription changes mid-period',
          note: 'There is no proration',
          docs: 'billing/subscriptions/prorations',
        },
        {
          id: 'billing.prorations.prorate-changes-toggle',
          name: 'Prorate changes toggle',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Switch proration on or off for a change and choose when it is billed',
          docs: 'billing/subscriptions/prorations',
        },
        {
          id: 'billing.prorations.proration-preview',
          name: 'Proration preview',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
          description:
            'See the credit and charge a change would produce before applying it',
          docs: 'billing/subscriptions/prorations',
        },
        {
          id: 'billing.prorations.prorations-use-the-discounted-price',
          name: 'Prorations use the discounted price',
          status: 'missing',
          needs: ['billing-logic', 'discounts'],
          description:
            'Work out proration from what the customer actually pays after discounts',
          docs: 'billing/subscriptions/prorations',
        },
        {
          id: 'billing.prorations.credit-prorations-traced-to-the-original-charge',
          name: 'Credit prorations traced to the original charge',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Record which earlier charge a proration credit reverses',
          docs: 'billing/subscriptions/prorations',
        },
        {
          id: 'billing.prorations.proration-granularity',
          name: 'Proration granularity',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Round proration to the day, hour, week or month instead of the second',
          docs: 'billing/subscriptions/prorations',
        },
        {
          id: 'billing.prorations.defer-credit-prorations',
          name: 'Defer credit prorations',
          status: 'missing',
          needs: ['billing-logic'],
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
          id: 'billing.subscription-invoices.billing-method-shown-on-the-subscription',
          name: 'Billing method shown on the subscription',
          status: 'supported',
          description:
            'See on a subscription whether it charges automatically or sends an invoice',
          note: 'Subscription page > Details > Billing method',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.renewal-invoice-one-hour-draft',
          name: 'Renewal invoice one-hour draft',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Keep each renewal invoice as an editable draft for about an hour before it is charged',
          note: 'A renewal invoice is finalised and collected at once',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.pending-invoice-items-on-the-customer-page',
          name: 'Pending invoice items on the customer page',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'List items waiting for the next invoice on the customer page, add one, or invoice them now',
          note: 'The section on the customer page is an empty placeholder',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.one-off-invoice-outside-the-cycle',
          name: 'One-off invoice outside the cycle',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Raise an invoice between renewals that sweeps up pending items',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.invoice-pending-items-on-an-interval',
          name: 'Invoice pending items on an interval',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Invoice pending items on their own recurring schedule',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.pause-subscription-invoices-for-review',
          name: 'Pause subscription invoices for review',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Hold every subscription invoice as a draft until staff release it',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.tax-inclusive-or-exclusive-prices-on-the-pdf',
          name: 'Tax-inclusive or exclusive prices on the PDF',
          status: 'missing',
          needs: ['pdf', 'tax'],
          description:
            'Choose whether the invoice PDF shows line prices with or without tax',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.voiding-an-invoice-updates-the-subscription',
          name: 'Voiding an invoice updates the subscription',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Move a subscription to the status its remaining invoices imply when one is voided',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.edit-finalised-subscription-invoices',
          name: 'Edit finalised subscription invoices',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Revise a subscription invoice after it has been finalised',
          docs: 'billing/invoices/subscription',
        },
        {
          id: 'billing.subscription-invoices.consolidated-invoices-billing-groups',
          name: 'Consolidated invoices (Billing Groups)',
          status: 'missing',
          needs: ['billing-logic'],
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
          id: 'billing.subscription-schedules.phases-in-the-subscription-editor',
          name: 'Phases in the subscription editor',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Plan changes over time by adding phases to a subscription',
          note: 'There are no subscription schedules',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          id: 'billing.subscription-schedules.changes-per-phase',
          name: 'Changes per phase',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Change quantity, price, coupons or billing date when a phase starts',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          id: 'billing.subscription-schedules.start-a-subscription-in-the-future',
          name: 'Start a subscription in the future',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description: 'Schedule a subscription to begin on a later date',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.scheduled-upgrade-or-downgrade',
          name: 'Scheduled upgrade or downgrade',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description: 'Switch to a different price by itself on a set date',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.scheduled-quantity-change',
          name: 'Scheduled quantity change',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description: 'Change the seat count on a set date',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.time-limited-discount-by-phase',
          name: 'Time-limited discount by phase',
          status: 'missing',
          needs: ['subscription-editor', 'discounts'],
          description:
            'Apply a coupon in the first phase and drop it in the next',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.tax-rate-change-by-phase',
          name: 'Tax rate change by phase',
          status: 'missing',
          needs: ['subscription-editor', 'tax'],
          description: 'Apply a different tax rate from a later phase',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.reset-billing-date-at-a-phase-start',
          name: 'Reset billing date at a phase start',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Restart the billing period on the day a later phase begins',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.installment-plan',
          name: 'Installment plan',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
          description:
            'Take a set number of payments, then end the subscription',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.trial-days-on-the-first-phase',
          name: 'Trial days on the first phase',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Set free trial days covering all or part of the first phase',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          id: 'billing.subscription-schedules.upcoming-invoice-for-a-scheduled-subscription',
          name: 'Upcoming invoice for a scheduled subscription',
          status: 'partial',
          needs: ['subscription-editor'],
          description:
            'See the next invoice a scheduled subscription will produce',
          note: 'The subscription page previews the next invoice, but there are no schedules',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          id: 'billing.subscription-schedules.delete-a-scheduled-subscription-before-it-starts',
          name: 'Delete a scheduled subscription before it starts',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Remove a future-dated subscription before it creates anything',
          docs: 'billing/subscriptions/subscription-schedules/use-cases',
        },
        {
          id: 'billing.subscription-schedules.end-behaviour-release-or-cancel',
          name: 'End behaviour: release or cancel',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Choose whether a subscription carries on or cancels when its last phase ends',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          id: 'billing.subscription-schedules.dashboard-edits-keep-the-schedule-in-step',
          name: 'Dashboard edits keep the schedule in step',
          status: 'missing',
          needs: ['subscription-editor'],
          description:
            'Keep a schedule up to date when its subscription is edited by hand',
          docs: 'billing/subscriptions/subscription-schedules',
        },
        {
          id: 'billing.subscription-schedules.first-invoice-of-a-schedule-starts-as-a-draft',
          name: 'First invoice of a schedule starts as a draft',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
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
          id: 'billing.retention.retention-rules',
          name: 'Retention rules',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Define which offer a cancelling customer is shown in the portal',
          docs: 'billing/retention/rules',
        },
        {
          id: 'billing.retention.rule-scope-all-prices-or-specific-prices',
          name: 'Rule scope: all prices or specific prices',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Apply a retention rule to every price or only to chosen ones',
          docs: 'billing/retention/rules',
        },
        {
          id: 'billing.retention.rule-conditions',
          name: 'Rule conditions',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Target an offer by cancellation reason, tenure, spend, status or metadata',
          docs: 'billing/retention/rules',
        },
        {
          id: 'billing.retention.discount-offer',
          name: 'Discount offer',
          status: 'missing',
          needs: ['customer-portal', 'discounts'],
          description:
            'Offer a chosen coupon to keep a customer who is cancelling',
          docs: 'billing/retention/rules',
        },
        {
          id: 'billing.retention.downgrade-offer',
          name: 'Downgrade offer',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'Offer a cheaper plan in place of cancelling',
          docs: 'billing/retention/rules',
        },
        {
          id: 'billing.retention.offer-preview',
          name: 'Offer preview',
          status: 'missing',
          needs: ['customer-portal'],
          description: 'See how a retention offer will look in the portal',
          docs: 'billing/retention/rules',
        },
        {
          id: 'billing.retention.voluntary-churn-rate-chart',
          name: 'Voluntary churn rate chart',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Chart the share of subscriptions that customers cancelled themselves each period',
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.mrr-lost-to-voluntary-churn-chart',
          name: 'MRR lost to voluntary churn chart',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Chart the recurring revenue lost to customer cancellations',
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.cancellation-reasons-breakdown',
          name: 'Cancellation reasons breakdown',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'See how often each cancellation reason was chosen',
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.cancellation-comments-themes',
          name: 'Cancellation comments themes',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Group customers' cancellation comments into themes with counts",
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.save-rate-chart',
          name: 'Save rate chart',
          status: 'missing',
          needs: ['reports-analytics', 'customer-portal'],
          description:
            'See the share of cancellation attempts where the customer took an offer and stayed',
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.saved-mrr-chart',
          name: 'Saved MRR chart',
          status: 'missing',
          needs: ['reports-analytics', 'customer-portal'],
          description: 'See the recurring revenue kept by retention offers',
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.retention-funnel',
          name: 'Retention funnel',
          status: 'missing',
          needs: ['reports-analytics', 'customer-portal'],
          description:
            'See drop-off from trying to cancel, to seeing an offer, to staying',
          docs: 'billing/retention/performance',
        },
        {
          id: 'billing.retention.migration-from-managed-operations',
          name: 'Migration from Managed Operations',
          status: 'missing',
          needs: ['customer-portal'],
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
          id: 'billing.automations.automation-builder',
          name: 'Automation builder',
          status: 'missing',
          needs: ['automation'],
          description:
            'Build a workflow from a trigger, conditions, actions and delays with no code',
          note: 'There is no automation builder',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.trigger-subscription-payment-fails',
          name: 'Trigger: subscription payment fails',
          status: 'missing',
          needs: ['automation'],
          description:
            'Start a workflow when the first attempt on a subscription invoice fails',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.trigger-standalone-invoice-payment-fails',
          name: 'Trigger: standalone invoice payment fails',
          status: 'missing',
          needs: ['automation'],
          description:
            'Start a workflow when the first attempt on a one-off invoice fails',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.trigger-subscription-is-cancelled',
          name: 'Trigger: subscription is cancelled',
          status: 'missing',
          needs: ['automation'],
          description: 'Start a workflow when a subscription is cancelled',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.trigger-invoice-is-finalised',
          name: 'Trigger: invoice is finalised',
          status: 'missing',
          needs: ['automation'],
          description: 'Start a workflow when an invoice is finalised',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.trigger-invoice-is-overdue',
          name: 'Trigger: invoice is overdue',
          status: 'missing',
          needs: ['automation'],
          description:
            'Start a workflow when a sent invoice passes its due date',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.trigger-invoice-due-date-upcoming',
          name: 'Trigger: invoice due date upcoming',
          status: 'missing',
          needs: ['automation'],
          description:
            'Run actions at chosen times before an invoice falls due',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.filter-conditions',
          name: 'Filter conditions',
          status: 'missing',
          needs: ['automation'],
          description:
            'Limit a workflow by metadata, invoice amount, billing interval or product',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-start-retry-policy',
          name: 'Action: start retry policy',
          status: 'missing',
          needs: ['automation', 'billing-logic'],
          description:
            'Attach a custom retry policy to a failed invoice, by customer segment',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-mark-subscription-unpaid',
          name: 'Action: mark subscription unpaid',
          status: 'missing',
          needs: ['automation'],
          description: 'Set a subscription unpaid as a step in a workflow',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-cancel-subscription',
          name: 'Action: cancel subscription',
          status: 'missing',
          needs: ['automation'],
          description: 'Cancel a subscription as a step in a workflow',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-mark-invoice-uncollectible',
          name: 'Action: mark invoice uncollectible',
          status: 'missing',
          needs: ['automation'],
          description: 'Write an invoice off as a step in a workflow',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-send-team-email',
          name: 'Action: send team email',
          status: 'missing',
          needs: ['automation', 'email'],
          description:
            "Email a memo and the trigger's details to a team member",
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-send-cancellation-email-to-customer',
          name: 'Action: send cancellation email to customer',
          status: 'missing',
          needs: ['automation', 'email'],
          description:
            'Send the customer a confirmation that their subscription was cancelled',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.action-send-invoice-will-be-due-webhook',
          name: 'Action: send invoice-will-be-due webhook',
          status: 'missing',
          needs: ['automation'],
          description:
            "Fire a webhook at chosen delays before an invoice's due date",
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.delays-between-actions',
          name: 'Delays between actions',
          status: 'missing',
          needs: ['automation'],
          description:
            'Wait a set number of days between the steps of a workflow',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.priority-order',
          name: 'Priority order',
          status: 'missing',
          needs: ['automation'],
          description:
            'Order automations that share a trigger so that only the first match runs',
          docs: 'billing/automations',
        },
        {
          id: 'billing.automations.turn-an-automation-on-or-off',
          name: 'Turn an automation on or off',
          status: 'missing',
          needs: ['automation'],
          description: 'Pause an automation with a toggle',
          docs: 'billing/automations',
        },
      ],
    },
    {
      name: 'Events and notifications',
      features: [
        {
          id: 'billing.events-and-notifications.upcoming-renewal-events-setting',
          name: 'Upcoming renewal events setting',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Set how many days before renewal the upcoming-invoice event is sent',
          note: 'No upcoming-invoice event is sent',
          docs: 'billing/subscriptions/webhooks',
        },
        {
          id: 'billing.events-and-notifications.invoice-held-until-the-webhook-is-acknowledged',
          name: 'Invoice held until the webhook is acknowledged',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Hold a renewal invoice until the merchant's endpoint acknowledges it was created",
          docs: 'billing/subscriptions/webhooks',
        },
        {
          id: 'billing.events-and-notifications.schedule-expiring-notice',
          name: 'Schedule expiring notice',
          status: 'missing',
          needs: ['billing-logic', 'subscription-editor'],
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
          id: 'billing.payment-methods-for-subscription.out-of-band-payments',
          name: 'Out-of-band payments',
          status: 'partial',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Mark an invoice as paid elsewhere so that its subscription carries on',
          note: "API only: an invoice can be recorded as paid outside Zoneless, but its subscription's status does not follow",
          docs: 'billing/subscriptions/third-party-payment-processing',
        },
        {
          id: 'billing.payment-methods-for-subscription.custom-payment-methods-on-subscriptions',
          name: 'Custom payment methods on subscriptions',
          status: 'missing',
          description:
            "Charge subscriptions through the merchant's own processor and record the payments",
          docs: 'billing/subscriptions/third-party-payment-processing',
        },
        {
          id: 'billing.payment-methods-for-subscription.card-and-wallet-payment-method-guides',
          name: 'Card and wallet payment method guides',
          status: 'not_applicable',
          description:
            'Set up subscriptions paid by cards and by consumer wallets such as PayPal',
          note: 'Cards and card-funded wallets',
          docs: 'billing/subscriptions/paypal',
        },
        {
          id: 'billing.payment-methods-for-subscription.bank-debit-guides-and-mandates',
          name: 'Bank debit guides and mandates',
          status: 'not_applicable',
          description:
            'Set up subscriptions paid by bank debit, with mandates and verification',
          note: 'Bank debits and their mandates',
          docs: 'billing/subscriptions/ach-debit',
        },
        {
          id: 'billing.payment-methods-for-subscription.bank-transfer-subscriptions',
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
          id: 'billing.customers-billing.add-a-customer',
          name: 'Add a customer',
          status: 'supported',
          description: 'Create a customer by hand before billing them',
          note: 'Customers > add: individual or company, contact details, addresses, language and tax IDs',
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.edit-or-delete-a-customer',
          name: 'Edit or delete a customer',
          status: 'supported',
          description: "Change a customer's profile or delete them",
          note: 'Edit in a side panel; delete from the list, one customer at a time',
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.customer-currency-lock',
          name: 'Customer currency lock',
          status: 'supported',
          description: "Fix a customer's currency after their first invoice",
          note: 'Every customer is billed in USDC, so the currency can never change',
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.billing-and-shipping-addresses-on-documents',
          name: 'Billing and shipping addresses on documents',
          status: 'partial',
          needs: ['pdf', 'invoice-editor'],
          description:
            "Print the customer's billing address on invoices, credit notes and receipts",
          note: 'Addresses are saved and the invoice page shows billing details; there are no PDFs, credit notes or receipts',
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.tax-status',
          name: 'Tax status',
          status: 'partial',
          needs: ['tax', 'pdf'],
          description: 'Mark a customer taxable, exempt or reverse charge',
          note: 'Set in the customer form; it changes nothing, since no tax is calculated and there are no PDFs',
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.language-of-emails-and-pdfs',
          name: 'Language of emails and PDFs',
          status: 'missing',
          needs: ['localisation', 'email', 'pdf'],
          description:
            'Send a customer emails and PDFs in their preferred language',
          note: 'A language can be saved on a customer but nothing uses it',
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.per-customer-invoice-settings',
          name: 'Per-customer invoice settings',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            "Set custom fields, a footer and a number prefix for one customer's invoices",
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.attach-a-business-profile',
          name: 'Attach a business profile',
          status: 'missing',
          description:
            "Fill in a customer's business details from a matching network profile",
          docs: 'billing/customer',
        },
        {
          id: 'billing.customers-billing.entitlements-section-on-the-customer',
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
          id: 'billing.customer-balance.adjust-balance',
          name: 'Adjust balance',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description:
            "Credit or debit a customer's invoice balance, with an internal note",
          docs: 'billing/customer/balance',
        },
        {
          id: 'billing.customer-balance.balance-applied-to-the-next-invoice',
          name: 'Balance applied to the next invoice',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Take a credit balance off the next invoice automatically',
          docs: 'billing/customer/balance',
        },
        {
          id: 'billing.customer-balance.balance-transaction-history',
          name: 'Balance transaction history',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description:
            "See a customer's balance and every transaction behind it",
          docs: 'billing/customer/balance',
        },
        {
          id: 'billing.customer-balance.tiny-invoices-rolled-into-the-balance',
          name: 'Tiny invoices rolled into the balance',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Carry an invoice too small to charge over to the next one',
          docs: 'billing/customer/balance',
        },
        {
          id: 'billing.customer-balance.apply-credit-to-an-open-invoice',
          name: 'Apply credit to an open invoice',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description: 'Apply existing credit by hand to a chosen open invoice',
          docs: 'billing/customer/balance',
        },
        {
          id: 'billing.customer-balance.credit-note-to-balance-or-refund',
          name: 'Credit note to balance or refund',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            "Send a credit note's amount to a refund or to the customer's balance",
          docs: 'billing/customer/balance',
        },
        {
          id: 'billing.customer-balance.cash-balance',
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
          id: 'billing.tax-ids.add-tax-ids-to-a-customer',
          name: 'Add tax IDs to a customer',
          status: 'supported',
          description: "Add one or more tax IDs to a customer's details",
          note: 'Up to five, added and removed in the panel that creates or edits a customer',
          docs: 'billing/customer/tax-ids',
        },
        {
          id: 'billing.tax-ids.tax-ids-on-invoice-and-credit-note-pdfs',
          name: 'Tax IDs on invoice and credit note PDFs',
          status: 'missing',
          needs: ['pdf', 'tax'],
          description:
            "Print a customer's tax IDs in the header of their invoice and credit note PDFs",
          docs: 'billing/customer/tax-ids',
        },
        {
          id: 'billing.tax-ids.automatic-validation',
          name: 'Automatic validation',
          status: 'partial',
          needs: ['tax'],
          description:
            'Check tax IDs for format and against government registers',
          note: 'The format is checked; nothing is looked up in a register',
          docs: 'billing/customer/tax-ids',
        },
        {
          id: 'billing.tax-ids.validation-result-in-the-dashboard',
          name: 'Validation result in the Dashboard',
          status: 'partial',
          needs: ['tax'],
          description:
            "See a tax ID's status and the registered name and address behind it",
          note: 'The customer page shows the status, which is always unavailable, since nothing is looked up in a register',
          docs: 'billing/customer/tax-ids',
        },
        {
          id: 'billing.tax-ids.test-tax-id-numbers',
          name: 'Test tax ID numbers',
          status: 'missing',
          needs: ['tax', 'test-tooling'],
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
          id: 'billing.tax-in-billing.collect-tax-automatically-on-a-subscription',
          name: 'Collect tax automatically on a subscription',
          status: 'missing',
          needs: ['tax'],
          description:
            "Have tax worked out from the customer's location and the product's tax code",
          note: 'Zoneless calculates no tax',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.tax-registrations',
          name: 'Tax registrations',
          status: 'missing',
          needs: ['tax'],
          description: 'Collect tax only where the merchant has registered',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.manual-tax-rates-on-subscriptions',
          name: 'Manual tax rates on subscriptions',
          status: 'missing',
          needs: ['tax', 'subscription-editor'],
          description:
            'Attach fixed tax rates to a subscription or to one item',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.tax-rates-on-a-draft-renewal-invoice',
          name: 'Tax rates on a draft renewal invoice',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            'Correct the tax rates on a renewal invoice while it is still a draft',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.tax-rates-in-checkout',
          name: 'Tax rates in Checkout',
          status: 'missing',
          needs: ['tax'],
          description:
            'Apply fixed tax rates to a subscription started at checkout',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.tax-data-exports',
          name: 'Tax data exports',
          status: 'missing',
          needs: ['tax', 'reports-analytics'],
          description: 'Export collected tax for periodic returns',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.third-party-tax-apps',
          name: 'Third-party tax apps',
          status: 'missing',
          needs: ['tax'],
          description: 'Connect an outside tax provider as an app',
          docs: 'billing/taxes/collect-taxes',
        },
        {
          id: 'billing.tax-in-billing.tax-migration-tool',
          name: 'Tax migration tool',
          status: 'missing',
          needs: ['tax'],
          description:
            'Move subscriptions in bulk from manual rates to automatic tax',
          docs: 'billing/taxes/migration',
        },
        {
          id: 'billing.tax-in-billing.customer-tax-location-status',
          name: 'Customer tax location status',
          status: 'missing',
          needs: ['tax'],
          description:
            "See whether a customer's address is usable for working out tax",
          docs: 'billing/taxes/migration',
        },
        {
          id: 'billing.tax-in-billing.inferred-customer-location',
          name: 'Inferred customer location',
          status: 'missing',
          needs: ['tax'],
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
          id: 'billing.billing-customisations.billing-customisations-page',
          name: 'Billing customisations page',
          status: 'missing',
          description:
            'Pick and activate scripts that change how billing behaves, from one settings page',
          docs: 'billing/scripts/configure',
        },
        {
          id: 'billing.billing-customisations.revert-to-default-behaviour',
          name: 'Revert to default behaviour',
          status: 'missing',
          description:
            'Switch a customised billing behaviour back to the standard one',
          docs: 'billing/scripts/configure',
        },
        {
          id: 'billing.billing-customisations.extension-runs-on-a-subscription-or-invoice',
          name: 'Extension runs on a subscription or invoice',
          status: 'missing',
          needs: ['developer-tools'],
          description:
            'See recent script runs on a subscription or invoice, with a link to the full log',
          docs: 'billing/scripts/configure',
        },
        {
          id: 'billing.billing-customisations.minimum-amount-before-collection',
          name: 'Minimum amount before collection',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Roll small invoices into the customer's balance until a minimum is owed",
          docs: 'billing/scripts/stripe-authored/customer-balance',
        },
        {
          id: 'billing.billing-customisations.maximum-credit-per-invoice',
          name: 'Maximum credit per invoice',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Cap how much of a customer's credit one invoice can use",
          docs: 'billing/scripts/stripe-authored/customer-balance',
        },
        {
          id: 'billing.billing-customisations.credit-and-debit-full-product-price',
          name: 'Credit and debit full product price',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Credit and charge the whole price on a mid-period change, not a time fraction',
          docs: 'billing/scripts/stripe-authored/proration',
        },
        {
          id: 'billing.billing-customisations.separate-invoice-for-metered-items',
          name: 'Separate invoice for metered items',
          status: 'missing',
          needs: ['usage-billing', 'billing-logic'],
          description:
            'Put usage charges on their own invoice, apart from fixed fees',
          docs: 'billing/scripts/stripe-authored/invoice-item-creation-and-routing',
        },
        {
          id: 'billing.billing-customisations.skip-partial-period-proration-item',
          name: 'Skip partial-period proration item',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Leave out the proration line for a partial period',
          docs: 'billing/scripts/stripe-authored/invoice-item-creation-and-routing',
        },
        {
          id: 'billing.billing-customisations.remove-zero-quantity-metered-items',
          name: 'Remove zero-quantity metered items',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Leave usage lines with no usage off the invoice',
          docs: 'billing/scripts/stripe-authored/invoice-item-creation-and-routing',
        },
        {
          id: 'billing.billing-customisations.author-your-own-script',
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
          id: 'billing.usage-based-billing.create-a-meter',
          name: 'Create a meter',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Define a meter with a name, an event name and a way of adding events up',
          note: 'There is no usage-based billing and there are no meters',
          docs: 'billing/subscriptions/usage-based/meters/configure',
        },
        {
          id: 'billing.usage-based-billing.meter-ingestion-mode-and-payload-keys',
          name: 'Meter ingestion mode and payload keys',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Choose whether a meter reads raw or pre-aggregated events, and which fields hold the values',
          docs: 'billing/subscriptions/usage-based/meters/configure',
        },
        {
          id: 'billing.usage-based-billing.correct-wrong-usage',
          name: 'Correct wrong usage',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Cancel a recent usage event or record a negative amount to fix a mistake',
          docs: 'billing/subscriptions/usage-based/meters/configure',
        },
        {
          id: 'billing.usage-based-billing.usage-alerts',
          name: 'Usage alerts',
          status: 'missing',
          needs: ['usage-billing'],
          description: "Be alerted when a customer's usage passes a threshold",
          docs: 'billing/subscriptions/usage-based/alerts',
        },
        {
          id: 'billing.usage-based-billing.spend-and-credit-balance-alerts',
          name: 'Spend and credit balance alerts',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Be alerted on money spent or on a low credit balance',
          docs: 'billing/subscriptions/usage-based/monitor',
        },
        {
          id: 'billing.usage-based-billing.monetary-billing-threshold',
          name: 'Monetary billing threshold',
          status: 'missing',
          needs: ['usage-billing', 'billing-logic'],
          description:
            'Invoice as soon as accrued usage reaches an amount, to limit what is owed',
          docs: 'billing/subscriptions/usage-based/thresholds',
        },
        {
          id: 'billing.usage-based-billing.usage-threshold-per-item',
          name: 'Usage threshold per item',
          status: 'missing',
          needs: ['usage-billing', 'billing-logic'],
          description: 'Invoice when the usage of one item reaches a quantity',
          docs: 'billing/subscriptions/usage-based/thresholds',
        },
        {
          id: 'billing.usage-based-billing.reset-the-billing-date-at-a-threshold',
          name: 'Reset the billing date at a threshold',
          status: 'missing',
          needs: ['usage-billing', 'billing-logic'],
          description: 'Start a new period each time a threshold is reached',
          docs: 'billing/subscriptions/usage-based/thresholds',
        },
        {
          id: 'billing.usage-based-billing.invoice-finalisation-grace-period',
          name: 'Invoice finalisation grace period',
          status: 'missing',
          needs: ['billing-logic', 'usage-billing'],
          description:
            'Set how long invoices stay in draft so late usage lands on the right one',
          docs: 'billing/subscriptions/usage-based/configure-grace-period',
        },
        {
          id: 'billing.usage-based-billing.grace-period-rules',
          name: 'Grace period rules',
          status: 'missing',
          needs: ['billing-logic', 'usage-billing'],
          description:
            'Give different draft delays to different kinds of invoice',
          docs: 'billing/subscriptions/usage-based/configure-grace-period',
        },
        {
          id: 'billing.usage-based-billing.usage-based-price-in-the-product-editor',
          name: 'Usage-based price in the product editor',
          status: 'missing',
          needs: ['usage-billing', 'dashboard-crud'],
          description:
            'Add a usage-based price to a product and choose the meter that feeds it',
          docs: 'billing/subscriptions/usage-based/implementation-guide',
        },
        {
          id: 'billing.usage-based-billing.add-usage-manually',
          name: 'Add usage manually',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Enter a usage value for a customer by hand',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk-dashboard',
        },
        {
          id: 'billing.usage-based-billing.upload-usage-csv',
          name: 'Upload usage CSV',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Upload a file of usage events and download the rows that were rejected',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk-dashboard',
        },
        {
          id: 'billing.usage-based-billing.live-meter-feed-and-upload-status',
          name: 'Live meter feed and upload status',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Watch usage events arrive on a meter and check the status of uploads',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk-dashboard',
        },
        {
          id: 'billing.usage-based-billing.bulk-usage-import-from-a-storage-bucket',
          name: 'Bulk usage import from a storage bucket',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Pull usage files from a cloud storage bucket on a schedule',
          docs: 'billing/subscriptions/usage-based/recording-usage-in-bulk',
        },
        {
          id: 'billing.usage-based-billing.usage-analytics-query',
          name: 'Usage analytics query',
          status: 'missing',
          needs: ['usage-billing', 'reports-analytics'],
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
          id: 'billing.billing-credits.create-a-credit-grant',
          name: 'Create a credit grant',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Grant a customer prepaid or promotional credits to spend on usage',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          id: 'billing.billing-credits.credits-applied-automatically-at-finalisation',
          name: 'Credits applied automatically at finalisation',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Take eligible credits off usage charges when an invoice is finalised',
          docs: 'billing/subscriptions/usage-based/billing-credits',
        },
        {
          id: 'billing.billing-credits.applied-credit-shown-on-the-invoice',
          name: 'Applied credit shown on the invoice',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Show under the subtotal how much credit was applied',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          id: 'billing.billing-credits.available-credit-balance-on-the-customer',
          name: 'Available credit balance on the customer',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'See each credit grant and what is left of it on the customer page',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          id: 'billing.billing-credits.credit-grant-transaction-history',
          name: 'Credit grant transaction history',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'See every credit and debit against a grant',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          id: 'billing.billing-credits.expire-or-void-a-grant',
          name: 'Expire or void a grant',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Expire remaining credits at once, or void a grant that was never used',
          docs: 'billing/subscriptions/usage-based/billing-credits',
        },
        {
          id: 'billing.billing-credits.fund-credits-with-an-invoice',
          name: 'Fund credits with an invoice',
          status: 'missing',
          needs: ['usage-billing', 'invoice-editor'],
          description:
            'Invoice a prepayment and grant the credits once it is paid',
          docs: 'billing/subscriptions/usage-based/billing-credits/implementation-guide',
        },
        {
          id: 'billing.billing-credits.credits-restored-when-an-invoice-is-voided',
          name: 'Credits restored when an invoice is voided',
          status: 'missing',
          needs: ['usage-billing'],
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
          id: 'billing.advanced-usage-billing-metronome.separate-usage-billing-platform',
          name: 'Separate usage billing platform',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Run real-time metering, rating and commitments in a dedicated usage billing product',
          docs: 'billing/usage-based',
        },
        {
          id: 'billing.advanced-usage-billing-metronome.real-time-usage-and-credit-balance-visibility',
          name: 'Real-time usage and credit balance visibility',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'See usage totals and remaining credits during the period, not only at invoice time',
          docs: 'billing/subscriptions/usage-based/compare-metronome',
        },
        {
          id: 'billing.advanced-usage-billing-metronome.commits-minimums-and-ramp-schedules',
          name: 'Commits, minimums and ramp schedules',
          status: 'missing',
          needs: ['usage-billing', 'billing-logic'],
          description:
            'Commit a customer to a minimum spend that can step up over time',
          docs: 'billing/subscriptions/usage-based/compare-metronome',
        },
        {
          id: 'billing.advanced-usage-billing-metronome.draft-or-auto-finalise-invoices-from-the-usage-p',
          name: 'Draft or auto-finalise invoices from the usage platform',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Decide whether invoices pushed from the usage platform finalise by themselves or wait for review',
          docs: 'billing/metronome-invoice-payment-reference',
        },
        {
          id: 'billing.advanced-usage-billing-metronome.migration-to-the-usage-platform',
          name: 'Migration to the usage platform',
          status: 'missing',
          needs: ['usage-billing'],
          description:
            'Follow a staged guide to move from meters to the usage platform',
          docs: 'billing/subscriptions/usage-based/migrate-to-metronome',
        },
        {
          id: 'billing.advanced-usage-billing-metronome.token-billing-for-ai',
          name: 'Token billing for AI',
          status: 'missing',
          needs: ['usage-billing'],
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
          id: 'billing.quotes.quote-editor',
          name: 'Quote editor',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Build a price estimate for a customer from catalogue items, with no code',
          note: 'There are no quotes',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.add-a-customer-while-quoting',
          name: 'Add a customer while quoting',
          status: 'missing',
          needs: ['quotes'],
          description: 'Create a new customer from inside the quote editor',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.expiration-date',
          name: 'Expiration date',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Give a quote a date after which it can no longer be accepted',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.memo-header-and-footer',
          name: 'Memo, header and footer',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Write a memo, header and footer that are printed on the quote',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.quote-template-defaults',
          name: 'Quote template defaults',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Store default header, footer and memo text for future quotes',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.default-quote-expiry',
          name: 'Default quote expiry',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Set how many days after creation new quotes expire by default',
        },
        {
          id: 'billing.quotes.download-preview',
          name: 'Download preview',
          status: 'missing',
          needs: ['quotes', 'pdf'],
          description: 'Download a preview of the quote PDF before finalising',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.finalise-a-quote',
          name: 'Finalise a quote',
          status: 'missing',
          needs: ['quotes'],
          description: 'Lock a draft quote and give it a number',
          docs: 'quotes',
        },
        {
          id: 'billing.quotes.quote-pdf',
          name: 'Quote PDF',
          status: 'missing',
          needs: ['quotes', 'pdf'],
          description:
            'Download a branded PDF of the quote to send to the customer',
          docs: 'quotes',
        },
        {
          id: 'billing.quotes.quote-statuses',
          name: 'Quote statuses',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Follow a quote through draft, open, accepted and cancelled',
          docs: 'quotes',
        },
        {
          id: 'billing.quotes.convert-to-invoice',
          name: 'Convert to invoice',
          status: 'missing',
          needs: ['quotes', 'invoice-editor'],
          description:
            'Turn an accepted quote of one-time prices into a draft invoice',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.convert-to-subscription',
          name: 'Convert to subscription',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Turn an accepted quote with a recurring price into a subscription',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.start-now-or-schedule-the-start',
          name: 'Start now or schedule the start',
          status: 'missing',
          needs: ['quotes', 'subscription-editor'],
          description:
            'Choose whether the quoted subscription begins at acceptance or on a set date',
          docs: 'quotes/create',
        },
        {
          id: 'billing.quotes.cancel-a-quote',
          name: 'Cancel a quote',
          status: 'missing',
          needs: ['quotes'],
          description: 'Cancel a draft or open quote from its menu',
          docs: 'quotes',
        },
        {
          id: 'billing.quotes.revise-a-quote',
          name: 'Revise a quote',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Create a new revision of an open quote that keeps its number',
          docs: 'quotes/clone',
        },
        {
          id: 'billing.quotes.duplicate-a-quote',
          name: 'Duplicate a quote',
          status: 'missing',
          needs: ['quotes'],
          description: 'Copy a quote into a new draft',
          docs: 'quotes/clone',
        },
        {
          id: 'billing.quotes.quotes-list-page',
          name: 'Quotes list page',
          status: 'missing',
          needs: ['quotes'],
          description: 'See all quotes with their status on one page',
          docs: 'quotes',
        },
        {
          id: 'billing.quotes.paid-plan-gate-for-quotes',
          name: 'Paid plan gate for quotes',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Require a paid invoicing plan to finalise or accept quotes in live mode',
          docs: 'quotes',
        },
        {
          id: 'billing.quotes.custom-coupons-on-quotes',
          name: 'Custom coupons on quotes',
          status: 'missing',
          needs: ['quotes', 'discounts'],
          description: 'Apply a scripted coupon to a quote',
          docs: 'billing/scripts/discount-calculation',
        },
        {
          id: 'billing.quotes.multi-phase-quotes',
          name: 'Multi-phase quotes',
          status: 'missing',
          needs: ['quotes', 'subscription-editor'],
          description: 'Describe a staged deal as several phases in one quote',
          docs: 'billing/subscriptions/sales-led-billing',
        },
      ],
    },
    {
      name: 'Contracts',
      features: [
        {
          id: 'billing.contracts.contracts-page',
          name: 'Contracts page',
          status: 'missing',
          description:
            'Create, edit, activate and cancel negotiated agreements from a list',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.contract-editor',
          name: 'Contract editor',
          status: 'missing',
          description:
            "Enter a contract's customer and recurring fees, with dates and quantities",
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.scheduled-price-override',
          name: 'Scheduled price override',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Replace a fee's list price with a negotiated amount for a date range",
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.contract-discount-or-markup',
          name: 'Contract discount or markup',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Apply a percentage discount or markup to chosen fees for a date range',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.activate-contract-with-review',
          name: 'Activate contract with review',
          status: 'missing',
          description:
            'Confirm the amount due and invoice date, then start billing',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.contract-lifecycle-statuses',
          name: 'Contract lifecycle statuses',
          status: 'missing',
          description:
            'Follow a contract through draft, active, ended and cancelled',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.contract-collection-method',
          name: 'Contract collection method',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose to send invoices or charge the payment method on file for a contract',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.scheduled-fees',
          name: 'Scheduled fees',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Bill fixed charges such as setup fees on set dates',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.mid-contract-quantity-changes',
          name: 'Mid-contract quantity changes',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Change seat counts during the term without rewriting the contract',
          docs: 'billing/contracts',
        },
        {
          id: 'billing.contracts.recover-a-failed-contract-payment',
          name: 'Recover a failed contract payment',
          status: 'missing',
          needs: ['hosted-invoice', 'email'],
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
          id: 'billing.sales-led-billing.deal-flow-from-quote-to-contract',
          name: 'Deal flow from quote to contract',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Take a deal from quote to subscription or invoice, then amend or renew it',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          id: 'billing.sales-led-billing.amendments',
          name: 'Amendments',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Apply an agreed change to a multi-phase deal in one step',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          id: 'billing.sales-led-billing.price-migrations',
          name: 'Price migrations',
          status: 'missing',
          needs: ['subscription-editor', 'billing-logic'],
          description:
            'Move existing subscriptions from an old price to a new one in bulk',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          id: 'billing.sales-led-billing.multiple-and-line-level-discounts',
          name: 'Multiple and line-level discounts',
          status: 'missing',
          needs: ['discounts'],
          description:
            'Apply several discounts to a phase, or one to a single line',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          id: 'billing.sales-led-billing.crm-app',
          name: 'CRM app',
          status: 'missing',
          description: 'Manage subscriptions from inside a sales CRM',
          docs: 'billing/subscriptions/sales-led-billing',
        },
        {
          id: 'billing.sales-led-billing.one-account-per-legal-entity',
          name: 'One account per legal entity',
          status: 'partial',
          needs: ['team-access'],
          description:
            'Run each legal entity as its own account with its own customers, catalogue and settings',
          note: 'An operator can host separate platforms on one instance through its API; no shared key or screen',
          docs: 'billing/multi-entity-business',
        },
        {
          id: 'billing.sales-led-billing.consolidated-reporting-across-accounts',
          name: 'Consolidated reporting across accounts',
          status: 'missing',
          needs: ['reports-analytics', 'team-access'],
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
          id: 'billing.entitlements.features-tab',
          name: 'Features tab',
          status: 'missing',
          needs: ['dashboard-crud'],
          description:
            'Create named features with a lookup key in the product catalogue',
          note: '"Features" on a product page is an empty placeholder',
          docs: 'billing/entitlements',
        },
        {
          id: 'billing.entitlements.attach-a-feature-to-products',
          name: 'Attach a feature to products',
          status: 'missing',
          needs: ['dashboard-crud'],
          description: 'Attach a feature to one or more products, or remove it',
          docs: 'billing/entitlements',
        },
        {
          id: 'billing.entitlements.automatic-entitlements',
          name: 'Automatic entitlements',
          status: 'missing',
          description:
            'Grant a customer each feature of their products for as long as they subscribe',
          docs: 'billing/entitlements',
        },
        {
          id: 'billing.entitlements.edit-or-archive-a-feature',
          name: 'Edit or archive a feature',
          status: 'missing',
          needs: ['dashboard-crud'],
          description: 'Rename a feature or retire it',
          docs: 'billing/entitlements',
        },
        {
          id: 'billing.entitlements.entitlement-checks-on-ios',
          name: 'Entitlement checks on iOS',
          status: 'missing',
          needs: ['embedded-ui'],
          description: "Check a customer's entitlements inside an iOS app",
          docs: 'billing/subscriptions/manage-ios',
        },
      ],
    },
    {
      name: 'Billing analytics',
      features: [
        {
          id: 'billing.billing-analytics.billing-overview-page',
          name: 'Billing overview page',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See recurring revenue, subscribers, trials, churn and usage on one page',
          note: 'Home charts cover gross volume, net volume and new customers only',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.mrr',
          name: 'MRR',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Chart monthly recurring revenue',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.mrr-growth-roll-forward',
          name: 'MRR growth roll-forward',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Break the change in MRR into new, expansion, contraction and churn',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.active-subscribers-and-growth',
          name: 'Active subscribers and growth',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Count paying subscribers and how the number changed',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.new-subscribers',
          name: 'New subscribers',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Count customers who started paying for the first time in a period',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.arpu',
          name: 'ARPU',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'See average recurring revenue per paying subscriber',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.subscriber-lifetime-value',
          name: 'Subscriber lifetime value',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Estimate what a subscriber is worth over their lifetime',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.new-trials-and-trial-conversion-rate',
          name: 'New trials and trial conversion rate',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Count trials started and the share that became paid',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.subscriber-churn-rate-and-churned-revenue',
          name: 'Subscriber churn rate and churned revenue',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See the share of subscribers lost and the revenue that went with them',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.retention-by-cohort',
          name: 'Retention by cohort',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how many subscribers and how much revenue remain each month after first paying',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.aggregate-usage-and-usage-revenue',
          name: 'Aggregate usage and usage revenue',
          status: 'missing',
          needs: ['reports-analytics', 'usage-billing'],
          description: 'Chart total metered usage and the revenue it produced',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.usage-mrr',
          name: 'Usage MRR',
          status: 'missing',
          needs: ['reports-analytics', 'usage-billing'],
          description: 'Report the recurring revenue that comes from usage',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.accounts-receivable-aging',
          name: 'Accounts receivable aging',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Group unpaid invoice balances by how long they have been outstanding',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.export-a-metric-to-csv',
          name: 'Export a metric to CSV',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Download a metric's series or its underlying rows as a file",
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.prebuilt-report-downloads',
          name: 'Prebuilt report downloads',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Download fixed-format reports of MRR and subscription metrics',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.configure-metric-definitions',
          name: 'Configure metric definitions',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Choose how discounts and trials count towards MRR and active subscribers',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.explore-drill-down',
          name: 'Explore: drill-down',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Click into a chart to see the customers and events behind each point',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.explore-filter-and-group',
          name: 'Explore: filter and group',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Filter and group billing charts by product or price',
          docs: 'billing/subscriptions/analytics',
        },
        {
          id: 'billing.billing-analytics.benchmarks',
          name: 'Benchmarks',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Compare churn, growth and other metrics with similar businesses',
          docs: 'billing/subscriptions/analytics/benchmarking',
        },
        {
          id: 'billing.billing-analytics.compare-with-a-previous-period',
          name: 'Compare with a previous period',
          status: 'missing',
          needs: ['reports-analytics'],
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
          id: 'billing.testing-and-test-clocks.run-simulation-on-a-subscription',
          name: 'Run simulation on a subscription',
          status: 'missing',
          needs: ['test-tooling'],
          description:
            'Advance time on a test subscription to watch renewals and trials play out',
          note: 'There are no test clocks',
          docs: 'billing/testing',
        },
        {
          id: 'billing.testing-and-test-clocks.simulations-page',
          name: 'Simulations page',
          status: 'missing',
          needs: ['test-tooling'],
          description:
            'Create and list simulations, each with a frozen start time',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          id: 'billing.testing-and-test-clocks.add-customers-and-subscriptions-to-a-simulation',
          name: 'Add customers and subscriptions to a simulation',
          status: 'missing',
          needs: ['test-tooling'],
          description:
            'Create customers and their subscriptions inside a simulation',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          id: 'billing.testing-and-test-clocks.advance-time',
          name: 'Advance time',
          status: 'missing',
          needs: ['test-tooling'],
          description:
            "Move a simulation's clock forward and fire the billing events due in between",
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          id: 'billing.testing-and-test-clocks.finish-simulation',
          name: 'Finish simulation',
          status: 'missing',
          needs: ['test-tooling'],
          description: 'Delete a simulation with everything created in it',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          id: 'billing.testing-and-test-clocks.simulation-limits',
          name: 'Simulation limits',
          status: 'missing',
          needs: ['test-tooling'],
          description:
            'Keep each simulation to a few customers and subscriptions',
          docs: 'billing/testing/test-clocks/api-advanced-usage',
        },
        {
          id: 'billing.testing-and-test-clocks.test-payment-failures-and-confirmation-steps',
          name: 'Test payment failures and confirmation steps',
          status: 'partial',
          needs: ['test-tooling'],
          description:
            'Make a test renewal fail or need confirmation, to try out dunning',
          note: 'The simulated test wallet can decline a checkout payment; a renewal cannot be made to fail on demand',
          docs: 'billing/testing',
        },
        {
          id: 'billing.testing-and-test-clocks.trigger-test-webhook-events',
          name: 'Trigger test webhook events',
          status: 'missing',
          needs: ['developer-tools', 'test-tooling'],
          description:
            'Send made-up subscription events to test a webhook handler',
          docs: 'billing/testing',
        },
        {
          id: 'billing.testing-and-test-clocks.clean-up-test-subscriptions',
          name: 'Clean up test subscriptions',
          status: 'missing',
          needs: ['test-tooling'],
          description: 'Cancel test subscriptions in bulk with one button',
          docs: 'billing/testing/bestpractices',
        },
      ],
    },
    {
      name: 'Migration tools',
      features: [
        {
          id: 'billing.migration-tools.billing-migration-toolkit',
          name: 'Billing migration toolkit',
          status: 'missing',
          description:
            'Import existing subscriptions from another billing system with no code',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.csv-templates',
          name: 'CSV templates',
          status: 'missing',
          description: 'Download templates for the import file',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.upload-and-validate-csv',
          name: 'Upload and validate CSV',
          status: 'missing',
          description:
            'Upload an import file and have each row checked before anything is created',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.default-payment-source-check',
          name: 'Default payment source check',
          status: 'missing',
          description:
            'Block imported subscriptions whose customer has no payment method',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.review-summary-and-start',
          name: 'Review summary and start',
          status: 'missing',
          description:
            'Review the counts and first go-live date before committing an import',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.track-and-list-migrations',
          name: 'Track and list migrations',
          status: 'missing',
          description: 'See every import with its file, count and status',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.cancel-a-migration',
          name: 'Cancel a migration',
          status: 'missing',
          description: 'Roll back an import soon after scheduling it',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.download-and-fix-validation-errors',
          name: 'Download and fix validation errors',
          status: 'missing',
          description:
            'Download a file of rejected rows, fix them and upload again',
          docs: 'billing/subscriptions/import-subscriptions-toolkit',
        },
        {
          id: 'billing.migration-tools.payment-data-import-from-another-processor',
          name: 'Payment data import from another processor',
          status: 'not_applicable',
          description:
            'Move saved card details over from the previous processor',
          note: 'Moves saved card details; a wallet has to be authorised again by its owner',
          docs: 'billing/subscriptions/migrate-subscriptions',
        },
        {
          id: 'billing.migration-tools.import-with-the-api',
          name: 'Import with the API',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Recreate subscriptions by script with their old start and renewal dates',
          note: 'A subscription can only collect once its customer has authorised it at checkout',
          docs: 'billing/subscriptions/import-subscriptions',
        },
        {
          id: 'billing.migration-tools.migrate-legacy-usage-records-to-meters',
          name: 'Migrate legacy usage records to meters',
          status: 'missing',
          needs: ['usage-billing'],
          description: 'Move older metered prices over to meters',
          docs: 'billing/subscriptions/usage-based-legacy/migration-guide',
        },
      ],
    },
  ],
};
