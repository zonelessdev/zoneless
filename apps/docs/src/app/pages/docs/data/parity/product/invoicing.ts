// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const INVOICING_PRODUCT_AREA: ProductArea = {
  name: 'Invoicing',
  description: 'Making, sending and collecting an invoice, and how it looks.',
  groups: [
    {
      name: 'Invoice editor',
      features: [
        {
          name: 'Create an invoice in the editor',
          status: 'missing',
          description:
            'Build a one-off invoice for a customer on one screen and send it, with no code',
          note: '"Create invoice" is a disabled button; invoices come from subscriptions or the API',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Automatic draft saving',
          status: 'missing',
          description:
            'Walk away from a half-built invoice and find it kept as a draft',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Pick or add a customer inline',
          status: 'missing',
          description:
            'Choose an existing customer, or add a new one, without leaving the invoice',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Edit customer details from the editor',
          status: 'missing',
          description:
            "Open the customer's record from the invoice to fix billing details before sending",
          docs: 'invoicing/taxes',
        },
        {
          name: 'Invoice currency choice',
          status: 'not_applicable',
          description: 'Pick the currency an invoice is issued in',
          note: 'Every invoice is in USDC',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'One-time line item',
          status: 'missing',
          description:
            'Add an ad hoc line with its own description, quantity and price',
          note: 'The API has invoice items; the dashboard has no editor',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Add a catalogue product as a line',
          status: 'missing',
          description:
            'Use a saved product and price as a line, or create a product while editing',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Per-item tax rate',
          status: 'missing',
          description: 'Attach one or more manual tax rates to a single line',
          docs: 'invoicing/taxes/tax-rates',
        },
        {
          name: 'Per-item coupon',
          status: 'missing',
          description: 'Discount a single line with a coupon',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Per-item supply date',
          status: 'missing',
          description:
            "Show when a line's goods or services were supplied, if not on the invoice date",
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Invoice-wide default tax rate',
          status: 'missing',
          description:
            "Set one tax rate for every line, which a line's own rate can override",
          docs: 'invoicing/taxes/tax-rates',
        },
        {
          name: 'Inclusive or exclusive tax per one-off line',
          status: 'missing',
          description:
            "Say whether an ad hoc line's price already includes tax",
          docs: 'invoicing/taxes',
        },
        {
          name: 'Collect tax automatically toggle',
          status: 'missing',
          description:
            "Switch on calculated tax for an invoice, with a warning when the customer's address is too thin",
          docs: 'invoicing/taxes',
        },
        {
          name: 'Net or gross line prices per invoice',
          status: 'missing',
          description:
            'Choose whether an invoice shows line prices with or without the tax they include',
          docs: 'invoicing/taxes',
        },
        {
          name: 'Memo',
          status: 'partial',
          description:
            "Write a note to the customer on the invoice, and change it later from the invoice's page",
          note: 'The invoice page shows the memo; it can only be written through the API',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Footer on one invoice',
          status: 'missing',
          description: 'Replace the default footer text on a single draft',
          note: 'The API stores a footer; nothing shows it',
          docs: 'invoicing/customize',
        },
        {
          name: 'Custom fields on one invoice',
          status: 'missing',
          description:
            'Add up to four labelled values, such as a purchase order number, to the header',
          note: 'The API stores custom fields; nothing shows them',
          docs: 'invoicing/customize',
        },
        {
          name: 'PDF page size per invoice',
          status: 'missing',
          description:
            "Pick A4 or Letter for one invoice's PDF, even after it is finalised",
          docs: 'invoicing/customize',
        },
        {
          name: 'Choose which of your tax IDs appear',
          status: 'missing',
          description:
            "Tick which of the business's own tax IDs are printed on an invoice",
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          name: 'Apply a template to the invoice',
          status: 'missing',
          description: 'Pick a saved template for a new or draft invoice',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          name: 'Customer language while invoicing',
          status: 'missing',
          description:
            "Set the customer's preferred language as part of making the invoice",
          docs: 'invoicing/customize',
        },
        {
          name: 'Delivery: charge the saved payment method',
          status: 'missing',
          description:
            'Finalise the invoice and take payment at once from the method on file, with no email',
          note: "Only a subscription's invoices are charged this way, and not from an editor",
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Delivery: get a link to send yourself',
          status: 'missing',
          description:
            'Finalise the invoice and get a payment page link to share however you like',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Delivery: email with a payment link',
          status: 'missing',
          description:
            'Have the customer emailed a link to pay, with the invoice PDF attached',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Delivery: email the PDF only',
          status: 'missing',
          description:
            'Have the customer emailed just the invoice PDF, with no link to pay online',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Per-invoice payment methods',
          status: 'not_applicable',
          description:
            'Switch individual payment methods on or off for one invoice',
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Review step before sending',
          status: 'missing',
          description:
            'Check the finished invoice, add more email recipients, or go back to editing',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Finalise only, or finalise and send',
          status: 'missing',
          description: 'Choose whether finalising an invoice also emails it',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          name: 'Schedule the send date',
          status: 'missing',
          description:
            'Pick a future date for the invoice to finalise and be emailed',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          name: 'Schedule the charge date',
          status: 'missing',
          description:
            'Pick a future date for an auto-charge invoice to finalise and take payment',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          name: 'Schedule finalisation only',
          status: 'missing',
          description:
            'Pick a date, up to five years out, for the invoice to finalise without being sent',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          name: 'Edit or unschedule a scheduled invoice',
          status: 'missing',
          description:
            'Reopen a scheduled draft to change it, or cancel its scheduled finalisation',
          docs: 'invoicing/scheduled-finalization',
        },
      ],
    },
    {
      name: 'Invoice list',
      features: [
        {
          name: 'Invoices page',
          status: 'supported',
          description: 'See every invoice with its status and open any of them',
          note: 'Invoices page lists total, status, number, customer and date, ten to a page',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Status tabs and filter chips',
          status: 'partial',
          description: 'Narrow the list by status or by other properties',
          note: 'Pills for All, Draft, Open and Paid; none for void, uncollectible or past due, and no other filters',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Derived status badges',
          status: 'missing',
          description:
            'See badges such as Past due, Retrying or Scheduled on open invoices, each with an explanation',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Edit columns',
          status: 'missing',
          description: 'Choose which columns the list shows',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Amount remaining column',
          status: 'missing',
          description:
            'Add a column for what is still owed on partly paid invoices',
          note: 'Amount remaining is on the invoice page, not in the list',
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Scheduled finalisation column and filter',
          status: 'missing',
          description:
            'Show, and filter by, the date an invoice is due to finalise',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          name: 'Export invoices to CSV',
          status: 'missing',
          description:
            'Download all invoices, or the filtered ones, as a CSV file',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Export invoice tax data',
          status: 'missing',
          description: 'Download the tax figures of invoices for reporting',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Aggregate analysis with SQL',
          status: 'missing',
          description: 'Query invoices in bulk with a hosted SQL tool',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Organisation-wide invoice list',
          status: 'missing',
          description:
            'See invoices across every account of an organisation and filter by account',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Download invoice and receipt PDFs',
          status: 'missing',
          description:
            "Download an invoice's PDF from the dashboard and, once paid, its receipt or the original invoice",
          note: 'No PDF is made; invoice_pdf is always null',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Duplicate an invoice',
          status: 'missing',
          description:
            'Copy an invoice into a new draft, to bill again or correct a mistake',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Delete a draft',
          status: 'missing',
          description:
            'Remove for good a draft that is not tied to a subscription',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          name: 'Jump to the customer',
          status: 'partial',
          description: 'Open the customer behind an invoice from its row menu',
          note: "The invoice page links to the customer; the list's row menu only copies the invoice ID",
          docs: 'invoicing/dashboard/manage-invoices',
        },
      ],
    },
    {
      name: 'Invoice details',
      features: [
        {
          name: 'Invoice details page',
          status: 'partial',
          description:
            "See one invoice's lines, amounts, status and actions; a draft opens ready to edit",
          note: 'Shows lines, totals, payments, timeline and events; only metadata can change, and a draft has no edit form',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Add an internal note',
          status: 'missing',
          description: 'Leave a note on an invoice for the rest of the team',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Payment page link',
          status: 'missing',
          description:
            'Open or copy the link to the page where the customer pays',
          note: 'hosted_invoice_url is always null, so the link never shows',
          docs: 'invoicing/ach-direct-debit',
        },
        {
          name: 'Finalises-at property',
          status: 'missing',
          description: 'See when a scheduled invoice will finalise',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          name: 'Payments section',
          status: 'partial',
          description:
            'See each payment made against the invoice and manage how it is applied',
          note: 'Lists each payment with a link to it; payments cannot be applied, removed or moved',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Enabled payment methods on an open invoice',
          status: 'not_applicable',
          description:
            'Change which payment methods a sent invoice accepts without revising it',
          note: 'USDC is the only method; the invoice page shows it, read-only',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Due date is fixed after finalisation',
          status: 'partial',
          description:
            'A finalised invoice keeps its due date; to change it, void the invoice and issue another',
          note: 'The API refuses a new due date once finalised; the dashboard cannot void or reissue',
          docs: 'invoicing/dashboard/manage-invoices',
        },
      ],
    },
    {
      name: 'Status changes',
      features: [
        {
          name: 'Finalise a draft by hand',
          status: 'missing',
          description:
            'Move a draft to open, so it gets a number and can be paid',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/integration/workflow-transitions',
        },
        {
          name: 'Charge customer',
          status: 'missing',
          description:
            'Try to collect an open invoice from its page, using a saved method',
          note: "API only, and only for a subscription's invoice",
          docs: 'invoicing/overview',
        },
        {
          name: 'Mark as paid outside the platform',
          status: 'missing',
          description: 'Record that an open invoice was settled some other way',
          note: 'API only (paid_out_of_band); the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          name: 'Void',
          status: 'missing',
          description:
            'Cancel an open or uncollectible invoice while keeping it on record',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          name: 'Mark uncollectible',
          status: 'missing',
          description:
            'Write an open invoice off as bad debt, keeping the amount for reporting',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          name: 'Recover an uncollectible invoice',
          status: 'missing',
          description: 'Move a written-off invoice to paid or void later on',
          docs: 'invoicing/overview',
        },
        {
          name: 'Turn automatic reminders or collection on or off',
          status: 'missing',
          description:
            'Stop or resume the automatic emails, retries and status changes of one invoice',
          docs: 'invoicing/integration/automatic-advancement-collection',
        },
        {
          name: 'Automatic write-off of overdue invoices',
          status: 'missing',
          description:
            'Have invoices marked uncollectible once 30, 60 or 90 days past due, or left past due',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Stop collection when an invoice goes past due',
          status: 'missing',
          description:
            'Choose that automatic collection ends when the due date passes',
          docs: 'invoicing/payment-methods',
        },
        {
          name: 'Below-minimum invoices settle to the balance',
          status: 'not_applicable',
          description:
            "An invoice too small to charge is marked paid and its amount carried on the customer's balance",
          note: 'A card rule: USDC has no minimum charge',
          docs: 'invoicing/overview',
        },
        {
          name: 'Hold after creation before auto-finalising',
          status: 'missing',
          description:
            'Keep an automatic invoice as a draft for an hour or longer so it can be adjusted first',
          docs: 'invoicing/integration/workflow-transitions',
        },
      ],
    },
    {
      name: 'Hosted invoice page',
      features: [
        {
          name: 'Private payment page per invoice',
          status: 'missing',
          description:
            'Give each invoice a secret link where it can be viewed and paid',
          note: 'No hosted invoice page; hosted_invoice_url is always null',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'View details and live status',
          status: 'missing',
          description:
            'Let the customer see lines, amounts, the current status and anything still owed',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Pay online',
          status: 'missing',
          description: 'Let the customer pay the invoice on the page',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Stablecoin payment option',
          status: 'missing',
          description: 'Offer a stablecoin as a way to pay a sent invoice',
          note: "A subscription's invoices are collected in USDC, but a sent invoice has no page to pay on",
          docs: 'invoicing/payment-methods',
        },
        {
          name: 'Download the invoice PDF',
          status: 'missing',
          description: 'Let the customer download the invoice from the page',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Link expiry',
          status: 'missing',
          description:
            'Expire a payment link some weeks after the due date, and never later than 120 days',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Expired-link page',
          status: 'missing',
          description:
            'Tell a customer the link has expired and show how to contact the business',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Self-service link recovery',
          status: 'missing',
          description:
            'Let a recipient enter their email to be sent a fresh copy with working links',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Page branding',
          status: 'missing',
          description: "Show the business's icon and brand colour on the page",
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Choice among allowed payment methods',
          status: 'not_applicable',
          description:
            'Show the customer the methods the invoice allows and let them pick',
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Cards, wallets and local methods',
          status: 'not_applicable',
          description:
            'Accept about thirty card, wallet, debit, voucher and pay-later methods on invoices',
          note: 'Card and bank methods',
          docs: 'invoicing/payment-methods',
        },
        {
          name: 'Methods limited to sent invoices',
          status: 'not_applicable',
          description:
            'Some methods can pay only an invoice that is sent, not one charged automatically',
          note: 'One method, USDC, for every invoice',
          docs: 'invoicing/payment-methods',
        },
        {
          name: "Customer's default method always offered",
          status: 'not_applicable',
          description:
            "Offer the customer's default payment method even when the invoice's settings leave it out",
          note: 'Saved cards and bank accounts only',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Save payment details for next time',
          status: 'not_applicable',
          description:
            'Set whether details entered on the page are saved: ask the customer, always, or never',
          note: 'Saved cards and bank accounts only',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Saved methods shown on return',
          status: 'not_applicable',
          description:
            'Show a returning customer the methods they saved before',
          note: 'Saved cards and bank accounts only',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Pay in local currency',
          status: 'not_applicable',
          description:
            "Show and charge the invoice in the customer's own currency, worked out from where they are",
          note: 'Fiat currency conversion',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Authentication handled on the page',
          status: 'not_applicable',
          description:
            'Run a required card authentication step in a dialog on the page',
          note: 'Card authentication',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Bank account entry and verification',
          status: 'not_applicable',
          description:
            'Let the customer connect or verify a bank account and pay by debit',
          note: 'Bank debits only',
          docs: 'invoicing/ach-direct-debit',
        },
        {
          name: 'Voided notice',
          status: 'missing',
          description:
            'Keep the page reachable after the invoice is voided, saying that it was',
          docs: 'invoicing/overview',
        },
        {
          name: 'Reflects reopened invoices',
          status: 'missing',
          description: 'Show the new status when a paid invoice is reopened',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Instalment schedule and payment history',
          status: 'missing',
          description:
            "Show the customer a payment plan's instalments and what they have paid so far",
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Invoice self-service in the customer portal',
          status: 'missing',
          description:
            'Share a portal link where customers sign in by email to see invoices, pay and update details',
          docs: 'invoicing/no-code-guide',
        },
      ],
    },
    {
      name: 'Invoice emails',
      features: [
        {
          name: 'Finalised-invoice email',
          status: 'missing',
          description:
            'Email an invoice to the customer when it finalises, under one account setting',
          note: 'Zoneless sends no email of any kind',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Send or resend by hand',
          status: 'missing',
          description:
            'Send an invoice email on demand, after a preview of the payment page',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Reminder schedule for one-off invoices',
          status: 'missing',
          description:
            'Add any number of reminders, each timed before, on or after the due date',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Reminders for recurring invoices',
          status: 'missing',
          description:
            'Remind customers about unpaid subscription invoices at times picked from a list',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Reminders held back while a payment is processing',
          status: 'missing',
          description:
            'Skip a reminder when a payment on the invoice is already under way',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Failed-payment email',
          status: 'missing',
          description:
            'Email the customer a link to pay when an automatic payment fails',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Authentication-required email',
          status: 'not_applicable',
          description:
            'Email a link to a hosted page when a saved card needs the customer to authenticate',
          note: 'Card authentication',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Expiring-card email',
          status: 'not_applicable',
          description:
            'Warn the customer that the card on file is about to expire',
          note: 'Cards only',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Credit note email',
          status: 'missing',
          description: 'Email the customer when a credit note is issued',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Refund email',
          status: 'missing',
          description: 'Email the customer when a refund is issued',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Subscription lifecycle emails',
          status: 'missing',
          description:
            'Email the customer when a trial is about to end or a subscription is cancelled',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Where email links lead',
          status: 'missing',
          description:
            'Point the manage and update links in emails at the hosted portal or at your own URL',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Extra To and CC recipients',
          status: 'missing',
          description:
            "Add more recipients for a customer's billing emails, pre-filled on invoices sent by hand",
          docs: 'invoicing/send-email',
        },
        {
          name: 'Custom invoice email template',
          status: 'missing',
          description:
            'Replace the stock invoice email with a template of your own',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Send from your own domain',
          status: 'missing',
          description:
            'Have invoicing emails come from a verified email domain of your own',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Turn emails off and send your own',
          status: 'partial',
          description:
            'Switch the built-in invoice emails off and send your own from webhook events',
          note: 'Zoneless sends no email, and invoice webhook events let you send your own; there is no switch',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Email log',
          status: 'missing',
          description:
            'See the emails sent to a customer over the last 60 days',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Localised emails',
          status: 'missing',
          description:
            "Send invoice emails in the customer's preferred language",
          docs: 'invoicing/customize',
        },
        {
          name: 'Default email language',
          status: 'missing',
          description:
            'Choose the language of customer emails when the customer has none set',
        },
        {
          name: 'Memo in the email',
          status: 'missing',
          description: "Carry the invoice's memo into the invoice email",
          docs: 'invoicing/customize',
        },
        {
          name: 'Instalment reminders',
          status: 'missing',
          description:
            'Apply the reminder schedule to the due date of each instalment of a payment plan',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'No email for auto-charged invoices',
          status: 'partial',
          description:
            'An invoice that is charged automatically is not emailed, though a receipt may follow',
          note: 'True by default: no invoice is emailed. No receipt follows either',
          docs: 'invoicing/automatic-charging',
        },
        {
          name: 'No notice on reopening',
          status: 'missing',
          description:
            'Reopen a paid invoice without the customer being emailed',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Paid invoices sent without payment reference',
          status: 'missing',
          description:
            'Send an invoice that is already paid; the email will not mention the payment',
          docs: 'invoicing/integration',
        },
      ],
    },
    {
      name: 'Invoice PDF',
      features: [
        {
          name: 'Generated invoice PDF',
          status: 'missing',
          description:
            'Get a PDF of every finalised invoice, with a link to download it',
          note: 'No PDF is made; invoice_pdf is always null',
          docs: 'invoicing/integration/workflow-transitions',
        },
        {
          name: 'PDF is a snapshot of what was owed',
          status: 'missing',
          description:
            'The PDF shows the amount due and due date, never paid status or a remaining balance',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Billing address',
          status: 'missing',
          description:
            "Print the customer's billing address, or the shipping address when there is none",
          docs: 'invoicing/customize',
        },
        {
          name: 'Shipping details',
          status: 'missing',
          description:
            'Print shipping details from the invoice, or from the customer when the invoice has none',
          docs: 'invoicing/customize',
        },
        {
          name: 'Localised PDF',
          status: 'missing',
          description:
            "Produce the invoice PDF in the customer's preferred language, out of about 40",
          docs: 'invoicing/customize',
        },
        {
          name: 'Default page size by locale',
          status: 'missing',
          description:
            'Use A4 for customers with a Japanese locale and Letter for others, unless set otherwise',
          docs: 'invoicing/customize',
        },
        {
          name: 'Tax shown in the filing currency',
          status: 'missing',
          description:
            "Show tax in the invoice's currency and in the tax authority's currency when they differ",
          docs: 'invoicing/taxes',
        },
        {
          name: 'Instalment labels',
          status: 'missing',
          description:
            'Print each instalment\'s label, such as "Deposit", on the PDF and the payment page',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Bank transfer instructions',
          status: 'not_applicable',
          description:
            "Print the customer's virtual bank account details on the invoice",
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
      ],
    },
    {
      name: 'Receipts',
      features: [
        {
          name: 'Itemised receipt',
          status: 'missing',
          description:
            'Produce a receipt for a paid invoice with its lines, discounts, tax, amount paid and date',
          note: 'No receipt page, PDF or email; receipt_url is always null',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Automatic receipt email',
          status: 'missing',
          description:
            'Email the receipt when an invoice is paid, if the customer has an email address',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Send receipt by hand',
          status: 'missing',
          description: "Send a receipt from the invoice's page",
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Receipt download on the payment page',
          status: 'missing',
          description: 'Let the customer download a receipt after paying',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Receipt email carries both PDFs',
          status: 'missing',
          description:
            'Attach the original invoice and the receipt to the receipt email of an auto-charged invoice',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Turn off successful-payment emails',
          status: 'missing',
          description: 'Stop receipt emails for the whole account',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Localised receipts',
          status: 'missing',
          description:
            "Produce receipt emails and PDFs in the customer's language",
          docs: 'invoicing/customer',
        },
      ],
    },
    {
      name: 'Automatic collection',
      features: [
        {
          name: 'Automatic charging of a saved method',
          status: 'partial',
          description: 'Have payment attempted as soon as an invoice finalises',
          note: "A subscription's invoices are collected from the wallet the buyer approved; other invoices cannot be",
          docs: 'invoicing/automatic-charging',
        },
        {
          name: 'Automatic advancement by default',
          status: 'partial',
          description:
            'Invoices move through finalising, emailing, reminding and retrying with nobody stepping in',
          note: 'Subscription invoices are made, finalised, collected and retried unaided; no emails or reminders',
          docs: 'invoicing/integration/automatic-advancement-collection',
        },
        {
          name: 'Retry policy',
          status: 'partial',
          description:
            'Set how many times a failed automatic payment is retried, and over how long',
          note: 'A failed subscription invoice gets up to four attempts on a fixed schedule; there are no settings',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Custom retry schedule',
          status: 'missing',
          description: 'Turn smart retries off and write fixed retry rules',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Retry policies per customer segment',
          status: 'missing',
          description:
            'Give different groups of customers different retry rules through automations',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Invoice status after retries run out',
          status: 'partial',
          description:
            'Choose what becomes of an invoice once every retry has failed',
          note: 'Always marked uncollectible, and its subscription unpaid; there is no setting',
        },
        {
          name: 'Minimum amount before collection',
          status: 'missing',
          description:
            'Set a minimum an invoice must reach before it is collected',
        },
        {
          name: 'Smart retries',
          status: 'not_applicable',
          description:
            'Retry failed automatic payments at the times a model predicts will work',
          note: 'Built on card and bank decline patterns',
          docs: 'invoicing/automatic-collection',
        },
        {
          name: 'Add a payment method to a customer',
          status: 'not_applicable',
          description:
            "Store a card or bank account on the customer's page and pick the default",
          note: 'Cards and bank accounts only',
          docs: 'invoicing/automatic-charging',
        },
        {
          name: 'Pre-collected bank account',
          status: 'not_applicable',
          description:
            "Add and verify a customer's bank account, then charge invoices to it",
          note: 'Bank accounts only',
          docs: 'invoicing/ach-direct-debit',
        },
        {
          name: 'Finalisation blocked without a usable method',
          status: 'not_applicable',
          description:
            'Be told when an invoice cannot finalise because no enabled method fits its currency or amount',
          note: 'One method, USDC, with no currency or amount limits',
          docs: 'invoicing/payment-methods',
        },
      ],
    },
    {
      name: 'Invoice revisions',
      features: [
        {
          name: 'Revise a finalised invoice',
          status: 'missing',
          description:
            'Change an open or uncollectible invoice through a draft copy that replaces the original',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'What can change in a revision',
          status: 'missing',
          description:
            'Change the description, lines, discounts, taxes and contact details, but not the customer',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Choose whether to notify the customer',
          status: 'missing',
          description:
            'Decide at the review step whether the revised invoice is emailed',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: "Change the recipient's email in a revision",
          status: 'missing',
          description:
            "Correct the customer's email while revising, and see where the earlier version was sent",
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Switch a revision to automatic charging',
          status: 'missing',
          description:
            'Change the invoice to charge the saved method, after confirming that the customer knows',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Resume an unfinished revision',
          status: 'missing',
          description:
            'Return to a saved revision draft, or throw it away and start again',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Revision history and timeline',
          status: 'missing',
          description:
            'See every version of a revised invoice on a timeline and open any of them',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Revised-invoice email',
          status: 'missing',
          description:
            'Email the customer that the invoice was updated, naming the old invoice number',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Older versions on the payment page',
          status: 'missing',
          description:
            'Let the customer see earlier versions of the invoice and download their PDFs',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Old links redirect to the latest version',
          status: 'missing',
          description:
            "Take a customer who clicks pay in an old email to the current invoice's page",
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Revise subscription invoices',
          status: 'missing',
          description:
            'Revise an open or uncollectible subscription invoice that is sent for payment',
          docs: 'invoicing/invoice-edits',
        },
        {
          name: 'Add automatic tax to an existing invoice',
          status: 'missing',
          description:
            'Revise an invoice to switch on calculated tax, or to swap manual rates for it',
          docs: 'invoicing/taxes',
        },
      ],
    },
    {
      name: 'Credit notes',
      features: [
        {
          name: 'Issue a credit note',
          status: 'missing',
          description:
            'Lower what is owed on an open or paid invoice from its page, without voiding it',
          note: 'No credit notes or refunds, in the API or the dashboard',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Reason',
          status: 'missing',
          description: 'Record why the credit was given',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Credit by quantity',
          status: 'missing',
          description: 'Credit some units of a line at its unit price',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Credit by amount',
          status: 'missing',
          description: 'Credit a fixed amount against a line',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Custom credit line',
          status: 'missing',
          description:
            'Add a free-form credit line that is not tied to any line of the invoice',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Tax on credited items',
          status: 'missing',
          description:
            'Choose the tax rate that applies to the credited amount',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Paid invoice: refund the payment',
          status: 'missing',
          description:
            'Send the credited amount back the way the customer paid',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Paid invoice: credit the balance',
          status: 'missing',
          description:
            "Put the credited amount on the customer's balance for later invoices",
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Paid invoice: record an outside refund',
          status: 'missing',
          description: 'Record that the money was returned some other way',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Open invoice: lower the amount due',
          status: 'missing',
          description:
            'Reduce what an unpaid invoice asks for; at zero it is marked paid',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Blocked while a payment is pending',
          status: 'missing',
          description:
            'An open invoice with a payment under way cannot be credited',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Void a credit note',
          status: 'missing',
          description:
            'Reverse a credit note on an open invoice, putting back the amount due',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Credit negative lines',
          status: 'missing',
          description:
            "Credit a negative line, as long as the note's total stays positive",
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          name: 'Credit note PDF',
          status: 'missing',
          description:
            "Produce a credit note document with both parties' tax IDs, in the customer's language",
          docs: 'invoicing/customer/tax-ids',
        },
        {
          name: 'Credit notes on partly paid invoices',
          status: 'missing',
          description:
            'A credit first lowers what is still owed; any excess goes to a refund or the balance',
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Uncollectible invoices',
          status: 'missing',
          description:
            'Credit an uncollectible invoice, which only the API offers',
          docs: 'invoicing/overview',
        },
        {
          name: 'Tax liability follows the credit note',
          status: 'missing',
          description:
            'Reported tax goes down when a taxed invoice is credited, even if a linked refund fails',
          docs: 'tax/invoicing/refunds',
        },
        {
          name: 'Refunds split tax proportionally',
          status: 'missing',
          description:
            'A refund on a taxed invoice is divided between net and tax at the original rates',
          docs: 'tax/invoicing/refunds',
        },
      ],
    },
    {
      name: 'Partial payments',
      features: [
        {
          name: 'Let customers pay part of an invoice',
          status: 'missing',
          description:
            'Switch on a setting so a customer can pay any amount towards an invoice on its payment page',
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Charge part of an invoice',
          status: 'missing',
          description:
            "Charge the customer's saved method for any amount up to what is still owed",
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Partially paid status',
          status: 'missing',
          description:
            'Show an invoice as partly paid, with the amount remaining, in the dashboard and the portal',
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Actions on a partly paid invoice',
          status: 'missing',
          description:
            'Resend it, credit the rest, or mark it paid or uncollectible; voiding and revising are blocked',
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Partial payments on subscription invoices',
          status: 'missing',
          description:
            'Take part payments on subscription invoices that are sent for payment',
          docs: 'invoicing/partial-payments',
        },
      ],
    },
    {
      name: 'Payment plans',
      features: [
        {
          name: 'Split an invoice into instalments',
          status: 'missing',
          description:
            'Ask for an invoice in several payments instead of one; two equal monthly ones by default',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Instalment frequency',
          status: 'missing',
          description:
            'Space due dates weekly, fortnightly, monthly, every two or six months, or on chosen dates',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Up to 50 instalments',
          status: 'missing',
          description:
            'Add instalments, each with its own label, due date and amount',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Amounts as money or percentages',
          status: 'missing',
          description:
            'Enter instalments as amounts or percentages, with the remainder spread automatically',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Split total evenly',
          status: 'missing',
          description: 'Reset the plan to equal instalments in one click',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Plan must sum to the invoice',
          status: 'missing',
          description:
            'A plan whose instalments do not add up to the total cannot be saved or finalised',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Per-instalment status',
          status: 'missing',
          description:
            "Track each instalment as open, paid or past due, apart from the invoice's own status",
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Change the schedule after finalising',
          status: 'missing',
          description:
            "Alter the amounts and dates of an open invoice's plan, which only the API offers",
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'No automatic charging',
          status: 'missing',
          description:
            'The customer comes back to pay each instalment; plans cannot be charged automatically',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Notice before an instalment is due',
          status: 'missing',
          description:
            'Have a webhook event sent a set time before an instalment falls due',
        },
      ],
    },
    {
      name: 'Payment application',
      features: [
        {
          name: 'Apply an existing payment to an invoice',
          status: 'missing',
          description:
            'Attach a standalone payment from the same customer to an open invoice by its ID',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Unapply a payment to reopen a paid invoice',
          status: 'missing',
          description:
            'Detach a payment from an invoice, which returns the invoice to open',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Move a payment to another invoice',
          status: 'missing',
          description:
            'Detach a payment and apply it to a different open invoice in one step',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Whole payments only',
          status: 'missing',
          description:
            'A payment applies in full to one invoice and cannot be split across several',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Collection stays off after reopening',
          status: 'missing',
          description:
            'Reminders and retries stay off on a reopened invoice until switched back on',
          docs: 'invoicing/apply-payments',
        },
        {
          name: 'Find unapplied payments',
          status: 'missing',
          description:
            'List the payments that are attached to no invoice, through the data tools or events',
          docs: 'invoicing/apply-payments',
        },
      ],
    },
    {
      name: 'Customer credit balance',
      features: [
        {
          name: 'Adjust the balance by hand',
          status: 'missing',
          description:
            "Add a credit or debit to a customer's balance, with an amount and an internal note",
          docs: 'invoicing/customer/balance',
        },
        {
          name: 'Applied to the next invoice automatically',
          status: 'missing',
          description:
            "A customer's balance offsets their next finalised invoice in the same currency",
          note: 'A customer has a balance field, but invoices do not draw on it',
          docs: 'invoicing/customer/balance',
        },
        {
          name: 'Balance and history on the customer page',
          status: 'missing',
          description:
            'See the current balance and every adjustment made to it',
          note: 'The customer page has the section, but it is always empty',
          docs: 'invoicing/customer/balance',
        },
        {
          name: 'Immutable ledger',
          status: 'missing',
          description:
            'An adjustment is undone only by an opposite one; entries cannot be edited or deleted',
          docs: 'invoicing/customer/balance',
        },
        {
          name: 'Overpayments credited',
          status: 'missing',
          description:
            "Anything paid beyond the invoice total goes onto the customer's balance",
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Maximum credit per invoice',
          status: 'missing',
          description:
            "Cap how much of a customer's balance one invoice may use",
        },
        {
          name: 'Per-currency balances',
          status: 'not_applicable',
          description:
            'Hold a separate balance for each currency the customer is billed in',
          note: 'USDC is the only currency',
          docs: 'invoicing/multi-currency-customers',
        },
      ],
    },
    {
      name: 'Pending invoice items',
      features: [
        {
          name: 'View pending items on a customer',
          status: 'missing',
          description:
            'See charges queued for a customer that are not on an invoice yet',
          note: 'The customer page has the section, but it is always empty',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Add a pending item',
          status: 'missing',
          description: 'Queue a charge on the customer for their next invoice',
          note: 'API only (invoice items); the dashboard has no button for it',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: 'Invoice now',
          status: 'missing',
          description:
            'Turn every pending item into an invoice at once, to charge or to email',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          name: '250-item cap per invoice',
          status: 'missing',
          description:
            'At most 250 pending items go onto one invoice; the rest wait for the next',
          docs: 'invoicing/multi-currency-customers',
        },
        {
          name: 'Choose how new items are billed',
          status: 'missing',
          description:
            "Set whether new invoice items wait for the customer's next invoice",
        },
      ],
    },
    {
      name: 'Scheduled payments',
      features: [
        {
          name: 'Enable customer-scheduled payments',
          status: 'missing',
          description:
            'Switch on, for every invoice, the option for customers to schedule a payment',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          name: 'Customer picks a future payment date',
          status: 'missing',
          description:
            'Let the customer pay now or pick a date up to 60 days ahead on a calendar',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          name: 'Edit or cancel a scheduled payment',
          status: 'missing',
          description:
            'Let the customer change the date or method, or cancel, before the payment runs',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          name: 'Scheduled tab and badge',
          status: 'missing',
          description:
            'Find invoices with a customer-scheduled payment under a Scheduled filter, with the dates',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          name: 'Scheduling emails',
          status: 'missing',
          description:
            'Email the customer when a payment is scheduled, and again three days before it runs',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          name: 'Arrival estimate and late warning',
          status: 'not_applicable',
          description:
            'Show when the funds should arrive, and warn if that is after the due date',
          note: 'Bank debits take days; a USDC payment settles in seconds',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
      ],
    },
    {
      name: 'Invoice settings',
      features: [
        {
          name: 'Default memo',
          status: 'missing',
          description: 'Set a note that every new invoice starts with',
          docs: 'invoicing/customize',
        },
        {
          name: 'Default footer',
          status: 'missing',
          description:
            'Set footer text, such as a company registration number, for every new invoice',
          docs: 'invoicing/customize',
        },
        {
          name: 'Default line price display',
          status: 'missing',
          description:
            'Choose for the whole account whether PDFs show line prices with or without included tax',
          docs: 'invoicing/customize',
        },
        {
          name: 'Default payment terms',
          status: 'missing',
          description: 'Set how many days after sending an invoice falls due',
          docs: 'invoicing/customize',
        },
        {
          name: 'Payment link in invoice emails and PDFs',
          status: 'missing',
          description:
            'Choose whether invoice emails and PDF footers carry a link to the online payment page',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          name: 'Custom fields inherited from the customer',
          status: 'missing',
          description:
            'Keep custom fields on a customer so each of their draft invoices starts with them',
          docs: 'invoicing/customize',
        },
        {
          name: 'Attach PDFs to emails',
          status: 'missing',
          description:
            'Decide whether invoice and receipt emails carry PDF attachments',
          docs: 'invoicing/send-email',
        },
        {
          name: 'Choose an invoicing plan',
          status: 'missing',
          description:
            'Pick the invoicing tier for the account, which decides the features it can use',
          note: 'Zoneless has no plans or tiers; nothing is held back by one',
          docs: 'invoicing/lite',
        },
        {
          name: 'Default payment methods for invoices',
          status: 'not_applicable',
          description:
            'Choose which payment methods new invoices accept by default',
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/payment-methods',
        },
        {
          name: "Connected accounts' payment method configuration",
          status: 'not_applicable',
          description:
            "As a platform, pick the set of payment methods that connected accounts' invoices use",
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/payment-methods',
        },
      ],
    },
    {
      name: 'Invoice numbering',
      features: [
        {
          name: 'Customer-level numbering',
          status: 'partial',
          description:
            'Number invoices in a separate sequence for each customer, so totals are not given away',
          note: 'Invoices are always numbered per customer, a prefix then a sequence; no setting chooses it',
          docs: 'invoicing/customize',
        },
        {
          name: 'Account-level numbering',
          status: 'missing',
          description:
            'Number invoices in one unbroken sequence across the account, as some tax rules require',
          docs: 'invoicing/customize',
        },
        {
          name: 'Customer prefix',
          status: 'missing',
          description:
            'Give a customer their own prefix, of 1 to 12 characters, for invoice numbers',
          note: 'API only (invoice_prefix); the customer form has no field for it',
          docs: 'invoicing/customize',
        },
        {
          name: 'Account prefix',
          status: 'missing',
          description:
            'Replace the assigned account-wide prefix with one that names the business',
          docs: 'invoicing/customize',
        },
        {
          name: 'Next invoice number',
          status: 'missing',
          description:
            'Set the next number in the sequence, to carry on from an earlier system',
          note: 'API only (next_invoice_sequence); the customer page shows a dash',
          docs: 'invoicing/customize',
        },
        {
          name: 'Separate sequence per connected account',
          status: 'missing',
          description:
            'Give each connected account that is merchant of record its own sequence',
          docs: 'invoicing/customize',
        },
        {
          name: 'Scheme changes apply forward only',
          status: 'missing',
          description:
            'Change the scheme or prefix and existing invoices keep their numbers',
          docs: 'invoicing/customize',
        },
      ],
    },
    {
      name: 'Branding',
      features: [
        {
          name: 'Icon',
          status: 'partial',
          description:
            'Upload a square icon that appears on emails, the payment page and PDFs',
          note: 'Settings takes one logo URL, shown on checkout and onboarding; no upload, and nothing for invoices shows it',
          docs: 'invoicing/customize',
        },
        {
          name: 'Logo',
          status: 'missing',
          description:
            'Upload a wider logo that invoice PDFs use in place of the icon',
          docs: 'invoicing/customize',
        },
        {
          name: 'Prefer logo over icon',
          status: 'missing',
          description:
            'Choose that the logo is used where either it or the icon would fit',
        },
        {
          name: 'Brand colour',
          status: 'missing',
          description:
            'Set the colour used on receipts, invoices, emails and the payment page',
          docs: 'invoicing/customize',
        },
        {
          name: 'Accent colour',
          status: 'missing',
          description: 'Set the background colour of emails and hosted pages',
          docs: 'invoicing/customize',
        },
        {
          name: 'Branding preview',
          status: 'missing',
          description:
            'Preview receipts, hosted invoices and PDFs with the current brand settings',
          docs: 'invoicing/customize',
        },
        {
          name: 'Send a test receipt',
          status: 'missing',
          description:
            'Email yourself a sample receipt from the branding settings',
          docs: 'invoicing/dashboard',
        },
        {
          name: 'Public support details',
          status: 'missing',
          description:
            'Publish a support email, website, phone number and address on invoices, PDFs and emails',
          docs: 'invoicing/customize',
        },
        {
          name: 'Support address fallback',
          status: 'missing',
          description:
            'The business address is printed when there is no separate support address',
          docs: 'invoicing/customize',
        },
        {
          name: 'Business name frozen at finalisation',
          status: 'missing',
          description:
            'An invoice keeps the business name it was finalised under, even if the name changes later',
          docs: 'invoicing/customize',
        },
      ],
    },
    {
      name: 'Invoice templates',
      features: [
        {
          name: 'Create a template',
          status: 'missing',
          description:
            'Save a named set of memo, footer and custom fields to use on many invoices',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          name: 'Preview a template against a real invoice',
          status: 'missing',
          description:
            "Enter an invoice's ID to see how the template would lay it out",
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          name: 'Apply a template to a subscription',
          status: 'missing',
          description: 'Make every invoice of a subscription use a template',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          name: 'Attach a template to a customer',
          status: 'missing',
          description: 'Make every later invoice for a customer use a template',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          name: 'Precedence of values',
          status: 'missing',
          description:
            "Values come in a fixed order: the invoice, its template, the customer's template, then defaults",
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          name: 'Editing a template updates future invoices',
          status: 'missing',
          description:
            'Change a template once and every later invoice that uses it picks up the change',
          docs: 'invoicing/invoice-rendering-template',
        },
      ],
    },
    {
      name: 'Line item grouping',
      features: [
        {
          name: 'Group lines under headings',
          status: 'missing',
          description:
            "Write rules that sort an invoice's lines into named groups, each with a subtotal",
          docs: 'invoicing/group-line-items',
        },
        {
          name: 'Rules written as expressions',
          status: 'missing',
          description:
            'Write up to ten grouping and filtering expressions per template over line fields and metadata',
          docs: 'invoicing/group-line-items',
        },
        {
          name: 'Hide the lines inside a group',
          status: 'missing',
          description:
            'Collapse a group so the customer sees only its subtotal',
          docs: 'invoicing/group-line-items',
        },
        {
          name: 'Catch-all "Other" group',
          status: 'missing',
          description:
            'Lines that match no rule are gathered under a default group',
          docs: 'invoicing/group-line-items',
        },
        {
          name: 'Hide zero-value lines',
          status: 'missing',
          description:
            'Leave lines worth nothing out of everything the customer sees',
          docs: 'invoicing/line-item-grouping',
        },
      ],
    },
    {
      name: 'Tax on invoices',
      features: [
        {
          name: 'Automatic tax by default for Dashboard invoices',
          status: 'missing',
          description:
            'Switch on a setting so new invoices made in the dashboard calculate tax',
          docs: 'invoicing/taxes',
        },
        {
          name: 'Customer location for tax',
          status: 'missing',
          description:
            "Enter or correct the customer's address so that tax can be worked out",
          note: "A customer's address can be edited, but no tax is calculated from it",
          docs: 'invoicing/taxes',
        },
        {
          name: 'Product tax code and price tax behaviour',
          status: 'missing',
          description:
            'Set what kind of product something is and whether its price includes tax',
          docs: 'invoicing/taxes',
        },
        {
          name: 'Customer tax status',
          status: 'partial',
          description: 'Mark a customer taxable, exempt or reverse charge',
          note: 'Set in the customer form; the customer page shows a dash for it and no tax uses it',
          docs: 'invoicing/customer',
        },
        {
          name: 'Tax rate catalogue',
          status: 'missing',
          description: 'Create manual tax rates to reuse on lines and invoices',
          docs: 'invoicing/taxes/tax-rates',
        },
        {
          name: 'Manual tax rounding',
          status: 'missing',
          description:
            'Choose whether manual tax is rounded on each line or once for the invoice',
        },
        {
          name: 'Tax on by default for API invoices',
          status: 'missing',
          description:
            'Have tax calculated on invoices made through the API that do not say either way',
          docs: 'tax/invoicing/automatic-tax-default',
        },
      ],
    },
    {
      name: 'Business tax IDs',
      features: [
        {
          name: 'Add or remove your tax IDs',
          status: 'missing',
          description:
            "Keep up to 100 of the business's own tax IDs, which are deleted and re-added, not edited",
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          name: 'Default tax IDs',
          status: 'missing',
          description:
            'Mark the tax IDs that print on every invoice and credit note',
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          name: 'Tax IDs by taxable location',
          status: 'missing',
          description:
            'The right tax ID is picked at finalisation from where the sale is taxed',
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          name: 'Locked at finalisation',
          status: 'missing',
          description:
            'The tax IDs a finalised invoice shows cannot be changed',
          docs: 'invoicing/taxes/account-tax-ids',
        },
      ],
    },
    {
      name: 'Customer tax IDs',
      features: [
        {
          name: "Add a customer's tax ID",
          status: 'partial',
          description:
            'Record one or more tax IDs, each of a chosen type, on a customer',
          note: 'Tax IDs can be entered when a customer is created; not added, removed or shown afterwards',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          name: 'Shown on documents',
          status: 'missing',
          description:
            "Print the customer's tax IDs at the top of invoice and credit note PDFs",
          docs: 'invoicing/customer/tax-ids',
        },
        {
          name: 'Format check on entry',
          status: 'missing',
          description:
            'Check that each tax ID has the right format for its type',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          name: 'Government validation',
          status: 'missing',
          description:
            'Check Australian, EU and UK numbers against the official registers',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          name: 'Validation result on the customer',
          status: 'missing',
          description:
            'See the result of the check, with the registered name and address, on the customer',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          name: 'Customer enters their own',
          status: 'partial',
          description:
            'Let customers add or manage their tax IDs in the customer portal or at checkout',
          note: 'Checkout can ask the buyer for one tax ID, saved without a type; there is no customer portal',
          docs: 'tax/invoicing/tax-ids',
        },
        {
          name: 'Frozen on the invoice',
          status: 'partial',
          description:
            "The customer's name, address, contact details and tax IDs are copied onto the invoice",
          note: 'The API copies them when the invoice is created, not at finalisation; no PDF shows them',
          docs: 'invoicing/integration/workflow-transitions',
        },
      ],
    },
    {
      name: 'Customers and products',
      features: [
        {
          name: 'Create, edit and delete customers',
          status: 'supported',
          description: 'Manage customer records from the customers page',
          note: 'Customers page: add, edit and delete; there is no keyboard shortcut',
          docs: 'invoicing/customer',
        },
        {
          name: 'Product catalogue',
          status: 'supported',
          description:
            'Create one-time or recurring products with prices to reuse',
          note: 'Product Catalog page: products with one-time or recurring flat-rate prices in USDC',
          docs: 'invoicing/products-prices',
        },
        {
          name: 'Attach a network profile',
          status: 'missing',
          description:
            "Fill in a customer's business details from the profile they already hold on the network",
          docs: 'invoicing/customer',
        },
        {
          name: 'Bulk import',
          status: 'missing',
          description: 'Create customers in bulk through marketplace apps',
          docs: 'invoicing/customer',
        },
        {
          name: 'Copy products to live mode',
          status: 'missing',
          description:
            'Promote products built in a sandbox to live in one action',
          note: 'Test and live are separate instances',
          docs: 'invoicing/products-prices',
        },
        {
          name: 'Default currency',
          status: 'not_applicable',
          description:
            'Set the currency a customer is billed in, which locks once they are invoiced',
          note: 'USDC is the only currency',
          docs: 'invoicing/customer',
        },
        {
          name: 'Bill one customer in several currencies',
          status: 'not_applicable',
          description:
            "Issue an invoice in a currency other than the customer's default",
          note: 'USDC is the only currency',
          docs: 'invoicing/multi-currency-customers',
        },
      ],
    },
    {
      name: 'Incoming transfer reconciliation',
      features: [
        {
          name: 'Underpayment write-off threshold',
          status: 'missing',
          description:
            'Set an amount within which a short payment still closes the invoice',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Enable bank transfer on invoices',
          status: 'not_applicable',
          description:
            'Offer bank transfer as a default way to pay invoices, or add it to one invoice',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Per-customer virtual account',
          status: 'not_applicable',
          description:
            'Give each customer their own account number to pay into',
          note: 'Virtual bank accounts only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Match by invoice number in the memo',
          status: 'not_applicable',
          description:
            'Apply an incoming transfer to the invoice whose number is in its reference',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Match by exact amount',
          status: 'not_applicable',
          description:
            'Apply funds to the oldest open invoice whose amount equals the balance received',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Match across several invoices',
          status: 'not_applicable',
          description:
            'Apply funds to a set of up to five invoices that together equal the balance',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Pay oldest invoices first',
          status: 'not_applicable',
          description:
            'Use leftover funds to pay open invoices in order of due date',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Unmatched funds held on the customer',
          status: 'not_applicable',
          description:
            "Funds that match nothing stay on the customer's cash balance, and an event is raised",
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Manual reconciliation mode',
          status: 'not_applicable',
          description:
            'Switch a customer to manual, so no funds are applied automatically',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Pay an invoice from the cash balance',
          status: 'not_applicable',
          description:
            'Use held funds to pay chosen invoices through the charge customer action',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Automatic partial reconciliation',
          status: 'not_applicable',
          description:
            'A transfer that names an invoice but does not cover it is applied as a part payment',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'List of unreconciled balances',
          status: 'not_applicable',
          description:
            'See each customer holding unapplied funds and when a return will be tried',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Automatic return of stale funds',
          status: 'not_applicable',
          description:
            'Funds left unapplied for 75 days are sent back to the customer',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Account ownership letter',
          status: 'not_applicable',
          description:
            'Download a letter confirming who owns the receiving account, for a customer who asks',
          note: 'Bank accounts only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Refund to bank or to the cash balance',
          status: 'not_applicable',
          description:
            "Return a completed transfer to the customer's bank account or to their cash balance",
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          name: 'Instalment-aware matching',
          status: 'not_applicable',
          description:
            'Match transfers to the full balance, the overdue instalments, or those and the next one',
          note: 'Bank transfers only',
          docs: 'invoicing/payment-plans',
        },
        {
          name: 'Legacy credit-transfer reconciliation',
          status: 'not_applicable',
          description:
            'An older, retired flow that matched ACH credit and wire payments to invoices',
          note: 'Bank transfers only',
          docs: 'invoicing/automatic-reconciliation',
        },
      ],
    },
    {
      name: 'Compliance, integrations and testing',
      features: [
        {
          name: 'Quotes that become invoices',
          status: 'missing',
          description:
            'Send an estimate first and turn it into an invoice when it is accepted',
          docs: 'invoicing',
        },
        {
          name: 'E-invoicing through a marketplace app',
          status: 'missing',
          description:
            'Install a partner app that turns invoices into structured e-invoices and sends them',
          docs: 'invoicing/e-invoicing',
        },
        {
          name: 'Regional invoicing guides',
          status: 'missing',
          description:
            'Read which invoice fields Australia, the EU, France, Germany and Japan each require',
          docs: 'invoicing/global-invoices',
        },
        {
          name: '"Tax invoice" subtitle',
          status: 'missing',
          description:
            'Use a custom field to put the wording a country requires under the invoice title',
          docs: 'invoicing/australia-invoicing',
        },
        {
          name: 'Accounting connector limits',
          status: 'missing',
          description:
            'The NetSuite connector leaves out partial payments, payment plans and payment application',
          docs: 'invoicing/partial-payments',
        },
        {
          name: 'Sandbox invoices',
          status: 'partial',
          description:
            'Make invoices in a test environment from the dashboard and watch the events they raise',
          note: 'A test-mode instance lists invoices and their events; none can be made in the dashboard',
          docs: 'invoicing/integration/testing',
        },
        {
          name: 'Magic tax ID numbers',
          status: 'missing',
          description:
            'Use set numbers in a sandbox to make a tax ID verify, fail or stay pending',
          docs: 'invoicing/integration/testing',
        },
      ],
    },
    {
      name: 'Revenue recognition',
      features: [
        {
          name: 'Overview charts',
          status: 'missing',
          description:
            'See recognised, deferred and booked revenue by month, with open and closed periods marked',
          note: 'No accounting reports; Home has only volume and new customer charts',
          docs: 'revenue-recognition/reports',
        },
        {
          name: 'Customisable overview',
          status: 'missing',
          description:
            'Add, reorder or remove charts, such as top customers or receivables ageing',
          docs: 'revenue-recognition/reports',
        },
        {
          name: 'Revenue waterfall',
          status: 'missing',
          description:
            'See how the revenue booked in each month is recognised over the months after',
          docs: 'revenue-recognition/reports/waterfall',
        },
        {
          name: 'Period summary',
          status: 'missing',
          description:
            "Review a month's billing and its recognised and deferred revenue, to write journal entries",
          docs: 'revenue-recognition/reports/period-summary',
        },
        {
          name: 'Trial balance',
          status: 'missing',
          description:
            "Check each account's opening balance, net change and closing balance before closing the books",
          docs: 'revenue-recognition/reports/trial-balance',
        },
        {
          name: 'Income statement',
          status: 'missing',
          description:
            'See revenue, contra revenue, gains and losses for a period, against an earlier one if wanted',
          docs: 'revenue-recognition/reports/income-statement',
        },
        {
          name: 'Balance sheet',
          status: 'missing',
          description:
            'See assets and liabilities on a date, against an earlier date if wanted',
          docs: 'revenue-recognition/reports/balance-sheet',
        },
        {
          name: 'Debits and credits journal',
          status: 'missing',
          description:
            'List every double-entry line, and filter to corrections of closed periods',
          docs: 'revenue-recognition/reports/debits-and-credits',
        },
        {
          name: 'Receivables ageing',
          status: 'missing',
          description:
            'See unpaid invoice totals by how many days overdue, and open the invoices behind them',
          docs: 'revenue-recognition/reports/accounts-receivable-aging',
        },
        {
          name: 'Activity breakdown',
          status: 'missing',
          description:
            'Click a net change to see the transactions behind it, with trends, grouping and export',
          docs: 'revenue-recognition/reports/activity-breakdown',
        },
        {
          name: 'Audit a single object',
          status: 'missing',
          description:
            'Open the accounting entries of one customer, invoice, line or payment from its page',
          docs: 'revenue-recognition/reports/audit-numbers',
        },
        {
          name: 'Report downloads and filters',
          status: 'missing',
          description:
            'Download any statement as CSV, broken down by product, customer or invoice, and filtered',
          docs: 'revenue-recognition/reports',
        },
        {
          name: 'QuickBooks-format export',
          status: 'missing',
          description:
            'Download the journal as a CSV ready to import into QuickBooks Online',
          docs: 'revenue-recognition/reports/debits-and-credits',
        },
        {
          name: 'Prebuilt SQL report templates',
          status: 'missing',
          description:
            'Run or adapt ready-made queries for each statement in the hosted SQL tool',
          docs: 'revenue-recognition/reports/sigma-and-sdp',
        },
        {
          name: 'Recognition rules',
          status: 'missing',
          description:
            'Write ordered rules that defer, spread, exclude or reclassify revenue by product or customer',
          docs: 'revenue-recognition/rules',
        },
        {
          name: 'Chart of accounts mapping',
          status: 'missing',
          description:
            'Map the default accounts onto your own ledger accounts, one by one or by CSV upload',
          docs: 'revenue-recognition/chart-of-accounts',
        },
        {
          name: 'Accounting periods and closing',
          status: 'missing',
          description:
            'Use calendar months or a 4-4-5 calendar, close the books, and reopen past periods',
          docs: 'revenue-recognition/revenue-settings/accounting-period-control',
        },
        {
          name: 'Recognition settings',
          status: 'missing',
          description:
            'Set how finely revenue is spread, the functional currency, and how discounts and refunds book',
          docs: 'revenue-recognition/revenue-settings',
        },
        {
          name: 'Data import',
          status: 'missing',
          description:
            'Upload CSVs to add outside transactions, change service periods or add journal entries',
          docs: 'revenue-recognition/data-import',
        },
        {
          name: 'App store connectors',
          status: 'missing',
          description:
            'Bring in Apple App Store and Google Play subscription sales each day for recognition',
          docs: 'revenue-recognition/data-import/apple-app-store',
        },
        {
          name: 'Standalone selling prices',
          status: 'missing',
          description:
            "Define bundles and share a bundle's price among its parts by amount or percentage",
          docs: 'revenue-recognition/standalone-selling-price',
        },
        {
          name: 'Transaction overrides',
          status: 'missing',
          description:
            'Change the recognition period of a single invoice or charge, or leave it out',
          docs: 'revenue-recognition/overrides',
        },
        {
          name: 'Activity log',
          status: 'missing',
          description:
            'See who changed settings, rules, mappings or imports and when, with filters and CSV export',
          docs: 'revenue-recognition/activity-logs',
        },
        {
          name: 'Accountant role',
          status: 'missing',
          description:
            'Invite an accountant who can edit recognition settings and only view everything else',
          docs: 'revenue-recognition/invite-accountant',
        },
        {
          name: 'Platform fee revenue',
          status: 'missing',
          description:
            'Recognise the application fees a platform earns on destination charges',
          docs: 'revenue-recognition/connect',
        },
        {
          name: 'Data freshness indicator',
          status: 'missing',
          description:
            'See how current the reports are; new activity shows up after a few hours',
          docs: 'revenue-recognition/data-freshness',
        },
        {
          name: 'Reconcile to the balance report',
          status: 'missing',
          description:
            'Follow a set procedure to tie recognised cash and fees to the balance summary report',
          docs: 'revenue-recognition/data-reconciliation',
        },
      ],
    },
  ],
};
