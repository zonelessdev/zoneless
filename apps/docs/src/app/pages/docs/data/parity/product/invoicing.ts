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
          id: 'invoicing.invoice-editor.create-an-invoice-in-the-editor',
          name: 'Create an invoice in the editor',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Build a one-off invoice for a customer on one screen and send it, with no code',
          note: '"Create invoice" is a disabled button; invoices come from subscriptions or the API',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.automatic-draft-saving',
          name: 'Automatic draft saving',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Walk away from a half-built invoice and find it kept as a draft',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.pick-or-add-a-customer-inline',
          name: 'Pick or add a customer inline',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Choose an existing customer, or add a new one, without leaving the invoice',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.edit-customer-details-from-the-editor',
          name: 'Edit customer details from the editor',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            "Open the customer's record from the invoice to fix billing details before sending",
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.invoice-editor.invoice-currency-choice',
          name: 'Invoice currency choice',
          status: 'not_applicable',
          description: 'Pick the currency an invoice is issued in',
          note: 'Every invoice is in USDC',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.one-time-line-item',
          name: 'One-time line item',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Add an ad hoc line with its own description, quantity and price',
          note: 'The API has invoice items; the dashboard has no editor',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.add-a-catalogue-product-as-a-line',
          name: 'Add a catalogue product as a line',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Use a saved product and price as a line, or create a product while editing',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.per-item-tax-rate',
          name: 'Per-item tax rate',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description: 'Attach one or more manual tax rates to a single line',
          docs: 'invoicing/taxes/tax-rates',
        },
        {
          id: 'invoicing.invoice-editor.per-item-coupon',
          name: 'Per-item coupon',
          status: 'missing',
          needs: ['discounts', 'invoice-editor'],
          description: 'Discount a single line with a coupon',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.per-item-supply-date',
          name: 'Per-item supply date',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            "Show when a line's goods or services were supplied, if not on the invoice date",
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.invoice-wide-default-tax-rate',
          name: 'Invoice-wide default tax rate',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            "Set one tax rate for every line, which a line's own rate can override",
          docs: 'invoicing/taxes/tax-rates',
        },
        {
          id: 'invoicing.invoice-editor.inclusive-or-exclusive-tax-per-one-off-line',
          name: 'Inclusive or exclusive tax per one-off line',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            "Say whether an ad hoc line's price already includes tax",
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.invoice-editor.collect-tax-automatically-toggle',
          name: 'Collect tax automatically toggle',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            "Switch on calculated tax for an invoice, with a warning when the customer's address is too thin",
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.invoice-editor.net-or-gross-line-prices-per-invoice',
          name: 'Net or gross line prices per invoice',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            'Choose whether an invoice shows line prices with or without the tax they include',
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.invoice-editor.memo',
          name: 'Memo',
          status: 'partial',
          needs: ['invoice-editor'],
          description:
            "Write a note to the customer on the invoice, and change it later from the invoice's page",
          note: 'The invoice page shows the memo; it can only be written through the API',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.footer-on-one-invoice',
          name: 'Footer on one invoice',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
          description: 'Replace the default footer text on a single draft',
          note: 'The API stores a footer; nothing shows it',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-editor.custom-fields-on-one-invoice',
          name: 'Custom fields on one invoice',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
          description:
            'Add up to four labelled values, such as a purchase order number, to the header',
          note: 'The API stores custom fields; nothing shows them',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-editor.pdf-page-size-per-invoice',
          name: 'PDF page size per invoice',
          status: 'missing',
          needs: ['pdf', 'invoice-editor'],
          description:
            "Pick A4 or Letter for one invoice's PDF, even after it is finalised",
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-editor.choose-which-of-your-tax-ids-appear',
          name: 'Choose which of your tax IDs appear',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            "Tick which of the business's own tax IDs are printed on an invoice",
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          id: 'invoicing.invoice-editor.apply-a-template-to-the-invoice',
          name: 'Apply a template to the invoice',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Pick a saved template for a new or draft invoice',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          id: 'invoicing.invoice-editor.customer-language-while-invoicing',
          name: 'Customer language while invoicing',
          status: 'missing',
          needs: ['localisation', 'invoice-editor'],
          description:
            "Set the customer's preferred language as part of making the invoice",
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-editor.delivery-charge-the-saved-payment-method',
          name: 'Delivery: charge the saved payment method',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Finalise the invoice and take payment at once from the method on file, with no email',
          note: "Only a subscription's invoices are charged this way, and not from an editor",
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.delivery-get-a-link-to-send-yourself',
          name: 'Delivery: get a link to send yourself',
          status: 'missing',
          needs: ['hosted-invoice', 'invoice-editor'],
          description:
            'Finalise the invoice and get a payment page link to share however you like',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.delivery-email-with-a-payment-link',
          name: 'Delivery: email with a payment link',
          status: 'missing',
          needs: ['email', 'hosted-invoice', 'pdf'],
          description:
            'Have the customer emailed a link to pay, with the invoice PDF attached',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.delivery-email-the-pdf-only',
          name: 'Delivery: email the PDF only',
          status: 'missing',
          needs: ['email', 'pdf'],
          description:
            'Have the customer emailed just the invoice PDF, with no link to pay online',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.per-invoice-payment-methods',
          name: 'Per-invoice payment methods',
          status: 'not_applicable',
          description:
            'Switch individual payment methods on or off for one invoice',
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.invoice-editor.review-step-before-sending',
          name: 'Review step before sending',
          status: 'missing',
          needs: ['invoice-editor', 'email'],
          description:
            'Check the finished invoice, add more email recipients, or go back to editing',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-editor.finalise-only-or-finalise-and-send',
          name: 'Finalise only, or finalise and send',
          status: 'missing',
          needs: ['invoice-editor', 'email'],
          description: 'Choose whether finalising an invoice also emails it',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          id: 'invoicing.invoice-editor.schedule-the-send-date',
          name: 'Schedule the send date',
          status: 'missing',
          needs: ['invoice-editor', 'email'],
          description:
            'Pick a future date for the invoice to finalise and be emailed',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          id: 'invoicing.invoice-editor.schedule-the-charge-date',
          name: 'Schedule the charge date',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Pick a future date for an auto-charge invoice to finalise and take payment',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          id: 'invoicing.invoice-editor.schedule-finalisation-only',
          name: 'Schedule finalisation only',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Pick a date, up to five years out, for the invoice to finalise without being sent',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          id: 'invoicing.invoice-editor.edit-or-unschedule-a-scheduled-invoice',
          name: 'Edit or unschedule a scheduled invoice',
          status: 'missing',
          needs: ['invoice-editor'],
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
          id: 'invoicing.invoice-list.invoices-page',
          name: 'Invoices page',
          status: 'supported',
          description: 'See every invoice with its status and open any of them',
          note: 'Invoices page lists total, status, number, customer and date, ten to a page',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.status-tabs-and-filter-chips',
          name: 'Status tabs and filter chips',
          status: 'partial',
          needs: ['search-filters'],
          description: 'Narrow the list by status or by other properties',
          note: 'Pills for All, Draft, Open and Paid; none for void, uncollectible or past due, and no other filters',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.derived-status-badges',
          name: 'Derived status badges',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'See badges such as Past due, Retrying or Scheduled on open invoices, each with an explanation',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.edit-columns',
          name: 'Edit columns',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Choose which columns the list shows',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.amount-remaining-column',
          name: 'Amount remaining column',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Add a column for what is still owed on partly paid invoices',
          note: 'Amount remaining is on the invoice page, not in the list',
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.invoice-list.scheduled-finalisation-column-and-filter',
          name: 'Scheduled finalisation column and filter',
          status: 'missing',
          needs: ['search-filters', 'invoice-editor'],
          description:
            'Show, and filter by, the date an invoice is due to finalise',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          id: 'invoicing.invoice-list.export-invoices-to-csv',
          name: 'Export invoices to CSV',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Download all invoices, or the filtered ones, as a CSV file',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.export-invoice-tax-data',
          name: 'Export invoice tax data',
          status: 'missing',
          needs: ['reports-analytics', 'tax'],
          description: 'Download the tax figures of invoices for reporting',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.aggregate-analysis-with-sql',
          name: 'Aggregate analysis with SQL',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Query invoices in bulk with a hosted SQL tool',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.organisation-wide-invoice-list',
          name: 'Organisation-wide invoice list',
          status: 'missing',
          needs: ['team-access', 'search-filters'],
          description:
            'See invoices across every account of an organisation and filter by account',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.download-invoice-and-receipt-pdfs',
          name: 'Download invoice and receipt PDFs',
          status: 'missing',
          needs: ['pdf'],
          description:
            "Download an invoice's PDF from the dashboard and, once paid, its receipt or the original invoice",
          note: 'No PDF is made; invoice_pdf is always null',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-list.duplicate-an-invoice',
          name: 'Duplicate an invoice',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Copy an invoice into a new draft, to bill again or correct a mistake',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-list.delete-a-draft',
          name: 'Delete a draft',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Remove for good a draft that is not tied to a subscription',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.invoice-list.jump-to-the-customer',
          name: 'Jump to the customer',
          status: 'partial',
          needs: ['invoice-editor'],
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
          id: 'invoicing.invoice-details.invoice-details-page',
          name: 'Invoice details page',
          status: 'partial',
          needs: ['invoice-editor'],
          description:
            "See one invoice's lines, amounts, status and actions; a draft opens ready to edit",
          note: 'Shows lines, totals, payments, timeline and events; only metadata can change, and a draft has no edit form',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-details.add-an-internal-note',
          name: 'Add an internal note',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Leave a note on an invoice for the rest of the team',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.invoice-details.payment-page-link',
          name: 'Payment page link',
          status: 'missing',
          needs: ['hosted-invoice'],
          description:
            'Open or copy the link to the page where the customer pays',
          note: 'hosted_invoice_url is always null, so the link never shows',
          docs: 'invoicing/ach-direct-debit',
        },
        {
          id: 'invoicing.invoice-details.finalises-at-property',
          name: 'Finalises-at property',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'See when a scheduled invoice will finalise',
          docs: 'invoicing/scheduled-finalization',
        },
        {
          id: 'invoicing.invoice-details.payments-section',
          name: 'Payments section',
          status: 'partial',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'See each payment made against the invoice and manage how it is applied',
          note: 'Lists each payment with a link to it; payments cannot be applied, removed or moved',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.invoice-details.enabled-payment-methods-on-an-open-invoice',
          name: 'Enabled payment methods on an open invoice',
          status: 'not_applicable',
          description:
            'Change which payment methods a sent invoice accepts without revising it',
          note: 'USDC is the only method; the invoice page shows it, read-only',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-details.due-date-is-fixed-after-finalisation',
          name: 'Due date is fixed after finalisation',
          status: 'partial',
          needs: ['invoice-editor'],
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
          id: 'invoicing.status-changes.finalise-a-draft-by-hand',
          name: 'Finalise a draft by hand',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Move a draft to open, so it gets a number and can be paid',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/integration/workflow-transitions',
        },
        {
          id: 'invoicing.status-changes.charge-customer',
          name: 'Charge customer',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Try to collect an open invoice from its page, using a saved method',
          note: "API only, and only for a subscription's invoice",
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.status-changes.mark-as-paid-outside-the-platform',
          name: 'Mark as paid outside the platform',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Record that an open invoice was settled some other way',
          note: 'API only (paid_out_of_band); the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.status-changes.void',
          name: 'Void',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Cancel an open or uncollectible invoice while keeping it on record',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.status-changes.mark-uncollectible',
          name: 'Mark uncollectible',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Write an open invoice off as bad debt, keeping the amount for reporting',
          note: 'API only; the dashboard has no button for it',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.status-changes.recover-an-uncollectible-invoice',
          name: 'Recover an uncollectible invoice',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Move a written-off invoice to paid or void later on',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.status-changes.turn-automatic-reminders-or-collection-on-or-off',
          name: 'Turn automatic reminders or collection on or off',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic', 'email'],
          description:
            'Stop or resume the automatic emails, retries and status changes of one invoice',
          docs: 'invoicing/integration/automatic-advancement-collection',
        },
        {
          id: 'invoicing.status-changes.automatic-write-off-of-overdue-invoices',
          name: 'Automatic write-off of overdue invoices',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Have invoices marked uncollectible once 30, 60 or 90 days past due, or left past due',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.status-changes.stop-collection-when-an-invoice-goes-past-due',
          name: 'Stop collection when an invoice goes past due',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Choose that automatic collection ends when the due date passes',
          docs: 'invoicing/payment-methods',
        },
        {
          id: 'invoicing.status-changes.below-minimum-invoices-settle-to-the-balance',
          name: 'Below-minimum invoices settle to the balance',
          status: 'not_applicable',
          description:
            "An invoice too small to charge is marked paid and its amount carried on the customer's balance",
          note: 'A card rule: USDC has no minimum charge',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.status-changes.hold-after-creation-before-auto-finalising',
          name: 'Hold after creation before auto-finalising',
          status: 'missing',
          needs: ['billing-logic'],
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
          id: 'invoicing.hosted-invoice-page.private-payment-page-per-invoice',
          name: 'Private payment page per invoice',
          status: 'missing',
          needs: ['hosted-invoice'],
          description:
            'Give each invoice a secret link where it can be viewed and paid',
          note: 'No hosted invoice page; hosted_invoice_url is always null',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.view-details-and-live-status',
          name: 'View details and live status',
          status: 'missing',
          needs: ['hosted-invoice'],
          description:
            'Let the customer see lines, amounts, the current status and anything still owed',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.pay-online',
          name: 'Pay online',
          status: 'missing',
          needs: ['hosted-invoice'],
          description: 'Let the customer pay the invoice on the page',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.stablecoin-payment-option',
          name: 'Stablecoin payment option',
          status: 'missing',
          needs: ['hosted-invoice'],
          description: 'Offer a stablecoin as a way to pay a sent invoice',
          note: "A subscription's invoices are collected in USDC, but a sent invoice has no page to pay on",
          docs: 'invoicing/payment-methods',
        },
        {
          id: 'invoicing.hosted-invoice-page.download-the-invoice-pdf',
          name: 'Download the invoice PDF',
          status: 'missing',
          needs: ['pdf', 'hosted-invoice'],
          description: 'Let the customer download the invoice from the page',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.link-expiry',
          name: 'Link expiry',
          status: 'missing',
          needs: ['hosted-invoice'],
          description:
            'Expire a payment link some weeks after the due date, and never later than 120 days',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.expired-link-page',
          name: 'Expired-link page',
          status: 'missing',
          needs: ['hosted-invoice'],
          description:
            'Tell a customer the link has expired and show how to contact the business',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.self-service-link-recovery',
          name: 'Self-service link recovery',
          status: 'missing',
          needs: ['hosted-invoice', 'email'],
          description:
            'Let a recipient enter their email to be sent a fresh copy with working links',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.page-branding',
          name: 'Page branding',
          status: 'missing',
          needs: ['branding', 'hosted-invoice'],
          description: "Show the business's icon and brand colour on the page",
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.choice-among-allowed-payment-methods',
          name: 'Choice among allowed payment methods',
          status: 'not_applicable',
          description:
            'Show the customer the methods the invoice allows and let them pick',
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.cards-wallets-and-local-methods',
          name: 'Cards, wallets and local methods',
          status: 'not_applicable',
          description:
            'Accept about thirty card, wallet, debit, voucher and pay-later methods on invoices',
          note: 'Card and bank methods',
          docs: 'invoicing/payment-methods',
        },
        {
          id: 'invoicing.hosted-invoice-page.methods-limited-to-sent-invoices',
          name: 'Methods limited to sent invoices',
          status: 'not_applicable',
          description:
            'Some methods can pay only an invoice that is sent, not one charged automatically',
          note: 'One method, USDC, for every invoice',
          docs: 'invoicing/payment-methods',
        },
        {
          id: 'invoicing.hosted-invoice-page.customer-s-default-method-always-offered',
          name: "Customer's default method always offered",
          status: 'not_applicable',
          description:
            "Offer the customer's default payment method even when the invoice's settings leave it out",
          note: 'Saved cards and bank accounts only',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.save-payment-details-for-next-time',
          name: 'Save payment details for next time',
          status: 'not_applicable',
          description:
            'Set whether details entered on the page are saved: ask the customer, always, or never',
          note: 'Saved cards and bank accounts only',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.saved-methods-shown-on-return',
          name: 'Saved methods shown on return',
          status: 'not_applicable',
          description:
            'Show a returning customer the methods they saved before',
          note: 'Saved cards and bank accounts only',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.pay-in-local-currency',
          name: 'Pay in local currency',
          status: 'not_applicable',
          description:
            "Show and charge the invoice in the customer's own currency, worked out from where they are",
          note: 'Fiat currency conversion',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.authentication-handled-on-the-page',
          name: 'Authentication handled on the page',
          status: 'not_applicable',
          description:
            'Run a required card authentication step in a dialog on the page',
          note: 'Card authentication',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.hosted-invoice-page.bank-account-entry-and-verification',
          name: 'Bank account entry and verification',
          status: 'not_applicable',
          description:
            'Let the customer connect or verify a bank account and pay by debit',
          note: 'Bank debits only',
          docs: 'invoicing/ach-direct-debit',
        },
        {
          id: 'invoicing.hosted-invoice-page.voided-notice',
          name: 'Voided notice',
          status: 'missing',
          needs: ['hosted-invoice'],
          description:
            'Keep the page reachable after the invoice is voided, saying that it was',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.hosted-invoice-page.reflects-reopened-invoices',
          name: 'Reflects reopened invoices',
          status: 'missing',
          needs: ['hosted-invoice'],
          description: 'Show the new status when a paid invoice is reopened',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.hosted-invoice-page.instalment-schedule-and-payment-history',
          name: 'Instalment schedule and payment history',
          status: 'missing',
          needs: ['hosted-invoice', 'billing-logic'],
          description:
            "Show the customer a payment plan's instalments and what they have paid so far",
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.hosted-invoice-page.invoice-self-service-in-the-customer-portal',
          name: 'Invoice self-service in the customer portal',
          status: 'missing',
          needs: ['customer-portal'],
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
          id: 'invoicing.invoice-emails.finalised-invoice-email',
          name: 'Finalised-invoice email',
          status: 'missing',
          needs: ['email'],
          description:
            'Email an invoice to the customer when it finalises, under one account setting',
          note: 'Zoneless sends no email of any kind',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.invoice-emails.send-or-resend-by-hand',
          name: 'Send or resend by hand',
          status: 'missing',
          needs: ['email', 'invoice-editor'],
          description:
            'Send an invoice email on demand, after a preview of the payment page',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.reminder-schedule-for-one-off-invoices',
          name: 'Reminder schedule for one-off invoices',
          status: 'missing',
          needs: ['email'],
          description:
            'Add any number of reminders, each timed before, on or after the due date',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.invoice-emails.reminders-for-recurring-invoices',
          name: 'Reminders for recurring invoices',
          status: 'missing',
          needs: ['email'],
          description:
            'Remind customers about unpaid subscription invoices at times picked from a list',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.reminders-held-back-while-a-payment-is-processin',
          name: 'Reminders held back while a payment is processing',
          status: 'missing',
          needs: ['email'],
          description:
            'Skip a reminder when a payment on the invoice is already under way',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.invoice-emails.failed-payment-email',
          name: 'Failed-payment email',
          status: 'missing',
          needs: ['email', 'hosted-invoice'],
          description:
            'Email the customer a link to pay when an automatic payment fails',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.invoice-emails.authentication-required-email',
          name: 'Authentication-required email',
          status: 'not_applicable',
          description:
            'Email a link to a hosted page when a saved card needs the customer to authenticate',
          note: 'Card authentication',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.expiring-card-email',
          name: 'Expiring-card email',
          status: 'not_applicable',
          description:
            'Warn the customer that the card on file is about to expire',
          note: 'Cards only',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.credit-note-email',
          name: 'Credit note email',
          status: 'missing',
          needs: ['email', 'invoice-editor'],
          description: 'Email the customer when a credit note is issued',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.refund-email',
          name: 'Refund email',
          status: 'missing',
          needs: ['email'],
          description: 'Email the customer when a refund is issued',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.subscription-lifecycle-emails',
          name: 'Subscription lifecycle emails',
          status: 'missing',
          needs: ['email'],
          description:
            'Email the customer when a trial is about to end or a subscription is cancelled',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.where-email-links-lead',
          name: 'Where email links lead',
          status: 'missing',
          needs: ['email', 'customer-portal'],
          description:
            'Point the manage and update links in emails at the hosted portal or at your own URL',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.extra-to-and-cc-recipients',
          name: 'Extra To and CC recipients',
          status: 'missing',
          needs: ['email'],
          description:
            "Add more recipients for a customer's billing emails, pre-filled on invoices sent by hand",
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.custom-invoice-email-template',
          name: 'Custom invoice email template',
          status: 'missing',
          needs: ['email'],
          description:
            'Replace the stock invoice email with a template of your own',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.send-from-your-own-domain',
          name: 'Send from your own domain',
          status: 'missing',
          needs: ['custom-domains', 'email'],
          description:
            'Have invoicing emails come from a verified email domain of your own',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.turn-emails-off-and-send-your-own',
          name: 'Turn emails off and send your own',
          status: 'partial',
          needs: ['email'],
          description:
            'Switch the built-in invoice emails off and send your own from webhook events',
          note: 'Zoneless sends no email, and invoice webhook events let you send your own; there is no switch',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.email-log',
          name: 'Email log',
          status: 'missing',
          needs: ['email'],
          description:
            'See the emails sent to a customer over the last 60 days',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-emails.localised-emails',
          name: 'Localised emails',
          status: 'missing',
          needs: ['email', 'localisation'],
          description:
            "Send invoice emails in the customer's preferred language",
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-emails.default-email-language',
          name: 'Default email language',
          status: 'missing',
          needs: ['email', 'localisation'],
          description:
            'Choose the language of customer emails when the customer has none set',
        },
        {
          id: 'invoicing.invoice-emails.memo-in-the-email',
          name: 'Memo in the email',
          status: 'missing',
          needs: ['email'],
          description: "Carry the invoice's memo into the invoice email",
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-emails.instalment-reminders',
          name: 'Instalment reminders',
          status: 'missing',
          needs: ['email', 'billing-logic'],
          description:
            'Apply the reminder schedule to the due date of each instalment of a payment plan',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.invoice-emails.no-email-for-auto-charged-invoices',
          name: 'No email for auto-charged invoices',
          status: 'partial',
          needs: ['email'],
          description:
            'An invoice that is charged automatically is not emailed, though a receipt may follow',
          note: 'True by default: no invoice is emailed. No receipt follows either',
          docs: 'invoicing/automatic-charging',
        },
        {
          id: 'invoicing.invoice-emails.no-notice-on-reopening',
          name: 'No notice on reopening',
          status: 'missing',
          needs: ['email'],
          description:
            'Reopen a paid invoice without the customer being emailed',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.invoice-emails.paid-invoices-sent-without-payment-reference',
          name: 'Paid invoices sent without payment reference',
          status: 'missing',
          needs: ['email'],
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
          id: 'invoicing.invoice-pdf.generated-invoice-pdf',
          name: 'Generated invoice PDF',
          status: 'missing',
          needs: ['pdf'],
          description:
            'Get a PDF of every finalised invoice, with a link to download it',
          note: 'No PDF is made; invoice_pdf is always null',
          docs: 'invoicing/integration/workflow-transitions',
        },
        {
          id: 'invoicing.invoice-pdf.pdf-is-a-snapshot-of-what-was-owed',
          name: 'PDF is a snapshot of what was owed',
          status: 'missing',
          needs: ['pdf'],
          description:
            'The PDF shows the amount due and due date, never paid status or a remaining balance',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.invoice-pdf.billing-address',
          name: 'Billing address',
          status: 'missing',
          needs: ['pdf'],
          description:
            "Print the customer's billing address, or the shipping address when there is none",
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-pdf.shipping-details',
          name: 'Shipping details',
          status: 'missing',
          needs: ['pdf'],
          description:
            'Print shipping details from the invoice, or from the customer when the invoice has none',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-pdf.localised-pdf',
          name: 'Localised PDF',
          status: 'missing',
          needs: ['pdf', 'localisation'],
          description:
            "Produce the invoice PDF in the customer's preferred language, out of about 40",
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-pdf.default-page-size-by-locale',
          name: 'Default page size by locale',
          status: 'missing',
          needs: ['pdf', 'localisation'],
          description:
            'Use A4 for customers with a Japanese locale and Letter for others, unless set otherwise',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-pdf.tax-shown-in-the-filing-currency',
          name: 'Tax shown in the filing currency',
          status: 'missing',
          needs: ['tax', 'pdf'],
          description:
            "Show tax in the invoice's currency and in the tax authority's currency when they differ",
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.invoice-pdf.instalment-labels',
          name: 'Instalment labels',
          status: 'missing',
          needs: ['pdf', 'hosted-invoice', 'billing-logic'],
          description:
            'Print each instalment\'s label, such as "Deposit", on the PDF and the payment page',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.invoice-pdf.bank-transfer-instructions',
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
          id: 'invoicing.receipts.itemised-receipt',
          name: 'Itemised receipt',
          status: 'missing',
          needs: ['pdf', 'email'],
          description:
            'Produce a receipt for a paid invoice with its lines, discounts, tax, amount paid and date',
          note: 'No receipt page, PDF or email; receipt_url is always null',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.receipts.automatic-receipt-email',
          name: 'Automatic receipt email',
          status: 'missing',
          needs: ['email'],
          description:
            'Email the receipt when an invoice is paid, if the customer has an email address',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.receipts.send-receipt-by-hand',
          name: 'Send receipt by hand',
          status: 'missing',
          needs: ['email', 'invoice-editor'],
          description: "Send a receipt from the invoice's page",
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.receipts.receipt-download-on-the-payment-page',
          name: 'Receipt download on the payment page',
          status: 'missing',
          needs: ['pdf', 'hosted-invoice'],
          description: 'Let the customer download a receipt after paying',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.receipts.receipt-email-carries-both-pdfs',
          name: 'Receipt email carries both PDFs',
          status: 'missing',
          needs: ['pdf', 'email'],
          description:
            'Attach the original invoice and the receipt to the receipt email of an auto-charged invoice',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.receipts.turn-off-successful-payment-emails',
          name: 'Turn off successful-payment emails',
          status: 'missing',
          needs: ['email'],
          description: 'Stop receipt emails for the whole account',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.receipts.localised-receipts',
          name: 'Localised receipts',
          status: 'missing',
          needs: ['localisation', 'email', 'pdf'],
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
          id: 'invoicing.automatic-collection.automatic-charging-of-a-saved-method',
          name: 'Automatic charging of a saved method',
          status: 'partial',
          needs: ['billing-logic'],
          description: 'Have payment attempted as soon as an invoice finalises',
          note: "A subscription's invoices are collected from the wallet the buyer approved; other invoices cannot be",
          docs: 'invoicing/automatic-charging',
        },
        {
          id: 'invoicing.automatic-collection.automatic-advancement-by-default',
          name: 'Automatic advancement by default',
          status: 'partial',
          needs: ['email', 'billing-logic'],
          description:
            'Invoices move through finalising, emailing, reminding and retrying with nobody stepping in',
          note: 'Subscription invoices are made, finalised, collected and retried unaided; no emails or reminders',
          docs: 'invoicing/integration/automatic-advancement-collection',
        },
        {
          id: 'invoicing.automatic-collection.retry-policy',
          name: 'Retry policy',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            'Set how many times a failed automatic payment is retried, and over how long',
          note: 'A failed subscription invoice gets up to four attempts on a fixed schedule; there are no settings',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.automatic-collection.custom-retry-schedule',
          name: 'Custom retry schedule',
          status: 'missing',
          needs: ['billing-logic'],
          description: 'Turn smart retries off and write fixed retry rules',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.automatic-collection.retry-policies-per-customer-segment',
          name: 'Retry policies per customer segment',
          status: 'missing',
          needs: ['automation', 'billing-logic'],
          description:
            'Give different groups of customers different retry rules through automations',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.automatic-collection.invoice-status-after-retries-run-out',
          name: 'Invoice status after retries run out',
          status: 'partial',
          needs: ['billing-logic'],
          description:
            'Choose what becomes of an invoice once every retry has failed',
          note: 'Always marked uncollectible, and its subscription unpaid; there is no setting',
        },
        {
          id: 'invoicing.automatic-collection.minimum-amount-before-collection',
          name: 'Minimum amount before collection',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Set a minimum an invoice must reach before it is collected',
        },
        {
          id: 'invoicing.automatic-collection.smart-retries',
          name: 'Smart retries',
          status: 'not_applicable',
          description:
            'Retry failed automatic payments at the times a model predicts will work',
          note: 'Built on card and bank decline patterns',
          docs: 'invoicing/automatic-collection',
        },
        {
          id: 'invoicing.automatic-collection.add-a-payment-method-to-a-customer',
          name: 'Add a payment method to a customer',
          status: 'not_applicable',
          description:
            "Store a card or bank account on the customer's page and pick the default",
          note: 'Cards and bank accounts only',
          docs: 'invoicing/automatic-charging',
        },
        {
          id: 'invoicing.automatic-collection.pre-collected-bank-account',
          name: 'Pre-collected bank account',
          status: 'not_applicable',
          description:
            "Add and verify a customer's bank account, then charge invoices to it",
          note: 'Bank accounts only',
          docs: 'invoicing/ach-direct-debit',
        },
        {
          id: 'invoicing.automatic-collection.finalisation-blocked-without-a-usable-method',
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
          id: 'invoicing.invoice-revisions.revise-a-finalised-invoice',
          name: 'Revise a finalised invoice',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Change an open or uncollectible invoice through a draft copy that replaces the original',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.what-can-change-in-a-revision',
          name: 'What can change in a revision',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Change the description, lines, discounts, taxes and contact details, but not the customer',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.choose-whether-to-notify-the-customer',
          name: 'Choose whether to notify the customer',
          status: 'missing',
          needs: ['invoice-editor', 'email'],
          description:
            'Decide at the review step whether the revised invoice is emailed',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.change-the-recipient-s-email-in-a-revision',
          name: "Change the recipient's email in a revision",
          status: 'missing',
          needs: ['invoice-editor', 'email'],
          description:
            "Correct the customer's email while revising, and see where the earlier version was sent",
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.switch-a-revision-to-automatic-charging',
          name: 'Switch a revision to automatic charging',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Change the invoice to charge the saved method, after confirming that the customer knows',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.resume-an-unfinished-revision',
          name: 'Resume an unfinished revision',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Return to a saved revision draft, or throw it away and start again',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.revision-history-and-timeline',
          name: 'Revision history and timeline',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'See every version of a revised invoice on a timeline and open any of them',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.revised-invoice-email',
          name: 'Revised-invoice email',
          status: 'missing',
          needs: ['email', 'invoice-editor'],
          description:
            'Email the customer that the invoice was updated, naming the old invoice number',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.older-versions-on-the-payment-page',
          name: 'Older versions on the payment page',
          status: 'missing',
          needs: ['hosted-invoice', 'invoice-editor', 'pdf'],
          description:
            'Let the customer see earlier versions of the invoice and download their PDFs',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.old-links-redirect-to-the-latest-version',
          name: 'Old links redirect to the latest version',
          status: 'missing',
          needs: ['hosted-invoice', 'invoice-editor'],
          description:
            "Take a customer who clicks pay in an old email to the current invoice's page",
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.revise-subscription-invoices',
          name: 'Revise subscription invoices',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Revise an open or uncollectible subscription invoice that is sent for payment',
          docs: 'invoicing/invoice-edits',
        },
        {
          id: 'invoicing.invoice-revisions.add-automatic-tax-to-an-existing-invoice',
          name: 'Add automatic tax to an existing invoice',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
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
          id: 'invoicing.credit-notes.issue-a-credit-note',
          name: 'Issue a credit note',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Lower what is owed on an open or paid invoice from its page, without voiding it',
          note: 'No credit notes, in the API or the dashboard; the payment of an invoice can be refunded',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.reason',
          name: 'Reason',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Record why the credit was given',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.credit-by-quantity',
          name: 'Credit by quantity',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Credit some units of a line at its unit price',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.credit-by-amount',
          name: 'Credit by amount',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Credit a fixed amount against a line',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.custom-credit-line',
          name: 'Custom credit line',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Add a free-form credit line that is not tied to any line of the invoice',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.tax-on-credited-items',
          name: 'Tax on credited items',
          status: 'missing',
          needs: ['invoice-editor', 'tax'],
          description:
            'Choose the tax rate that applies to the credited amount',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.paid-invoice-refund-the-payment',
          name: 'Paid invoice: refund the payment',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Send the credited amount back the way the customer paid',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.paid-invoice-credit-the-balance',
          name: 'Paid invoice: credit the balance',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            "Put the credited amount on the customer's balance for later invoices",
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.paid-invoice-record-an-outside-refund',
          name: 'Paid invoice: record an outside refund',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Record that the money was returned some other way',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.open-invoice-lower-the-amount-due',
          name: 'Open invoice: lower the amount due',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Reduce what an unpaid invoice asks for; at zero it is marked paid',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.blocked-while-a-payment-is-pending',
          name: 'Blocked while a payment is pending',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'An open invoice with a payment under way cannot be credited',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.void-a-credit-note',
          name: 'Void a credit note',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Reverse a credit note on an open invoice, putting back the amount due',
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.credit-negative-lines',
          name: 'Credit negative lines',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            "Credit a negative line, as long as the note's total stays positive",
          docs: 'invoicing/dashboard/credit-notes',
        },
        {
          id: 'invoicing.credit-notes.credit-note-pdf',
          name: 'Credit note PDF',
          status: 'missing',
          needs: ['pdf', 'invoice-editor'],
          description:
            "Produce a credit note document with both parties' tax IDs, in the customer's language",
          docs: 'invoicing/customer/tax-ids',
        },
        {
          id: 'invoicing.credit-notes.credit-notes-on-partly-paid-invoices',
          name: 'Credit notes on partly paid invoices',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'A credit first lowers what is still owed; any excess goes to a refund or the balance',
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.credit-notes.uncollectible-invoices',
          name: 'Uncollectible invoices',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Credit an uncollectible invoice, which only the API offers',
          docs: 'invoicing/overview',
        },
        {
          id: 'invoicing.credit-notes.tax-liability-follows-the-credit-note',
          name: 'Tax liability follows the credit note',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            'Reported tax goes down when a taxed invoice is credited, even if a linked refund fails',
          docs: 'tax/invoicing/refunds',
        },
        {
          id: 'invoicing.credit-notes.refunds-split-tax-proportionally',
          name: 'Refunds split tax proportionally',
          status: 'missing',
          needs: ['tax'],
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
          id: 'invoicing.partial-payments.let-customers-pay-part-of-an-invoice',
          name: 'Let customers pay part of an invoice',
          status: 'missing',
          needs: ['hosted-invoice', 'billing-logic'],
          description:
            'Switch on a setting so a customer can pay any amount towards an invoice on its payment page',
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.partial-payments.charge-part-of-an-invoice',
          name: 'Charge part of an invoice',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            "Charge the customer's saved method for any amount up to what is still owed",
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.partial-payments.partially-paid-status',
          name: 'Partially paid status',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor', 'customer-portal'],
          description:
            'Show an invoice as partly paid, with the amount remaining, in the dashboard and the portal',
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.partial-payments.actions-on-a-partly-paid-invoice',
          name: 'Actions on a partly paid invoice',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Resend it, credit the rest, or mark it paid or uncollectible; voiding and revising are blocked',
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.partial-payments.partial-payments-on-subscription-invoices',
          name: 'Partial payments on subscription invoices',
          status: 'missing',
          needs: ['billing-logic'],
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
          id: 'invoicing.payment-plans.split-an-invoice-into-instalments',
          name: 'Split an invoice into instalments',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Ask for an invoice in several payments instead of one; two equal monthly ones by default',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.instalment-frequency',
          name: 'Instalment frequency',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Space due dates weekly, fortnightly, monthly, every two or six months, or on chosen dates',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.up-to-50-instalments',
          name: 'Up to 50 instalments',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Add instalments, each with its own label, due date and amount',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.amounts-as-money-or-percentages',
          name: 'Amounts as money or percentages',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description:
            'Enter instalments as amounts or percentages, with the remainder spread automatically',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.split-total-evenly',
          name: 'Split total evenly',
          status: 'missing',
          needs: ['invoice-editor', 'billing-logic'],
          description: 'Reset the plan to equal instalments in one click',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.plan-must-sum-to-the-invoice',
          name: 'Plan must sum to the invoice',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'A plan whose instalments do not add up to the total cannot be saved or finalised',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.per-instalment-status',
          name: 'Per-instalment status',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Track each instalment as open, paid or past due, apart from the invoice's own status",
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.change-the-schedule-after-finalising',
          name: 'Change the schedule after finalising',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Alter the amounts and dates of an open invoice's plan, which only the API offers",
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.no-automatic-charging',
          name: 'No automatic charging',
          status: 'missing',
          needs: ['billing-logic', 'hosted-invoice'],
          description:
            'The customer comes back to pay each instalment; plans cannot be charged automatically',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.payment-plans.notice-before-an-instalment-is-due',
          name: 'Notice before an instalment is due',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Have a webhook event sent a set time before an instalment falls due',
        },
      ],
    },
    {
      name: 'Payment application',
      features: [
        {
          id: 'invoicing.payment-application.apply-an-existing-payment-to-an-invoice',
          name: 'Apply an existing payment to an invoice',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Attach a standalone payment from the same customer to an open invoice by its ID',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.payment-application.unapply-a-payment-to-reopen-a-paid-invoice',
          name: 'Unapply a payment to reopen a paid invoice',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Detach a payment from an invoice, which returns the invoice to open',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.payment-application.move-a-payment-to-another-invoice',
          name: 'Move a payment to another invoice',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            'Detach a payment and apply it to a different open invoice in one step',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.payment-application.whole-payments-only',
          name: 'Whole payments only',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'A payment applies in full to one invoice and cannot be split across several',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.payment-application.collection-stays-off-after-reopening',
          name: 'Collection stays off after reopening',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Reminders and retries stay off on a reopened invoice until switched back on',
          docs: 'invoicing/apply-payments',
        },
        {
          id: 'invoicing.payment-application.find-unapplied-payments',
          name: 'Find unapplied payments',
          status: 'missing',
          needs: ['reports-analytics'],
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
          id: 'invoicing.customer-credit-balance.adjust-the-balance-by-hand',
          name: 'Adjust the balance by hand',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description:
            "Add a credit or debit to a customer's balance, with an amount and an internal note",
          docs: 'invoicing/customer/balance',
        },
        {
          id: 'invoicing.customer-credit-balance.applied-to-the-next-invoice-automatically',
          name: 'Applied to the next invoice automatically',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "A customer's balance offsets their next finalised invoice in the same currency",
          note: 'A customer has a balance field, but invoices do not draw on it',
          docs: 'invoicing/customer/balance',
        },
        {
          id: 'invoicing.customer-credit-balance.balance-and-history-on-the-customer-page',
          name: 'Balance and history on the customer page',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description:
            'See the current balance and every adjustment made to it',
          note: 'The customer page has the section, but it is always empty',
          docs: 'invoicing/customer/balance',
        },
        {
          id: 'invoicing.customer-credit-balance.immutable-ledger',
          name: 'Immutable ledger',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'An adjustment is undone only by an opposite one; entries cannot be edited or deleted',
          docs: 'invoicing/customer/balance',
        },
        {
          id: 'invoicing.customer-credit-balance.overpayments-credited',
          name: 'Overpayments credited',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Anything paid beyond the invoice total goes onto the customer's balance",
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.customer-credit-balance.maximum-credit-per-invoice',
          name: 'Maximum credit per invoice',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            "Cap how much of a customer's balance one invoice may use",
        },
        {
          id: 'invoicing.customer-credit-balance.per-currency-balances',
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
          id: 'invoicing.pending-invoice-items.view-pending-items-on-a-customer',
          name: 'View pending items on a customer',
          status: 'missing',
          needs: ['invoice-editor', 'dashboard-crud'],
          description:
            'See charges queued for a customer that are not on an invoice yet',
          note: 'The customer page has the section, but it is always empty',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.pending-invoice-items.add-a-pending-item',
          name: 'Add a pending item',
          status: 'missing',
          needs: ['invoice-editor', 'dashboard-crud'],
          description: 'Queue a charge on the customer for their next invoice',
          note: 'API only (invoice items); the dashboard has no button for it',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.pending-invoice-items.invoice-now',
          name: 'Invoice now',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Turn every pending item into an invoice at once, to charge or to email',
          docs: 'invoicing/dashboard/manage-invoices',
        },
        {
          id: 'invoicing.pending-invoice-items.250-item-cap-per-invoice',
          name: '250-item cap per invoice',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'At most 250 pending items go onto one invoice; the rest wait for the next',
          docs: 'invoicing/multi-currency-customers',
        },
        {
          id: 'invoicing.pending-invoice-items.choose-how-new-items-are-billed',
          name: 'Choose how new items are billed',
          status: 'missing',
          needs: ['billing-logic', 'invoice-editor'],
          description:
            "Set whether new invoice items wait for the customer's next invoice",
        },
      ],
    },
    {
      name: 'Scheduled payments',
      features: [
        {
          id: 'invoicing.scheduled-payments.enable-customer-scheduled-payments',
          name: 'Enable customer-scheduled payments',
          status: 'missing',
          needs: ['hosted-invoice', 'billing-logic'],
          description:
            'Switch on, for every invoice, the option for customers to schedule a payment',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          id: 'invoicing.scheduled-payments.customer-picks-a-future-payment-date',
          name: 'Customer picks a future payment date',
          status: 'missing',
          needs: ['hosted-invoice', 'billing-logic'],
          description:
            'Let the customer pay now or pick a date up to 60 days ahead on a calendar',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          id: 'invoicing.scheduled-payments.edit-or-cancel-a-scheduled-payment',
          name: 'Edit or cancel a scheduled payment',
          status: 'missing',
          needs: ['hosted-invoice', 'billing-logic'],
          description:
            'Let the customer change the date or method, or cancel, before the payment runs',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          id: 'invoicing.scheduled-payments.scheduled-tab-and-badge',
          name: 'Scheduled tab and badge',
          status: 'missing',
          needs: ['search-filters', 'hosted-invoice'],
          description:
            'Find invoices with a customer-scheduled payment under a Scheduled filter, with the dates',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          id: 'invoicing.scheduled-payments.scheduling-emails',
          name: 'Scheduling emails',
          status: 'missing',
          needs: ['email', 'hosted-invoice'],
          description:
            'Email the customer when a payment is scheduled, and again three days before it runs',
          docs: 'invoicing/hosted-invoice-page/scheduled-payments',
        },
        {
          id: 'invoicing.scheduled-payments.arrival-estimate-and-late-warning',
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
          id: 'invoicing.invoice-settings.default-memo',
          name: 'Default memo',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Set a note that every new invoice starts with',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-settings.default-footer',
          name: 'Default footer',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Set footer text, such as a company registration number, for every new invoice',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-settings.default-line-price-display',
          name: 'Default line price display',
          status: 'missing',
          needs: ['pdf', 'tax'],
          description:
            'Choose for the whole account whether PDFs show line prices with or without included tax',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-settings.default-payment-terms',
          name: 'Default payment terms',
          status: 'missing',
          needs: ['invoice-editor'],
          description: 'Set how many days after sending an invoice falls due',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-settings.payment-link-in-invoice-emails-and-pdfs',
          name: 'Payment link in invoice emails and PDFs',
          status: 'missing',
          needs: ['hosted-invoice', 'email', 'pdf'],
          description:
            'Choose whether invoice emails and PDF footers carry a link to the online payment page',
          docs: 'invoicing/hosted-invoice-page',
        },
        {
          id: 'invoicing.invoice-settings.custom-fields-inherited-from-the-customer',
          name: 'Custom fields inherited from the customer',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Keep custom fields on a customer so each of their draft invoices starts with them',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-settings.attach-pdfs-to-emails',
          name: 'Attach PDFs to emails',
          status: 'missing',
          needs: ['pdf', 'email'],
          description:
            'Decide whether invoice and receipt emails carry PDF attachments',
          docs: 'invoicing/send-email',
        },
        {
          id: 'invoicing.invoice-settings.choose-an-invoicing-plan',
          name: 'Choose an invoicing plan',
          status: 'missing',
          description:
            'Pick the invoicing tier for the account, which decides the features it can use',
          note: 'Zoneless has no plans or tiers; nothing is held back by one',
          docs: 'invoicing/lite',
        },
        {
          id: 'invoicing.invoice-settings.default-payment-methods-for-invoices',
          name: 'Default payment methods for invoices',
          status: 'not_applicable',
          description:
            'Choose which payment methods new invoices accept by default',
          note: 'USDC on Solana is the only payment method',
          docs: 'invoicing/payment-methods',
        },
        {
          id: 'invoicing.invoice-settings.connected-accounts-payment-method-configuration',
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
          id: 'invoicing.invoice-numbering.customer-level-numbering',
          name: 'Customer-level numbering',
          status: 'partial',
          needs: ['invoice-editor'],
          description:
            'Number invoices in a separate sequence for each customer, so totals are not given away',
          note: 'Invoices are always numbered per customer, a prefix then a sequence; no setting chooses it',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-numbering.account-level-numbering',
          name: 'Account-level numbering',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Number invoices in one unbroken sequence across the account, as some tax rules require',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-numbering.customer-prefix',
          name: 'Customer prefix',
          status: 'missing',
          needs: ['invoice-editor', 'dashboard-crud'],
          description:
            'Give a customer their own prefix, of 1 to 12 characters, for invoice numbers',
          note: 'API only (invoice_prefix); the customer form has no field for it',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-numbering.account-prefix',
          name: 'Account prefix',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Replace the assigned account-wide prefix with one that names the business',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-numbering.next-invoice-number',
          name: 'Next invoice number',
          status: 'missing',
          needs: ['invoice-editor', 'dashboard-crud'],
          description:
            'Set the next number in the sequence, to carry on from an earlier system',
          note: 'API only (next_invoice_sequence); the customer page shows a dash',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-numbering.separate-sequence-per-connected-account',
          name: 'Separate sequence per connected account',
          status: 'missing',
          needs: ['invoice-editor', 'connect-seller'],
          description:
            'Give each connected account that is merchant of record its own sequence',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.invoice-numbering.scheme-changes-apply-forward-only',
          name: 'Scheme changes apply forward only',
          status: 'missing',
          needs: ['invoice-editor'],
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
          id: 'invoicing.branding.icon',
          name: 'Icon',
          status: 'partial',
          needs: ['branding'],
          description:
            'Upload a square icon that appears on emails, the payment page and PDFs',
          note: 'Settings takes one logo URL, shown on checkout and onboarding; no upload, and nothing for invoices shows it',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.logo',
          name: 'Logo',
          status: 'missing',
          needs: ['branding', 'pdf'],
          description:
            'Upload a wider logo that invoice PDFs use in place of the icon',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.prefer-logo-over-icon',
          name: 'Prefer logo over icon',
          status: 'missing',
          needs: ['branding'],
          description:
            'Choose that the logo is used where either it or the icon would fit',
        },
        {
          id: 'invoicing.branding.brand-colour',
          name: 'Brand colour',
          status: 'missing',
          needs: ['branding'],
          description:
            'Set the colour used on receipts, invoices, emails and the payment page',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.accent-colour',
          name: 'Accent colour',
          status: 'missing',
          needs: ['branding'],
          description: 'Set the background colour of emails and hosted pages',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.branding-preview',
          name: 'Branding preview',
          status: 'missing',
          needs: ['branding'],
          description:
            'Preview receipts, hosted invoices and PDFs with the current brand settings',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.send-a-test-receipt',
          name: 'Send a test receipt',
          status: 'missing',
          needs: ['email', 'branding'],
          description:
            'Email yourself a sample receipt from the branding settings',
          docs: 'invoicing/dashboard',
        },
        {
          id: 'invoicing.branding.public-support-details',
          name: 'Public support details',
          status: 'missing',
          needs: ['branding'],
          description:
            'Publish a support email, website, phone number and address on invoices, PDFs and emails',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.support-address-fallback',
          name: 'Support address fallback',
          status: 'missing',
          needs: ['branding'],
          description:
            'The business address is printed when there is no separate support address',
          docs: 'invoicing/customize',
        },
        {
          id: 'invoicing.branding.business-name-frozen-at-finalisation',
          name: 'Business name frozen at finalisation',
          status: 'missing',
          needs: ['branding'],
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
          id: 'invoicing.invoice-templates.create-a-template',
          name: 'Create a template',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Save a named set of memo, footer and custom fields to use on many invoices',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          id: 'invoicing.invoice-templates.preview-a-template-against-a-real-invoice',
          name: 'Preview a template against a real invoice',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
          description:
            "Enter an invoice's ID to see how the template would lay it out",
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          id: 'invoicing.invoice-templates.apply-a-template-to-a-subscription',
          name: 'Apply a template to a subscription',
          status: 'missing',
          needs: ['invoice-editor', 'subscription-editor'],
          description: 'Make every invoice of a subscription use a template',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          id: 'invoicing.invoice-templates.attach-a-template-to-a-customer',
          name: 'Attach a template to a customer',
          status: 'missing',
          needs: ['invoice-editor', 'dashboard-crud'],
          description: 'Make every later invoice for a customer use a template',
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          id: 'invoicing.invoice-templates.precedence-of-values',
          name: 'Precedence of values',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            "Values come in a fixed order: the invoice, its template, the customer's template, then defaults",
          docs: 'invoicing/invoice-rendering-template',
        },
        {
          id: 'invoicing.invoice-templates.editing-a-template-updates-future-invoices',
          name: 'Editing a template updates future invoices',
          status: 'missing',
          needs: ['invoice-editor'],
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
          id: 'invoicing.line-item-grouping.group-lines-under-headings',
          name: 'Group lines under headings',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
          description:
            "Write rules that sort an invoice's lines into named groups, each with a subtotal",
          docs: 'invoicing/group-line-items',
        },
        {
          id: 'invoicing.line-item-grouping.rules-written-as-expressions',
          name: 'Rules written as expressions',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Write up to ten grouping and filtering expressions per template over line fields and metadata',
          docs: 'invoicing/group-line-items',
        },
        {
          id: 'invoicing.line-item-grouping.hide-the-lines-inside-a-group',
          name: 'Hide the lines inside a group',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
          description:
            'Collapse a group so the customer sees only its subtotal',
          docs: 'invoicing/group-line-items',
        },
        {
          id: 'invoicing.line-item-grouping.catch-all-other-group',
          name: 'Catch-all "Other" group',
          status: 'missing',
          needs: ['invoice-editor'],
          description:
            'Lines that match no rule are gathered under a default group',
          docs: 'invoicing/group-line-items',
        },
        {
          id: 'invoicing.line-item-grouping.hide-zero-value-lines',
          name: 'Hide zero-value lines',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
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
          id: 'invoicing.tax-on-invoices.automatic-tax-by-default-for-dashboard-invoices',
          name: 'Automatic tax by default for Dashboard invoices',
          status: 'missing',
          needs: ['tax', 'invoice-editor'],
          description:
            'Switch on a setting so new invoices made in the dashboard calculate tax',
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.tax-on-invoices.customer-location-for-tax',
          name: 'Customer location for tax',
          status: 'missing',
          needs: ['tax'],
          description:
            "Enter or correct the customer's address so that tax can be worked out",
          note: "A customer's address can be edited, but no tax is calculated from it",
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.tax-on-invoices.product-tax-code-and-price-tax-behaviour',
          name: 'Product tax code and price tax behaviour',
          status: 'missing',
          needs: ['tax'],
          description:
            'Set what kind of product something is and whether its price includes tax',
          docs: 'invoicing/taxes',
        },
        {
          id: 'invoicing.tax-on-invoices.customer-tax-status',
          name: 'Customer tax status',
          status: 'partial',
          needs: ['tax'],
          description: 'Mark a customer taxable, exempt or reverse charge',
          note: 'Set in the customer form; the customer page shows a dash for it and no tax uses it',
          docs: 'invoicing/customer',
        },
        {
          id: 'invoicing.tax-on-invoices.tax-rate-catalogue',
          name: 'Tax rate catalogue',
          status: 'missing',
          needs: ['tax'],
          description: 'Create manual tax rates to reuse on lines and invoices',
          docs: 'invoicing/taxes/tax-rates',
        },
        {
          id: 'invoicing.tax-on-invoices.manual-tax-rounding',
          name: 'Manual tax rounding',
          status: 'missing',
          needs: ['tax'],
          description:
            'Choose whether manual tax is rounded on each line or once for the invoice',
        },
        {
          id: 'invoicing.tax-on-invoices.tax-on-by-default-for-api-invoices',
          name: 'Tax on by default for API invoices',
          status: 'missing',
          needs: ['tax'],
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
          id: 'invoicing.business-tax-ids.add-or-remove-your-tax-ids',
          name: 'Add or remove your tax IDs',
          status: 'missing',
          needs: ['tax'],
          description:
            "Keep up to 100 of the business's own tax IDs, which are deleted and re-added, not edited",
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          id: 'invoicing.business-tax-ids.default-tax-ids',
          name: 'Default tax IDs',
          status: 'missing',
          needs: ['tax'],
          description:
            'Mark the tax IDs that print on every invoice and credit note',
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          id: 'invoicing.business-tax-ids.tax-ids-by-taxable-location',
          name: 'Tax IDs by taxable location',
          status: 'missing',
          needs: ['tax'],
          description:
            'The right tax ID is picked at finalisation from where the sale is taxed',
          docs: 'invoicing/taxes/account-tax-ids',
        },
        {
          id: 'invoicing.business-tax-ids.locked-at-finalisation',
          name: 'Locked at finalisation',
          status: 'missing',
          needs: ['tax'],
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
          id: 'invoicing.customer-tax-ids.add-a-customer-s-tax-id',
          name: "Add a customer's tax ID",
          status: 'supported',
          description:
            'Record one or more tax IDs, each of a chosen type, on a customer',
          note: 'Up to five, added and removed in the panel that creates or edits a customer',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          id: 'invoicing.customer-tax-ids.shown-on-documents',
          name: 'Shown on documents',
          status: 'missing',
          needs: ['pdf', 'tax'],
          description:
            "Print the customer's tax IDs at the top of invoice and credit note PDFs",
          docs: 'invoicing/customer/tax-ids',
        },
        {
          id: 'invoicing.customer-tax-ids.format-check-on-entry',
          name: 'Format check on entry',
          status: 'supported',
          description:
            'Check that each tax ID has the right format for its type',
          note: 'In the dashboard and the API; a tax ID a buyer enters at checkout has no type to check it by',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          id: 'invoicing.customer-tax-ids.government-validation',
          name: 'Government validation',
          status: 'missing',
          needs: ['tax'],
          description:
            'Check Australian, EU and UK numbers against the official registers',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          id: 'invoicing.customer-tax-ids.validation-result-on-the-customer',
          name: 'Validation result on the customer',
          status: 'partial',
          needs: ['tax'],
          description:
            'See the result of the check, with the registered name and address, on the customer',
          note: 'The customer page shows the status, which is always unavailable, since nothing is looked up in a register',
          docs: 'invoicing/customer/tax-ids',
        },
        {
          id: 'invoicing.customer-tax-ids.customer-enters-their-own',
          name: 'Customer enters their own',
          status: 'partial',
          needs: ['customer-portal', 'tax'],
          description:
            'Let customers add or manage their tax IDs in the customer portal or at checkout',
          note: 'Checkout can ask the buyer for one tax ID, saved without a type; there is no customer portal',
          docs: 'tax/invoicing/tax-ids',
        },
        {
          id: 'invoicing.customer-tax-ids.frozen-on-the-invoice',
          name: 'Frozen on the invoice',
          status: 'partial',
          needs: ['pdf', 'tax'],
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
          id: 'invoicing.customers-and-products.create-edit-and-delete-customers',
          name: 'Create, edit and delete customers',
          status: 'supported',
          description: 'Manage customer records from the customers page',
          note: 'Customers page: add, edit and delete; there is no keyboard shortcut',
          docs: 'invoicing/customer',
        },
        {
          id: 'invoicing.customers-and-products.product-catalogue',
          name: 'Product catalogue',
          status: 'supported',
          description:
            'Create one-time or recurring products with prices to reuse',
          note: 'Product Catalog page: products with one-time or recurring flat-rate prices in USDC',
          docs: 'invoicing/products-prices',
        },
        {
          id: 'invoicing.customers-and-products.attach-a-network-profile',
          name: 'Attach a network profile',
          status: 'missing',
          description:
            "Fill in a customer's business details from the profile they already hold on the network",
          docs: 'invoicing/customer',
        },
        {
          id: 'invoicing.customers-and-products.bulk-import',
          name: 'Bulk import',
          status: 'missing',
          needs: ['dashboard-crud'],
          description: 'Create customers in bulk through marketplace apps',
          docs: 'invoicing/customer',
        },
        {
          id: 'invoicing.customers-and-products.copy-products-to-live-mode',
          name: 'Copy products to live mode',
          status: 'missing',
          needs: ['developer-tools', 'dashboard-crud'],
          description:
            'Promote products built in a sandbox to live in one action',
          note: 'Test and live are separate instances',
          docs: 'invoicing/products-prices',
        },
        {
          id: 'invoicing.customers-and-products.default-currency',
          name: 'Default currency',
          status: 'not_applicable',
          description:
            'Set the currency a customer is billed in, which locks once they are invoiced',
          note: 'USDC is the only currency',
          docs: 'invoicing/customer',
        },
        {
          id: 'invoicing.customers-and-products.bill-one-customer-in-several-currencies',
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
          id: 'invoicing.incoming-transfer-reconciliation.underpayment-write-off-threshold',
          name: 'Underpayment write-off threshold',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Set an amount within which a short payment still closes the invoice',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.enable-bank-transfer-on-invoices',
          name: 'Enable bank transfer on invoices',
          status: 'not_applicable',
          description:
            'Offer bank transfer as a default way to pay invoices, or add it to one invoice',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.per-customer-virtual-account',
          name: 'Per-customer virtual account',
          status: 'not_applicable',
          description:
            'Give each customer their own account number to pay into',
          note: 'Virtual bank accounts only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.match-by-invoice-number-in-the-memo',
          name: 'Match by invoice number in the memo',
          status: 'not_applicable',
          description:
            'Apply an incoming transfer to the invoice whose number is in its reference',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.match-by-exact-amount',
          name: 'Match by exact amount',
          status: 'not_applicable',
          description:
            'Apply funds to the oldest open invoice whose amount equals the balance received',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.match-across-several-invoices',
          name: 'Match across several invoices',
          status: 'not_applicable',
          description:
            'Apply funds to a set of up to five invoices that together equal the balance',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.pay-oldest-invoices-first',
          name: 'Pay oldest invoices first',
          status: 'not_applicable',
          description:
            'Use leftover funds to pay open invoices in order of due date',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.unmatched-funds-held-on-the-customer',
          name: 'Unmatched funds held on the customer',
          status: 'not_applicable',
          description:
            "Funds that match nothing stay on the customer's cash balance, and an event is raised",
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.manual-reconciliation-mode',
          name: 'Manual reconciliation mode',
          status: 'not_applicable',
          description:
            'Switch a customer to manual, so no funds are applied automatically',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.pay-an-invoice-from-the-cash-balance',
          name: 'Pay an invoice from the cash balance',
          status: 'not_applicable',
          description:
            'Use held funds to pay chosen invoices through the charge customer action',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.automatic-partial-reconciliation',
          name: 'Automatic partial reconciliation',
          status: 'not_applicable',
          description:
            'A transfer that names an invoice but does not cover it is applied as a part payment',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.list-of-unreconciled-balances',
          name: 'List of unreconciled balances',
          status: 'not_applicable',
          description:
            'See each customer holding unapplied funds and when a return will be tried',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.automatic-return-of-stale-funds',
          name: 'Automatic return of stale funds',
          status: 'not_applicable',
          description:
            'Funds left unapplied for 75 days are sent back to the customer',
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.account-ownership-letter',
          name: 'Account ownership letter',
          status: 'not_applicable',
          description:
            'Download a letter confirming who owns the receiving account, for a customer who asks',
          note: 'Bank accounts only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.refund-to-bank-or-to-the-cash-balance',
          name: 'Refund to bank or to the cash balance',
          status: 'not_applicable',
          description:
            "Return a completed transfer to the customer's bank account or to their cash balance",
          note: 'Bank transfers only',
          docs: 'invoicing/bank-transfer',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.instalment-aware-matching',
          name: 'Instalment-aware matching',
          status: 'not_applicable',
          description:
            'Match transfers to the full balance, the overdue instalments, or those and the next one',
          note: 'Bank transfers only',
          docs: 'invoicing/payment-plans',
        },
        {
          id: 'invoicing.incoming-transfer-reconciliation.legacy-credit-transfer-reconciliation',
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
          id: 'invoicing.compliance-integrations-and-test.quotes-that-become-invoices',
          name: 'Quotes that become invoices',
          status: 'missing',
          needs: ['quotes'],
          description:
            'Send an estimate first and turn it into an invoice when it is accepted',
          docs: 'invoicing',
        },
        {
          id: 'invoicing.compliance-integrations-and-test.e-invoicing-through-a-marketplace-app',
          name: 'E-invoicing through a marketplace app',
          status: 'missing',
          description:
            'Install a partner app that turns invoices into structured e-invoices and sends them',
          docs: 'invoicing/e-invoicing',
        },
        {
          id: 'invoicing.compliance-integrations-and-test.regional-invoicing-guides',
          name: 'Regional invoicing guides',
          status: 'missing',
          description:
            'Read which invoice fields Australia, the EU, France, Germany and Japan each require',
          docs: 'invoicing/global-invoices',
        },
        {
          id: 'invoicing.compliance-integrations-and-test.tax-invoice-subtitle',
          name: '"Tax invoice" subtitle',
          status: 'missing',
          needs: ['invoice-editor', 'pdf'],
          description:
            'Use a custom field to put the wording a country requires under the invoice title',
          docs: 'invoicing/australia-invoicing',
        },
        {
          id: 'invoicing.compliance-integrations-and-test.accounting-connector-limits',
          name: 'Accounting connector limits',
          status: 'missing',
          description:
            'The NetSuite connector leaves out partial payments, payment plans and payment application',
          docs: 'invoicing/partial-payments',
        },
        {
          id: 'invoicing.compliance-integrations-and-test.sandbox-invoices',
          name: 'Sandbox invoices',
          status: 'partial',
          needs: ['invoice-editor'],
          description:
            'Make invoices in a test environment from the dashboard and watch the events they raise',
          note: 'A test-mode instance lists invoices and their events; none can be made in the dashboard',
          docs: 'invoicing/integration/testing',
        },
        {
          id: 'invoicing.compliance-integrations-and-test.magic-tax-id-numbers',
          name: 'Magic tax ID numbers',
          status: 'missing',
          needs: ['test-tooling', 'tax'],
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
          id: 'invoicing.revenue-recognition.overview-charts',
          name: 'Overview charts',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See recognised, deferred and booked revenue by month, with open and closed periods marked',
          note: 'No accounting reports; Home has only volume and new customer charts',
          docs: 'revenue-recognition/reports',
        },
        {
          id: 'invoicing.revenue-recognition.customisable-overview',
          name: 'Customisable overview',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Add, reorder or remove charts, such as top customers or receivables ageing',
          docs: 'revenue-recognition/reports',
        },
        {
          id: 'invoicing.revenue-recognition.revenue-waterfall',
          name: 'Revenue waterfall',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how the revenue booked in each month is recognised over the months after',
          docs: 'revenue-recognition/reports/waterfall',
        },
        {
          id: 'invoicing.revenue-recognition.period-summary',
          name: 'Period summary',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Review a month's billing and its recognised and deferred revenue, to write journal entries",
          docs: 'revenue-recognition/reports/period-summary',
        },
        {
          id: 'invoicing.revenue-recognition.trial-balance',
          name: 'Trial balance',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Check each account's opening balance, net change and closing balance before closing the books",
          docs: 'revenue-recognition/reports/trial-balance',
        },
        {
          id: 'invoicing.revenue-recognition.income-statement',
          name: 'Income statement',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See revenue, contra revenue, gains and losses for a period, against an earlier one if wanted',
          docs: 'revenue-recognition/reports/income-statement',
        },
        {
          id: 'invoicing.revenue-recognition.balance-sheet',
          name: 'Balance sheet',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See assets and liabilities on a date, against an earlier date if wanted',
          docs: 'revenue-recognition/reports/balance-sheet',
        },
        {
          id: 'invoicing.revenue-recognition.debits-and-credits-journal',
          name: 'Debits and credits journal',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'List every double-entry line, and filter to corrections of closed periods',
          docs: 'revenue-recognition/reports/debits-and-credits',
        },
        {
          id: 'invoicing.revenue-recognition.receivables-ageing',
          name: 'Receivables ageing',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See unpaid invoice totals by how many days overdue, and open the invoices behind them',
          docs: 'revenue-recognition/reports/accounts-receivable-aging',
        },
        {
          id: 'invoicing.revenue-recognition.activity-breakdown',
          name: 'Activity breakdown',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Click a net change to see the transactions behind it, with trends, grouping and export',
          docs: 'revenue-recognition/reports/activity-breakdown',
        },
        {
          id: 'invoicing.revenue-recognition.audit-a-single-object',
          name: 'Audit a single object',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Open the accounting entries of one customer, invoice, line or payment from its page',
          docs: 'revenue-recognition/reports/audit-numbers',
        },
        {
          id: 'invoicing.revenue-recognition.report-downloads-and-filters',
          name: 'Report downloads and filters',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Download any statement as CSV, broken down by product, customer or invoice, and filtered',
          docs: 'revenue-recognition/reports',
        },
        {
          id: 'invoicing.revenue-recognition.quickbooks-format-export',
          name: 'QuickBooks-format export',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Download the journal as a CSV ready to import into QuickBooks Online',
          docs: 'revenue-recognition/reports/debits-and-credits',
        },
        {
          id: 'invoicing.revenue-recognition.prebuilt-sql-report-templates',
          name: 'Prebuilt SQL report templates',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Run or adapt ready-made queries for each statement in the hosted SQL tool',
          docs: 'revenue-recognition/reports/sigma-and-sdp',
        },
        {
          id: 'invoicing.revenue-recognition.recognition-rules',
          name: 'Recognition rules',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Write ordered rules that defer, spread, exclude or reclassify revenue by product or customer',
          docs: 'revenue-recognition/rules',
        },
        {
          id: 'invoicing.revenue-recognition.chart-of-accounts-mapping',
          name: 'Chart of accounts mapping',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Map the default accounts onto your own ledger accounts, one by one or by CSV upload',
          docs: 'revenue-recognition/chart-of-accounts',
        },
        {
          id: 'invoicing.revenue-recognition.accounting-periods-and-closing',
          name: 'Accounting periods and closing',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Use calendar months or a 4-4-5 calendar, close the books, and reopen past periods',
          docs: 'revenue-recognition/revenue-settings/accounting-period-control',
        },
        {
          id: 'invoicing.revenue-recognition.recognition-settings',
          name: 'Recognition settings',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Set how finely revenue is spread, the functional currency, and how discounts and refunds book',
          docs: 'revenue-recognition/revenue-settings',
        },
        {
          id: 'invoicing.revenue-recognition.data-import',
          name: 'Data import',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Upload CSVs to add outside transactions, change service periods or add journal entries',
          docs: 'revenue-recognition/data-import',
        },
        {
          id: 'invoicing.revenue-recognition.app-store-connectors',
          name: 'App store connectors',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Bring in Apple App Store and Google Play subscription sales each day for recognition',
          docs: 'revenue-recognition/data-import/apple-app-store',
        },
        {
          id: 'invoicing.revenue-recognition.standalone-selling-prices',
          name: 'Standalone selling prices',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            "Define bundles and share a bundle's price among its parts by amount or percentage",
          docs: 'revenue-recognition/standalone-selling-price',
        },
        {
          id: 'invoicing.revenue-recognition.transaction-overrides',
          name: 'Transaction overrides',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Change the recognition period of a single invoice or charge, or leave it out',
          docs: 'revenue-recognition/overrides',
        },
        {
          id: 'invoicing.revenue-recognition.activity-log',
          name: 'Activity log',
          status: 'missing',
          needs: ['reports-analytics', 'team-access'],
          description:
            'See who changed settings, rules, mappings or imports and when, with filters and CSV export',
          docs: 'revenue-recognition/activity-logs',
        },
        {
          id: 'invoicing.revenue-recognition.accountant-role',
          name: 'Accountant role',
          status: 'missing',
          needs: ['team-access', 'reports-analytics'],
          description:
            'Invite an accountant who can edit recognition settings and only view everything else',
          docs: 'revenue-recognition/invite-accountant',
        },
        {
          id: 'invoicing.revenue-recognition.platform-fee-revenue',
          name: 'Platform fee revenue',
          status: 'missing',
          needs: ['reports-analytics', 'connect-money'],
          description:
            'Recognise the application fees a platform earns on destination charges',
          docs: 'revenue-recognition/connect',
        },
        {
          id: 'invoicing.revenue-recognition.data-freshness-indicator',
          name: 'Data freshness indicator',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how current the reports are; new activity shows up after a few hours',
          docs: 'revenue-recognition/data-freshness',
        },
        {
          id: 'invoicing.revenue-recognition.reconcile-to-the-balance-report',
          name: 'Reconcile to the balance report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Follow a set procedure to tie recognised cash and fees to the balance summary report',
          docs: 'revenue-recognition/data-reconciliation',
        },
      ],
    },
  ],
};
