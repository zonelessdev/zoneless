// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const CHECKOUT_LINKS_PRODUCT_AREA: ProductArea = {
  name: 'Checkout, Payment Links and receipts',
  description:
    'The pages a buyer pays on, how they look and behave, and what the buyer is sent afterwards.',
  groups: [
    {
      name: 'Checkout appearance',
      features: [
        {
          name: 'Logo',
          status: 'partial',
          description: "Show the business's logo on the checkout page",
          note: 'One image, set as a URL in Settings > Business details and shown in the icon slot; no upload and no wide logo',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Icon and favicon',
          status: 'partial',
          description:
            'Show a small icon when there is no logo and use it as the browser tab icon',
          note: 'The icon shows on the page; the browser tab icon does not change',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Choose logo or icon',
          status: 'missing',
          description:
            'Pick whether hosted pages lead with the logo or with the icon',
        },
        {
          name: 'Business name shown to buyers',
          status: 'supported',
          description: 'Set the name buyers see at the top of checkout',
          note: 'Business name in Settings > Business details; a session can override it with its own display name',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Background colour',
          status: 'missing',
          description: 'Choose the background colour of the page',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Button colour',
          status: 'missing',
          description: 'Choose the colour of the pay button',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Font',
          status: 'missing',
          description: "Choose the page's font from a preset list",
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Shapes',
          status: 'missing',
          description: 'Choose how rounded fields and buttons are',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Branding per session',
          status: 'partial',
          description:
            'Give one checkout its own branding, falling back to the saved branding for the rest',
          note: "A session's display name, icon and logo are used; its colours, font and border style are ignored",
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Font fallback by language',
          status: 'missing',
          description:
            "Swap in a readable system font when the chosen font lacks a language's characters",
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Connected account branding',
          status: 'missing',
          description: "Show a connected account's own brand on its checkouts",
          note: "Checkout always shows the platform's name and logo",
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Product images',
          status: 'supported',
          description: 'Show a picture beside each item in the order',
          note: "Shown beside each line item; a product's image is a pasted URL, not an upload",
          docs: 'payments/checkout/customization/product-images',
        },
        {
          name: 'Product descriptions',
          status: 'missing',
          description: 'Show a short description under each item in the order',
          note: 'The page shows the product name only',
          docs: 'payments/checkout/customization/product-images',
        },
        {
          name: 'Submit button wording',
          status: 'supported',
          description: 'Make the pay button say pay, donate, book or subscribe',
          note: 'Set by submit_type or in the payment link builder; a subscription checkout always says Subscribe',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Yearly price shown per month',
          status: 'missing',
          description: 'Display a yearly price as what it costs each month',
          docs: 'payments/checkout/yearly-price-display',
        },
        {
          name: 'Branding preview',
          status: 'missing',
          description:
            'See how saved branding will look on checkout, receipts and other pages before saving it',
          note: 'Only the payment link builder previews a page',
        },
        {
          name: 'Themes for the embedded form',
          status: 'missing',
          description:
            'Start the embedded form from a ready light, dark or flat theme',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Input and label styles',
          status: 'missing',
          description:
            'Pick spaced or condensed fields and where their labels sit in the embedded form',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Appearance variables',
          status: 'missing',
          description:
            'Set colours, fonts, spacing and corner radius once for the whole embedded form',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'CSS-like rules for Elements',
          status: 'missing',
          description:
            'Style single parts of the embedded form with selectors and allowed CSS properties',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Turn off animations',
          status: 'missing',
          description: 'Remove motion from the embedded form',
          docs: 'payments/checkout/customization/appearance',
        },
        {
          name: 'Expanded or compact form layout (compact in preview)',
          status: 'missing',
          description:
            'Show the embedded form in one step, or in several that fit a modal or chat window',
          docs: 'checkout/form/quickstart',
        },
      ],
    },
    {
      name: 'Text and policies',
      features: [
        {
          name: 'Terms of service checkbox',
          status: 'supported',
          description:
            'Make the buyer tick a box accepting the terms before paying, and keep a record of it',
          note: 'Option in the payment link builder or on a session; acceptance is recorded on the session',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Terms and privacy links',
          status: 'supported',
          description:
            "Link to the business's terms of service and privacy policy from the page",
          note: 'The Terms and Privacy URLs from Settings > Business details are linked under the pay button',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Implied agreement to legal terms',
          status: 'supported',
          description:
            "Tell the buyer that paying means agreeing to the business's policies",
          note: 'Always shown under the pay button; it cannot be switched off',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Wording of the terms checkbox',
          status: 'missing',
          description:
            "Replace the text beside the terms checkbox, with a link to the business's own terms",
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Custom text by the shipping address',
          status: 'missing',
          description:
            'Add a note next to the shipping fields, such as dispatch times',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Custom text above the pay button',
          status: 'missing',
          description: 'Add a note the buyer reads just before paying',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Custom text below the pay button',
          status: 'missing',
          description: 'Add a note under the pay button',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Bold text and links in custom text',
          status: 'missing',
          description: 'Use bold and links in the custom notes on the page',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Support contact details',
          status: 'missing',
          description:
            "Let the buyer open the business's support phone, email and website from the page",
          note: "The page's Contact link leads nowhere",
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Return and refund policy',
          status: 'missing',
          description:
            'Show whether returns and refunds are accepted, on what terms, and link to the full policy',
          note: "The page's Returns link leads nowhere",
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Free returns highlight',
          status: 'missing',
          description: 'Point out a free returns or refunds policy on the page',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Custom policy message',
          status: 'missing',
          description:
            "Add a sentence of the business's own to the policies shown",
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Payment method reuse notice',
          status: 'missing',
          description:
            'Hide or reword the notice that the payment method will be charged again',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Subscription terms in custom text',
          status: 'missing',
          description:
            'Link subscription terms and the cancellation policy next to the pay button',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Marketing email consent checkbox',
          status: 'missing',
          description:
            'Ask the buyer whether promotional emails may be sent, and record the answer',
          docs: 'payments/checkout/promotional-emails-consent',
        },
        {
          name: 'Consent default by jurisdiction',
          status: 'missing',
          description:
            'Have the consent box start ticked, unticked or hidden depending on where buyer and seller are',
          docs: 'payments/checkout/compliant-promotional-emails',
        },
      ],
    },
    {
      name: 'Checkout shapes',
      features: [
        {
          name: 'Hosted checkout page',
          status: 'supported',
          description:
            'Send the buyer to a complete, hosted payment page with the order and the payment form',
          note: 'A Checkout Session opens at /c/:id with the order summary and a USDC payment form',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'One-time, subscription and setup modes',
          status: 'partial',
          description:
            'Use one page to take a single payment, start a subscription, or save payment details',
          note: 'Payment and subscription modes work; setup mode cannot be completed',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Mixed cart',
          status: 'missing',
          description: 'Sell recurring and one-off items in the same checkout',
          note: 'A subscription checkout takes exactly one line item',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Inline products and prices',
          status: 'supported',
          description:
            'Sell something described on the spot, without adding it to the catalogue first',
          note: "A session's line items can carry price_data and product_data, and the page shows them",
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Full order summary',
          status: 'partial',
          description:
            'Show the buyer the subtotal, tax, shipping, discounts and trials beside the form',
          note: 'Shows items, images, quantities, subtotal and total; no tax, shipping, discount or trial lines',
          docs: 'payments/checkout',
        },
        {
          name: 'Responsive mobile layout',
          status: 'supported',
          description:
            'Give buyers on phones a layout that fits small screens, with no extra work',
          note: 'The page stacks on small screens and can reopen inside a mobile Solana wallet',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Built-in validation and error messages',
          status: 'partial',
          description:
            'Tell the buyer what is wrong with a field or a failed payment',
          note: 'Missing fields and failed payments show a message; a session that fails to load shows an empty page',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Session expiry time',
          status: 'partial',
          description:
            'Decide how long a checkout stays payable, or shorten it to learn of abandonment sooner',
          note: "expires_at is stored (24 hours by default) and payment is refused after it; the session's status never changes",
          docs: 'payments/checkout/managing-limited-inventory',
        },
        {
          name: 'Expire a session by hand',
          status: 'partial',
          description:
            'Close an open checkout at once, for example to put reserved stock back on sale',
          note: 'The expire endpoint closes a session and sends checkout.session.expired; the page has no expired screen',
          docs: 'payments/checkout/managing-limited-inventory',
        },
        {
          name: 'CAPTCHA',
          status: 'not_applicable',
          description: 'Challenge suspicious visitors before they can pay',
          note: 'Guards against card testing',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Fraud screening on checkout',
          status: 'not_applicable',
          description:
            'Have each payment scored and risky ones blocked or challenged',
          note: 'Screens for card fraud',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Pages readable by agents and screen readers',
          status: 'missing',
          description:
            'Let assistive tools and automated buyers follow the page through labelled controls',
          docs: 'payments/checkout/how-checkout-works',
        },
        {
          name: 'Integration label',
          status: 'missing',
          description:
            "Tag sessions with a name so one integration's conversion can be measured apart from another's",
          docs: 'checkout/quickstart',
        },
        {
          name: 'Checkout studio (preview)',
          status: 'missing',
          description:
            'Set up, watch and experiment on every checkout and payment link from one visual editor',
          docs: 'payment-links/create',
        },
        {
          name: 'Pricing experiments (preview)',
          status: 'missing',
          description:
            'Try two prices for a product at checkout and see which earns more',
          docs: 'payments/checkout/promotions',
        },
        {
          name: 'Checkout code snippet from the Dashboard (deprecated)',
          status: 'missing',
          description:
            'Copy a ready client-side snippet for a price from its product page',
          docs: 'payments/checkout/client',
        },
        {
          name: "Simulate a buyer's country in a sandbox",
          status: 'missing',
          description:
            'See the page as a buyer in another country would, by changing the test email',
          docs: 'payments/checkout/localize-prices/adaptive-pricing',
        },
        {
          name: 'Full embedded checkout page',
          status: 'missing',
          description:
            "Show the whole checkout inside the business's own site, with no redirect",
          note: 'A session can be created in this mode but cannot be paid',
          docs: 'checkout/embedded/quickstart',
        },
        {
          name: 'Embedded checkout form',
          status: 'missing',
          description:
            "Place a payment form with a short order summary inside a page of the business's site",
          docs: 'checkout/form/quickstart',
        },
        {
          name: 'Elements on a Checkout Session',
          status: 'missing',
          description:
            'Build the page from separate pieces while the session still works out the totals',
          docs: 'payments/checkout',
        },
      ],
    },
    {
      name: 'Buyer actions',
      features: [
        {
          name: 'Adjustable quantity',
          status: 'missing',
          description:
            'Let the buyer change how many of an item to buy, within set limits',
          docs: 'payments/checkout/adjustable-quantity',
        },
        {
          name: 'Remove an item',
          status: 'missing',
          description:
            'Let the buyer drop an item whose minimum is zero, as long as one item remains',
          docs: 'payments/checkout/adjustable-quantity',
        },
        {
          name: 'Promotion code field',
          status: 'missing',
          description: 'Let the buyer type a code to get a discount',
          note: 'The box appears when allowed, but the code is never sent or applied',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Discount applied in advance',
          status: 'missing',
          description:
            'Open the checkout with a coupon already taken off the total',
          note: 'Discounts are stored on the session and never taken off the total',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Optional items',
          status: 'missing',
          description:
            'Offer extra products the buyer can add to the order or take off again',
          docs: 'payments/checkout/optional-items',
        },
        {
          name: 'Quantity on optional items',
          status: 'missing',
          description:
            'Let the buyer change how many of an added extra they want',
          docs: 'payments/checkout/optional-items',
        },
        {
          name: 'Cross-sells',
          status: 'missing',
          description:
            'Recommend a related product on every checkout that contains a given product',
          note: "The Cross-sells box on a product's page does nothing",
          docs: 'payments/checkout/cross-sells',
        },
        {
          name: 'Subscription upsell',
          status: 'missing',
          description:
            'Offer a switch to a longer billing period at checkout and show the saving',
          note: "The Upsells box on a price's page does nothing",
          docs: 'payments/checkout/upsells',
        },
        {
          name: 'Old price struck through on upsell',
          status: 'missing',
          description:
            'Show the old monthly rate crossed out when the yearly option costs less per month',
          docs: 'payments/checkout/yearly-price-display',
        },
        {
          name: 'Pay what you want',
          status: 'missing',
          description:
            'Let the buyer type the amount to pay, with a suggested amount and limits',
          note: 'The page has no amount field, so the buyer pays the preset amount',
          docs: 'payments/checkout/pay-what-you-want',
        },
        {
          name: 'Free orders',
          status: 'missing',
          description:
            'Complete an order whose total is zero without asking for payment',
          note: 'A one-off checkout with a zero total is refused',
          docs: 'payments/checkout/no-cost-orders',
        },
        {
          name: 'Free orders list',
          status: 'missing',
          description: 'See completed zero-total orders in their own tab',
          docs: 'payments/checkout/no-cost-orders',
        },
        {
          name: 'Free orders setting for links and pricing tables',
          status: 'missing',
          description:
            'Switch on zero-total orders for payment links and pricing tables',
          docs: 'payments/checkout/no-cost-orders',
        },
        {
          name: 'Store credit at checkout (preview)',
          status: 'missing',
          description: 'Take a store credit or gift card balance off the total',
          docs: 'payments/advanced/credits',
        },
        {
          name: 'Cover the processing fee (preview)',
          status: 'not_applicable',
          description:
            'Let a donor add an optional amount towards the fees the business pays',
          note: 'Covers card processing fees',
          docs: 'payments/checkout/fee-coverage',
        },
        {
          name: 'Card surcharge (preview)',
          status: 'not_applicable',
          description: "Add a surcharge that depends on the buyer's card",
          note: "Depends on the buyer's card",
          docs: 'payments/checkout/surcharge/automatic-surcharge',
        },
        {
          name: 'Line items changed during checkout',
          status: 'missing',
          description:
            'Add, remove or change items from the server while the buyer is on the embedded form',
          docs: 'payments/checkout/dynamically-update-line-items',
        },
        {
          name: 'Total changed during checkout',
          status: 'missing',
          description:
            'Recalculate the amount when the buyer picks add-ons or a shipping speed',
          docs: 'payments/checkout/dynamically-update-amounts',
        },
        {
          name: 'Discounts changed during checkout (preview)',
          status: 'missing',
          description:
            'Apply or change a discount from the server while the buyer is paying',
          docs: 'payments/advanced/dynamically-update-discounts',
        },
        {
          name: 'Trial length changed during checkout (preview)',
          status: 'missing',
          description:
            'Lengthen or remove a trial from the server during checkout',
          docs: 'payments/advanced/dynamically-update-trials',
        },
        {
          name: 'Sign in part-way through checkout (preview)',
          status: 'missing',
          description:
            'Attach a customer to an open session so saved details fill in without losing what was typed',
          docs: 'payments/checkout/update-customer',
        },
        {
          name: 'Checkout across several pages (preview)',
          status: 'missing',
          description:
            'Collect details on one page and confirm on another, keeping progress on the session',
          docs: 'payments/checkout/multi-page-checkout',
        },
      ],
    },
    {
      name: 'Information collected',
      features: [
        {
          name: 'Prefilled email',
          status: 'partial',
          description:
            "Open checkout with the buyer's email already filled in and locked",
          note: 'Filled in from customer_email, but the buyer can change it unless the session has a customer',
          docs: 'checkout/quickstart',
        },
        {
          name: 'Existing customer',
          status: 'partial',
          description:
            'Open checkout for a known customer so details are filled in and the purchase joins their history',
          note: 'Email is filled in and locked and the payment joins the customer; other saved details are not filled in',
          docs: 'payments/checkout/guest-customers',
        },
        {
          name: 'Create a customer or not',
          status: 'missing',
          description:
            'Choose whether every checkout makes a customer record or only when one is needed',
          note: 'Every completed checkout creates a customer; the setting changes nothing',
          docs: 'payments/checkout/guest-customers',
        },
        {
          name: 'Billing address',
          status: 'supported',
          description: 'Ask the buyer for a billing address',
          note: 'Shown when collection is set to required; saved to the session and the customer',
          docs: 'checkout/quickstart',
        },
        {
          name: 'Shipping address',
          status: 'partial',
          description:
            'Ask for a shipping address, limited to the countries shipped to',
          note: 'Name and address are collected and saved; the country list is not limited to the allowed countries',
          docs: 'checkout/quickstart',
        },
        {
          name: 'Phone number',
          status: 'supported',
          description:
            'Add a required phone field and keep the number on the customer',
          note: 'A required field when switched on; saved to the session and the customer',
          docs: 'payments/checkout/phone-numbers',
        },
        {
          name: 'Business and personal names',
          status: 'supported',
          description:
            'Add separate business name and personal name fields, each required or optional',
          note: 'Separate fields on the page, each required or optional',
          docs: 'payments/checkout/name-collection',
        },
        {
          name: 'Tax ID',
          status: 'partial',
          description:
            'Ask business buyers for a tax ID and legal name to appear on invoices',
          note: 'One free-text field, saved to the session and customer; no ID type, format check or legal name',
          docs: 'payment-links/customize',
        },
        {
          name: 'Custom fields',
          status: 'supported',
          description:
            "Add up to three extra fields of the business's own to the form",
          note: 'Shown on the page and saved to the session',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Text, number and dropdown fields',
          status: 'partial',
          description:
            'Make each custom field free text, digits only, or a list of options',
          note: 'Every field is shown as a free-text input; digits and dropdown options are not enforced',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Optional custom fields',
          status: 'supported',
          description: 'Let the buyer leave a custom field empty',
          note: 'A field marked optional can be left empty; the others are required',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Length limits on custom fields',
          status: 'missing',
          description:
            'Require a minimum and maximum length for a text or number field',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Default values for custom fields',
          status: 'supported',
          description: 'Open the page with a custom field already filled in',
          note: 'The field opens with its default value',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Custom field answers in the Dashboard',
          status: 'partial',
          description:
            "Read and edit what the buyer entered on the payment's page, and export it",
          note: "Answers are copied to the new customer's metadata; not shown on the payment or in the export",
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Save collected details to the customer',
          status: 'partial',
          description:
            'Copy the name and addresses entered at checkout onto the customer record',
          note: 'A customer created at checkout gets the name, addresses, phone and tax ID; an existing one is not updated',
          docs: 'payments/checkout/taxes',
        },
        {
          name: 'Address autocomplete on the hosted page',
          status: 'missing',
          description:
            'Suggest addresses as the buyer types, switched on or off in settings',
        },
        {
          name: 'Editable prefilled email',
          status: 'missing',
          description:
            'Prefill an email on the embedded form that the buyer can still change',
          docs: 'checkout/form/quickstart',
        },
        {
          name: 'Tax ID field for custom pages',
          status: 'missing',
          description:
            "Place a tax ID field on a custom page, shown according to the buyer's country",
          docs: 'payments/checkout/tax-id-element',
        },
        {
          name: 'Live tax ID checks',
          status: 'missing',
          description:
            'Check a tax ID against government registers as the buyer types',
          docs: 'payments/checkout/tax-id-element',
        },
        {
          name: 'Address form with autocomplete',
          status: 'missing',
          description:
            'Drop in a ready address form with suggestions, prefill and validation',
          docs: 'payments/advanced/collect-addresses',
        },
        {
          name: 'Saved contacts in the embedded form',
          status: 'missing',
          description: 'Offer the buyer their stored addresses to choose from',
          docs: 'checkout/form/quickstart',
        },
        {
          name: 'Custom components in the embedded form (preview)',
          status: 'missing',
          description:
            'Place custom text, banners, inputs and checkboxes at set positions in the embedded form',
          docs: 'payments/checkout/custom-components',
        },
      ],
    },
    {
      name: 'After payment',
      features: [
        {
          name: 'Redirect to a success page',
          status: 'supported',
          description:
            "Send the buyer to the business's own page after paying, with the session ID in the URL",
          note: 'success_url is followed after payment, with {CHECKOUT_SESSION_ID} filled in',
          docs: 'payments/checkout/custom-success-page',
        },
        {
          name: 'Order details on the success page',
          status: 'supported',
          description:
            'Look up the session on the success page to greet the buyer or show what they bought',
          note: 'The session ID in the success URL can be looked up through the API',
          docs: 'payments/checkout/custom-success-page',
        },
        {
          name: 'Wait for the webhook before redirecting',
          status: 'missing',
          description:
            "Hold the buyer briefly so the business's server hears about the payment first",
          note: 'The page redirects after a short fixed delay',
          docs: 'checkout/fulfillment',
        },
        {
          name: 'Fulfil by hand',
          status: 'partial',
          description:
            'Fulfil orders from the Dashboard, emails or reports without building anything',
          note: 'Payments and customers appear in the dashboard; a payment does not list its items or address, and no email is sent',
          docs: 'checkout/fulfillment',
        },
        {
          name: 'Payments list',
          status: 'supported',
          description:
            'See every payment made through checkout or a link in one list',
          note: 'Transactions > Payments lists every payment, with a status filter and a CSV export',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Email to the merchant on payment',
          status: 'missing',
          description: 'Get an email when a payment succeeds',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Guest customers',
          status: 'missing',
          description:
            'See purchases made without a customer record grouped by the same email or phone',
          docs: 'payments/checkout/guest-customers',
        },
        {
          name: 'Export guest customers',
          status: 'missing',
          description: 'Export guest customer data from the customers page',
          docs: 'payments/checkout/guest-customers',
        },
        {
          name: 'Automation through partner apps',
          status: 'missing',
          description:
            'Send payment data to other tools, such as a spreadsheet or mailer, through a connector',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Workflows builder',
          status: 'missing',
          description: 'Build automations with conditions in a visual editor',
          docs: 'no-code',
        },
        {
          name: 'Funnel tracking with web analytics',
          status: 'supported',
          description:
            'Follow buyers from the product page through checkout to the success page in an analytics tool',
          note: 'Session metadata comes back on checkout.session.completed, so the same approach works',
          docs: 'payments/checkout/analyze-conversion-funnel',
        },
        {
          name: 'Team alert when a delayed payment fails',
          status: 'not_applicable',
          description:
            'Email the team when a payment that confirms days later fails',
          note: 'Only bank methods fail days later',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Return page for embedded checkout',
          status: 'missing',
          description:
            'Send the buyer to a return page that shows success or lets them try again',
          docs: 'payments/checkout/custom-success-page',
        },
        {
          name: 'No redirect for embedded checkout',
          status: 'missing',
          description:
            'Keep the buyer on the page and show a success state there',
          docs: 'payments/checkout/custom-success-page',
        },
        {
          name: 'Events from embedded checkout (preview)',
          status: 'missing',
          description:
            'Receive events as the buyer loads the form, applies a code, changes items, submits or fails',
          docs: 'payments/checkout/embedded-analytics',
        },
      ],
    },
    {
      name: 'Receipts',
      features: [
        {
          name: 'Automatic payment receipt email',
          status: 'missing',
          description: 'Email the buyer a receipt when a payment succeeds',
          note: 'No email of any kind is sent',
          docs: 'receipts',
        },
        {
          name: 'Automatic refund receipt email',
          status: 'missing',
          description: 'Email the buyer a receipt when a refund is made',
          docs: 'receipts',
        },
        {
          name: 'Receipt to a chosen address',
          status: 'missing',
          description: 'Send a receipt to an address given with the payment',
          note: 'receipt_email is stored but nothing is sent',
          docs: 'receipts',
        },
        {
          name: 'Send or resend a receipt by hand',
          status: 'missing',
          description:
            "Send a receipt from a payment's page to one or more addresses",
          docs: 'receipts',
        },
        {
          name: 'Receipt history',
          status: 'missing',
          description: 'See the receipts already sent for a payment',
          docs: 'receipts',
        },
        {
          name: 'Test receipts',
          status: 'missing',
          description: 'Send a receipt for a test payment by hand',
          docs: 'receipts',
        },
        {
          name: 'Hosted receipt page',
          status: 'missing',
          description: 'Give the buyer a web page that shows their receipt',
          note: 'receipt_url is always null',
          docs: 'receipts',
        },
        {
          name: 'Receipt PDF',
          status: 'missing',
          description: 'Let the buyer download the receipt as a PDF',
          docs: 'receipts',
        },
        {
          name: 'Expiring receipt links',
          status: 'missing',
          description:
            'Have receipt links expire after a while and send the buyer a fresh one on request',
          docs: 'receipts',
        },
        {
          name: 'View a receipt from the Dashboard',
          status: 'missing',
          description: "Open a payment's receipt as the buyer sees it",
          docs: 'receipts',
        },
        {
          name: 'Receipt logo and icon',
          status: 'missing',
          description: "Put the business's logo or icon on receipts",
          docs: 'receipts',
        },
        {
          name: 'Receipt colours',
          status: 'missing',
          description: 'Set a brand colour and an accent colour for receipts',
          docs: 'receipts',
        },
        {
          name: 'Business details on receipts',
          status: 'missing',
          description:
            'Show the legal name, support address and email, and privacy policy link on receipts',
          docs: 'receipts',
        },
        {
          name: 'Receipt language',
          status: 'missing',
          description:
            "Show the receipt in the buyer's language, with a default language setting",
          docs: 'receipts',
        },
        {
          name: 'Support email for replies',
          status: 'missing',
          description:
            'Choose the address that replies to customer emails go to',
        },
        {
          name: 'Custom email sending domain',
          status: 'missing',
          description: "Send customer emails from the business's own domain",
        },
        {
          name: 'Receipts for connected accounts',
          status: 'missing',
          description:
            "Use the platform's or the connected account's receipt settings, without sending two receipts",
          docs: 'receipts',
        },
        {
          name: 'Unit label on receipts',
          status: 'missing',
          description:
            "Show a product's unit, such as per seat, on checkout, invoices and receipts",
          note: "A product's unit label can be set but is not shown to buyers",
          docs: 'no-code/customer-portal',
        },
        {
          name: 'Donation disclosure',
          status: 'missing',
          description:
            'Add a tax-deductibility statement to the receipts of eligible nonprofits',
          docs: 'receipts',
        },
        {
          name: 'Refund receipt download',
          status: 'missing',
          description: 'Download a refund receipt with its status and type',
          docs: 'receipts',
        },
        {
          name: 'Emails for bank debits and transfers',
          status: 'not_applicable',
          description:
            'Switch on the emails particular methods need, such as debit mandates and transfer instructions',
          note: 'Bank debit and bank transfer emails',
        },
      ],
    },
    {
      name: 'Payment Links',
      features: [
        {
          name: 'Create a link in the Dashboard',
          status: 'supported',
          description:
            'Make a reusable link to a hosted payment page by choosing products, with no code',
          note: 'Payment Links > Create opens a full-screen builder with a live mobile and desktop preview',
          docs: 'payment-links/create',
        },
        {
          name: 'Add a product while creating a link',
          status: 'supported',
          description: 'Create a new product without leaving the link editor',
          note: 'The builder can add a new product inline',
          docs: 'payment-links/create',
        },
        {
          name: 'Link where the buyer chooses the amount',
          status: 'partial',
          description:
            'Make a link for tips or donations with a suggested amount and limits',
          note: 'The builder sets a title and suggested, minimum and maximum amounts; the buyer cannot change the amount',
          docs: 'payment-links/create',
        },
        {
          name: 'Subscription links',
          status: 'supported',
          description:
            'Sell a subscription through a link, with billing starting at checkout',
          note: 'A link for a recurring price starts a subscription when the buyer checks out',
          docs: 'payment-links/create',
        },
        {
          name: 'Recurring donations',
          status: 'partial',
          description:
            'Offer a recurring donation through a link with a donate button',
          note: 'A link can sell a recurring price, but its button always says Subscribe and the amount is fixed',
          docs: 'no-code/get-started',
        },
        {
          name: 'Edit a link',
          status: 'partial',
          description: "Change a link's options after it has been created",
          note: 'The API updates a link; the dashboard can only deactivate it or change its metadata',
          docs: 'payment-links/customize',
        },
        {
          name: 'Limit the number of payments',
          status: 'supported',
          description:
            'Have a link switch itself off after a set number of completed payments',
          note: 'Builder option; the link switches itself off once the limit is reached',
          docs: 'payment-links/customize',
        },
        {
          name: 'Message on a deactivated link',
          status: 'partial',
          description:
            'Replace the default text shown when someone opens a link that is switched off',
          note: 'A message set through the API is shown; the builder has no field for it',
          docs: 'payment-links/customize',
        },
        {
          name: 'Deactivate and reactivate',
          status: 'supported',
          description:
            'Switch a link off so it stops taking payments, and on again later',
          note: "From the link's page in the dashboard",
          docs: 'payment-links/share',
        },
        {
          name: 'Copy and share',
          status: 'supported',
          description: 'Copy the link to share by email, text or social media',
          note: "Copy the URL from the list or from the link's page",
          docs: 'payment-links/share',
        },
        {
          name: 'QR code',
          status: 'missing',
          description:
            'Copy or download a QR code for a link, to share or to let a customer scan and pay in person',
          docs: 'payment-links/share',
        },
        {
          name: 'Collect addresses',
          status: 'partial',
          description:
            'Require a billing address, or billing and shipping, with the countries shipped to',
          note: 'Builder options for billing and shipping addresses; shipping is all countries or none',
          docs: 'payment-links/customize',
        },
        {
          name: 'Shipping rates on a link',
          status: 'missing',
          description: 'Attach one or more shipping rates to a link',
          docs: 'payment-links/customize',
        },
        {
          name: 'Require a phone number',
          status: 'supported',
          description: "Add a required phone field to the link's page",
          note: 'Builder option',
          docs: 'payment-links/customize',
        },
        {
          name: 'Collect names',
          status: 'supported',
          description: 'Ask for a business name, a personal name or both',
          note: 'Builder options for customer names and business names',
          docs: 'payment-links/customize',
        },
        {
          name: 'Collect tax IDs',
          status: 'partial',
          description: 'Ask business buyers for a tax ID',
          note: 'Builder option; the page shows one free-text field with no ID type or format check',
          docs: 'payment-links/customize',
        },
        {
          name: 'Collect tax automatically',
          status: 'missing',
          description:
            "Tick a box to have tax worked out on the link's payments",
          docs: 'payment-links/customize',
        },
        {
          name: 'Require agreement to terms',
          status: 'supported',
          description: "Add a terms of service checkbox to the link's page",
          note: 'Builder option; adds a required checkbox that links to the Terms URL',
          docs: 'payment-links/customize',
        },
        {
          name: 'Custom fields on a link',
          status: 'partial',
          description: "Add text, number or dropdown fields to the link's page",
          note: 'Up to three text fields in the builder; no number or dropdown fields',
          docs: 'payment-links/customize',
        },
        {
          name: 'Promotion codes on a link',
          status: 'missing',
          description: "Let buyers enter a promotion code on the link's page",
          note: 'The builder has the option, but codes are never applied',
          docs: 'payment-links/promotions',
        },
        {
          name: 'Recommended products',
          status: 'missing',
          description:
            'Add optional products a buyer can add to the order before paying',
          docs: 'payment-links/promotions',
        },
        {
          name: 'Adjustable quantity on a link',
          status: 'missing',
          description: 'Let buyers change the quantity, within optional limits',
          note: 'Quantity is fixed at 1',
          docs: 'payment-links/customize',
        },
        {
          name: 'Free trial on a link',
          status: 'partial',
          description:
            'Include a free trial, optionally without asking for a payment method',
          note: 'A price with trial days starts a trial; the builder has no trial option and a wallet approval is still needed',
          docs: 'payment-links/customize',
        },
        {
          name: 'Save payment details on a link',
          status: 'missing',
          description:
            "Tick an option to keep the buyer's payment method for later charges",
          note: 'The builder has the option, but nothing is kept for later charges',
          docs: 'payment-links/customize',
        },
        {
          name: 'Confirmation message',
          status: 'supported',
          description:
            "Show a thank-you page after payment, with the default text or the business's own",
          note: 'Default or custom message, chosen in the builder; English only',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Redirect after payment',
          status: 'supported',
          description:
            "Send the buyer to the business's site after paying instead of a thank-you page",
          note: 'Redirect URL chosen in the builder; UTM codes are not carried over',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Prefilled email parameter',
          status: 'missing',
          description:
            'Add an email to the link URL so the field is already filled in',
          docs: 'payment-links/customize',
        },
        {
          name: 'Prefilled promotion code parameter',
          status: 'missing',
          description:
            'Add a code to the link URL so the discount is already entered',
          docs: 'payment-links/customize',
        },
        {
          name: 'Prefilled amount parameter',
          status: 'missing',
          description:
            'Set the starting amount of a pay-what-you-want link from the URL',
          docs: 'payment-links/customize',
        },
        {
          name: 'Language parameter',
          status: 'missing',
          description: 'Force the page language from the link URL',
          docs: 'payment-links/customize',
        },
        {
          name: 'Reference parameter',
          status: 'missing',
          description:
            "Attach the business's own reference to a payment from the link URL, for reconciliation",
          docs: 'payment-links/url-parameters',
        },
        {
          name: 'UTM tracking',
          status: 'missing',
          description:
            'Add UTM codes to a link and get them back on the redirect URL after payment',
          docs: 'payment-links/url-parameters',
        },
        {
          name: 'URL parameter builder',
          status: 'missing',
          description:
            'Build a link with parameters from a menu instead of typing them',
          docs: 'payment-links/url-parameters',
        },
        {
          name: 'Link analytics',
          status: 'missing',
          description: "See a link's views, sales, revenue and recent payments",
          note: 'The Payments and analytics tab is an empty placeholder',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Refund from the Dashboard',
          status: 'missing',
          description: 'Refund a payment in full or in part, with a reason',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Bulk refunds',
          status: 'missing',
          description: 'Select many payments and refund them in full at once',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Branding on links',
          status: 'partial',
          description:
            "Apply the account's logo, colours, font and shapes to link pages",
          note: 'Link pages show the business name and logo; no colours, font or shapes',
          docs: 'payment-links/customize',
        },
        {
          name: 'Policies and contact details on links',
          status: 'partial',
          description:
            'Show return, refund and legal policies and support details on link pages',
          note: 'Terms and privacy links are shown; no return or refund policy and no support details',
          docs: 'payment-links/customize',
        },
        {
          name: 'Links for connected accounts',
          status: 'missing',
          description:
            "Split a link's payment with a connected account by taking a fee",
          note: 'Not offered in the builder; fee and transfer settings sent by API are stored only',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Portal link for link subscribers',
          status: 'missing',
          description:
            'Give buyers of a subscription link a way to sign in and manage it',
          docs: 'payment-links/post-payment',
        },
        {
          name: 'Links from the mobile app',
          status: 'missing',
          description: 'Create a payment link in a phone app',
          docs: 'payment-links/create',
        },
        {
          name: 'Local currency on links',
          status: 'not_applicable',
          description: "Convert a link's prices to the buyer's own currency",
          note: 'Needs fiat payments; buyers pay in USDC',
          docs: 'payment-links/create',
        },
      ],
    },
    {
      name: 'Discounts',
      features: [
        {
          name: 'Coupons',
          status: 'missing',
          description: 'Create a percentage or fixed-amount discount',
          note: 'Coupons and promotion codes cannot be created',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Coupon redemption limits',
          status: 'missing',
          description:
            'Cap how often a coupon can be used and set the last day it applies',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Coupons for chosen products',
          status: 'missing',
          description: 'Restrict a coupon to a list of products',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Promotion codes',
          status: 'missing',
          description: 'Put one or more customer-facing codes on a coupon',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Code for one customer',
          status: 'missing',
          description: 'Make a code usable by a single customer only',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Code for first orders only',
          status: 'missing',
          description:
            'Make a code work only for a buyer who has not paid before',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Minimum order for a code',
          status: 'missing',
          description:
            'Require an order of at least a given amount before a code applies',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Code expiry and redemption cap',
          status: 'missing',
          description: 'Give a code its own end date and usage limit',
          docs: 'payments/checkout/discounts',
        },
        {
          name: 'Deactivate or delete a code or coupon',
          status: 'missing',
          description: 'Stop a code or coupon from being used on new orders',
          docs: 'payments/checkout/discounts',
        },
      ],
    },
    {
      name: 'Shipping',
      features: [
        {
          name: 'Shipping rates',
          status: 'missing',
          description:
            'Create named shipping rates with a fixed amount and an optional delivery estimate',
          docs: 'payments/during-payment/charge-shipping',
        },
        {
          name: 'Archive a shipping rate',
          status: 'missing',
          description: 'Retire a shipping rate and bring it back later',
          docs: 'payments/during-payment/charge-shipping',
        },
        {
          name: 'Shipping choice at checkout',
          status: 'missing',
          description: 'Let the buyer pick between shipping options',
          note: 'Options are stored on the session but are neither shown nor charged',
          docs: 'payments/during-payment/charge-shipping',
        },
        {
          name: 'Shipping rate defined inline',
          status: 'missing',
          description:
            'Offer a shipping option described on the session itself',
          docs: 'payments/during-payment/charge-shipping',
        },
        {
          name: 'Delivery estimates',
          status: 'missing',
          description: 'Show a delivery window beside each shipping option',
          docs: 'payments/during-payment/charge-shipping',
        },
        {
          name: 'Tax on shipping',
          status: 'missing',
          description:
            'Have tax worked out on the shipping fee and shown in the total',
          docs: 'payments/during-payment/charge-shipping',
        },
        {
          name: 'Shipping details on the payment',
          status: 'missing',
          description: "See the address a buyer entered on the payment's page",
          note: 'The address is saved to the session and customer but not shown in the dashboard',
          docs: 'payment-links/customize',
        },
        {
          name: 'Shipping options by address',
          status: 'missing',
          description:
            'Change the options offered once the buyer has entered an address',
          docs: 'payments/checkout/custom-shipping-options',
        },
      ],
    },
    {
      name: 'Tax',
      features: [
        {
          name: 'Automatic tax',
          status: 'missing',
          description:
            "Have tax calculated from the buyer's address and added to the total",
          note: 'Tax is never added to a total',
          docs: 'payments/checkout/taxes',
        },
        {
          name: 'Tax shown per payment',
          status: 'missing',
          description: 'See the tax worked out for each payment',
          docs: 'payments/checkout/taxes',
        },
        {
          name: 'Tax settings and default tax code',
          status: 'missing',
          description:
            'Set a default product tax category and whether prices include tax',
          docs: 'payments/checkout/taxes',
        },
        {
          name: 'Manual tax rates',
          status: 'missing',
          description:
            'Create tax rates by hand, with a name, percentage and region',
          docs: 'payments/checkout/use-manual-tax-rates',
        },
        {
          name: 'Fixed tax rate on a checkout',
          status: 'missing',
          description:
            'Charge a known tax rate on an item or on a subscription',
          docs: 'payments/checkout/use-manual-tax-rates',
        },
        {
          name: 'Tax rate matched to the address (deprecated)',
          status: 'missing',
          description:
            "Have one of several tax rates picked by the buyer's address",
          docs: 'payments/checkout/use-manual-tax-rates',
        },
        {
          name: 'Tax report exports',
          status: 'missing',
          description: 'Download tax files per line and per session for filing',
          docs: 'payments/checkout/use-manual-tax-rates',
        },
        {
          name: 'Merchant of record',
          status: 'missing',
          description:
            'Hand tax registration, filing and buyer support for digital goods to the provider',
          docs: 'payments/checkout/taxes',
        },
        {
          name: 'Tax display on mobile app checkout',
          status: 'missing',
          description:
            'Choose how tax is shown on a checkout opened from a mobile app',
        },
      ],
    },
    {
      name: 'Subscriptions at checkout',
      features: [
        {
          name: 'Free trial',
          status: 'partial',
          description: 'Start a subscription with a free trial of a set length',
          note: 'A recurring price with trial days starts the subscription on trial; trial settings on the session do nothing',
          docs: 'payments/checkout/free-trials',
        },
        {
          name: 'Trial without payment details',
          status: 'missing',
          description:
            'Let the buyer start a trial without giving a payment method',
          docs: 'payments/checkout/free-trials',
        },
        {
          name: 'What happens when a trial ends unpaid',
          status: 'missing',
          description:
            'Choose to cancel or pause the subscription if no payment method was added',
          docs: 'payments/checkout/free-trials',
        },
        {
          name: 'Trial ending reminder email',
          status: 'missing',
          description:
            'Email the buyer before the trial ends, with a link for adding payment details',
          docs: 'payments/checkout/free-trials',
        },
        {
          name: 'Resume a paused trial in the portal',
          status: 'missing',
          description:
            'Let the buyer restart a paused subscription by adding a payment method',
          docs: 'payments/checkout/free-trials',
        },
        {
          name: 'Billing date',
          status: 'missing',
          description:
            'Fix the day a subscription renews, with or without a prorated first charge',
          docs: 'payments/checkout/billing-cycle',
        },
        {
          name: 'One subscription per customer',
          status: 'missing',
          description:
            'Send a buyer who already subscribes elsewhere instead of letting them subscribe twice',
          docs: 'payments/checkout/limit-subscriptions',
        },
        {
          name: 'Paid introductory price (preview)',
          status: 'missing',
          description:
            'Charge a lower price for the first periods, then move to the regular price',
          docs: 'payments/checkout/trial-offers',
        },
        {
          name: 'Update payment details with checkout',
          status: 'missing',
          description:
            'Send a subscriber to a checkout page that only collects a new payment method',
          docs: 'payments/checkout/subscriptions/update-payment-details',
        },
        {
          name: 'Portal link after signup',
          status: 'missing',
          description:
            'Give a new subscriber a button to the customer portal from the success page',
          docs: 'payments/checkout/build-subscriptions',
        },
        {
          name: 'Default billing mode',
          status: 'missing',
          description:
            'Choose which billing mode subscriptions made in the Dashboard use',
        },
        {
          name: 'Prepaid usage credits (preview)',
          status: 'missing',
          description:
            'Sell credit packs that are added to a usage-billing contract after payment',
          docs: 'payments/checkout/metronome-credit-purchases',
        },
      ],
    },
    {
      name: 'Language and currency',
      features: [
        {
          name: 'Automatic language',
          status: 'missing',
          description: "Show the page in the language of the buyer's browser",
          note: 'The page is in English only',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Fixed language',
          status: 'missing',
          description:
            'Force one language for a session whatever the browser says',
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Local number and currency formats',
          status: 'missing',
          description: "Format amounts the way the buyer's language expects",
          docs: 'payments/checkout/custom-components',
        },
        {
          name: 'Pay in local currency (Adaptive Pricing)',
          status: 'not_applicable',
          description:
            'Let buyers see and pay prices converted to their own currency, switched on in settings',
          note: 'Needs fiat payments; buyers pay in USDC',
          docs: 'payments/checkout/localize-prices/adaptive-pricing',
        },
        {
          name: 'Prices set by hand per currency',
          status: 'not_applicable',
          description:
            "Give one price fixed amounts in several currencies and show the buyer's own",
          note: 'USDC is the only currency',
          docs: 'payments/checkout/localize-prices/manual-currency-prices',
        },
        {
          name: 'Force the session currency',
          status: 'not_applicable',
          description: 'Pin a session to one currency wherever the buyer is',
          note: 'USDC is the only currency',
          docs: 'payments/checkout/localize-prices/manual-currency-prices',
        },
        {
          name: 'Refund in the currency paid',
          status: 'not_applicable',
          description:
            'Refund the buyer the exact amount they paid in their own currency',
          note: 'Needs fiat currency conversion',
          docs: 'payments/checkout/localize-prices/adaptive-pricing',
        },
        {
          name: 'Currency selector',
          status: 'not_applicable',
          description:
            'Let the buyer switch between the local and the original currency near the total',
          note: 'Needs fiat currency conversion',
          docs: 'payments/checkout/localize-prices/adaptive-pricing',
        },
      ],
    },
    {
      name: 'Payment methods',
      features: [
        {
          name: 'Payment methods switched on in settings',
          status: 'missing',
          description: 'Turn each payment method on or off without code',
          note: 'USDC on Solana is the only method and there is no settings screen for it',
          docs: 'payments/checkout/payment-methods',
        },
        {
          name: 'Preview of methods shown',
          status: 'missing',
          description:
            'Check which payment methods a given buyer or payment would be offered',
          docs: 'payments/advanced/dashboard-payment-methods',
        },
        {
          name: 'Methods for one session',
          status: 'missing',
          description: 'List the payment methods to offer on a single checkout',
          docs: 'payments/checkout/payment-methods',
        },
        {
          name: 'Custom payment methods',
          status: 'missing',
          description:
            'Add a method the provider does not process, by redirecting to it',
          docs: 'payments/checkout/payment-methods',
        },
        {
          name: 'Block card brands',
          status: 'not_applicable',
          description: 'Refuse chosen card brands with a message to the buyer',
          note: 'Card brands',
          docs: 'payments/checkout/customization/card-brands',
        },
        {
          name: 'One-click wallet buttons',
          status: 'not_applicable',
          description: 'Show Apple Pay, Google Pay and similar buttons',
          note: 'Apple Pay and Google Pay are card wallets',
          docs: 'payments/checkout/express-checkout-element',
        },
        {
          name: 'Delayed payment handling',
          status: 'not_applicable',
          description:
            'Deal with methods that confirm days later, with separate success and failure events',
          note: 'Only bank methods confirm days later',
          docs: 'checkout/fulfillment',
        },
      ],
    },
    {
      name: 'Saved payment details',
      features: [
        {
          name: 'Save the method used for later charges',
          status: 'missing',
          description:
            'Keep the payment method from a one-off purchase to charge it again later',
          docs: 'payments/checkout/save-during-payment',
        },
        {
          name: 'Save my details checkbox',
          status: 'missing',
          description:
            'Let the buyer choose to have their payment method remembered',
          docs: 'payments/checkout/save-during-payment',
        },
        {
          name: 'Saved methods shown to returning buyers',
          status: 'missing',
          description:
            'Show a returning customer their stored methods so they can pay in one step',
          docs: 'payments/checkout/save-customer-payment-methods',
        },
        {
          name: 'Remove a saved method at checkout',
          status: 'missing',
          description:
            'Let the buyer delete a stored method from the checkout page',
          docs: 'payments/checkout/save-during-payment',
        },
        {
          name: 'Save details without paying',
          status: 'missing',
          description: 'Collect a payment method now and charge it later',
          docs: 'payments/checkout/save-and-reuse',
        },
        {
          name: 'Saved-details network across merchants',
          status: 'not_applicable',
          description:
            'Let returning buyers fill in payment details with a one-time code on any merchant',
          note: 'Stores card and bank details',
          docs: 'checkout/embedded/quickstart',
        },
      ],
    },
    {
      name: 'Abandoned carts',
      features: [
        {
          name: 'Notice of an abandoned checkout',
          status: 'missing',
          description: 'Learn when a checkout expires without being paid',
          note: 'Sessions do not expire by themselves, so the event is sent only after a manual expire',
          docs: 'payments/checkout/abandoned-carts',
        },
        {
          name: 'Recovery link',
          status: 'missing',
          description:
            'Get a link that reopens a copy of an expired checkout, to send to the buyer',
          docs: 'payments/checkout/abandoned-carts',
        },
        {
          name: 'Promotion codes on a recovered checkout',
          status: 'missing',
          description:
            'Let the reopened checkout accept a promotion code as an incentive',
          docs: 'payments/checkout/abandoned-carts',
        },
        {
          name: 'Recovery tracking',
          status: 'missing',
          description:
            'Tell that a completed checkout came from a recovery link',
          docs: 'payments/checkout/abandoned-carts',
        },
        {
          name: 'Emails only for buyers who agreed',
          status: 'missing',
          description:
            "Get an abandoned buyer's email only when they ticked the consent box",
          docs: 'payments/checkout/compliant-promotional-emails',
        },
        {
          name: 'Promotional email settings',
          status: 'missing',
          description:
            'Switch on collecting consent for recovery and promotional emails in settings',
        },
      ],
    },
    {
      name: 'Paid invoices',
      features: [
        {
          name: 'Invoice for a one-time payment',
          status: 'missing',
          description:
            'Create a paid, itemised invoice after each one-off payment',
          note: 'invoice_creation is stored but no invoice is made',
          docs: 'receipts',
        },
        {
          name: 'Invoice PDF option on a link',
          status: 'missing',
          description:
            'Tick an option in the link editor to make an invoice PDF after payment',
          docs: 'receipts',
        },
        {
          name: 'Invoice summary email',
          status: 'missing',
          description:
            'Email the buyer a summary with links to the invoice and receipt PDFs',
          docs: 'receipts',
        },
        {
          name: 'Custom invoice details',
          status: 'missing',
          description:
            'Add a description, footer, custom fields and tax IDs to the invoice',
          docs: 'receipts',
        },
        {
          name: 'Buyer details on the invoice',
          status: 'missing',
          description:
            'Show the addresses, phone and tax ID collected at checkout on the invoice',
          docs: 'receipts',
        },
        {
          name: 'Invoice language',
          status: 'missing',
          description: "Write the invoice in the customer's language",
          docs: 'receipts',
        },
      ],
    },
    {
      name: 'Custom domain',
      features: [
        {
          name: 'Custom domain for hosted pages',
          status: 'partial',
          description:
            "Serve checkout and payment links from the business's own domain",
          note: "A self-hosted instance serves its pages on the operator's own domain; no domain setting in the dashboard",
          docs: 'payments/checkout/custom-domains',
        },
        {
          name: 'Guided DNS setup',
          status: 'missing',
          description:
            'Follow step-by-step DNS instructions and copy the record values from settings',
          docs: 'payments/checkout/custom-domains',
        },
        {
          name: 'Automatic verification and TLS',
          status: 'missing',
          description:
            'Have the domain checked, given a certificate and switched on with no further steps',
          docs: 'payments/checkout/custom-domains',
        },
        {
          name: 'Domain status and ready notice',
          status: 'missing',
          description:
            'See whether a domain is still being set up and be told when it is ready',
          docs: 'payments/checkout/custom-domains',
        },
        {
          name: 'Choose when to switch over',
          status: 'missing',
          description: 'Add a domain without making it live straight away',
          docs: 'payments/checkout/custom-domains',
        },
        {
          name: 'Remove a custom domain',
          status: 'missing',
          description: "Go back to the provider's default domain",
          docs: 'payments/checkout/custom-domains',
        },
        {
          name: 'Custom domains with connected accounts',
          status: 'missing',
          description:
            "Use the platform's or the connected account's domain depending on the charge",
          docs: 'payments/checkout/custom-domains',
        },
      ],
    },
    {
      name: 'Product catalogue',
      features: [
        {
          name: 'Create a product in the Dashboard',
          status: 'supported',
          description:
            'Add a product with a name, description, image and unit label',
          note: 'Product Catalog > Create: name, description, image URL, unit label and one price; no tax code',
          docs: 'no-code/customer-portal',
        },
        {
          name: 'Copy a product to live mode',
          status: 'missing',
          description: 'Copy a test product to live mode from its page',
          note: 'Test and live are separate instances',
          docs: 'payments/checkout/client',
        },
        {
          name: 'Statement descriptor per product',
          status: 'not_applicable',
          description: "Set the text shown on the buyer's bank statement",
          note: 'No card or bank statement',
          docs: 'no-code/customer-portal',
        },
      ],
    },
    {
      name: 'No-code invoices',
      features: [
        {
          name: 'Create and send an invoice',
          status: 'missing',
          description:
            'Build an invoice in an editor with a customer, items and prices, then send it',
          note: 'Create invoice is disabled in the dashboard',
          docs: 'no-code/get-started',
        },
        {
          name: 'One-time items and saved products',
          status: 'missing',
          description:
            'Add a one-off item to an invoice or save it as a product to reuse',
          docs: 'no-code/get-started',
        },
        {
          name: 'Currency and tax display per invoice',
          status: 'missing',
          description:
            "Choose an invoice's currency and whether prices show with or without tax",
          docs: 'no-code/get-started',
        },
        {
          name: 'Tax rate, coupon and supply date per item',
          status: 'missing',
          description:
            'Add a tax rate, a discount or a supply date to an invoice line',
          docs: 'no-code/get-started',
        },
        {
          name: 'Memo',
          status: 'missing',
          description: 'Add a note to the customer and edit it later',
          docs: 'no-code/get-started',
        },
        {
          name: 'Delivery options',
          status: 'missing',
          description:
            'Email the invoice, send a payment page link by hand, or charge a stored method',
          docs: 'no-code/get-started',
        },
        {
          name: 'Scheduled sending',
          status: 'missing',
          description:
            'Pick a future date for the invoice to be finalised and sent',
          docs: 'no-code/get-started',
        },
        {
          name: 'Custom fields on an invoice',
          status: 'missing',
          description: 'Add labelled values such as a purchase order number',
          docs: 'no-code/get-started',
        },
        {
          name: 'Review and extra recipients',
          status: 'missing',
          description:
            'Review an invoice before sending and add more email recipients',
          docs: 'no-code/get-started',
        },
        {
          name: 'Drafts',
          status: 'missing',
          description:
            'Keep an unfinished invoice as a draft, and delete drafts',
          docs: 'no-code/get-started',
        },
        {
          name: 'Hosted invoice page',
          status: 'missing',
          description:
            'Give the customer a page where they pay the invoice and download it',
          note: 'hosted_invoice_url is always null',
          docs: 'no-code/invoices',
        },
        {
          name: 'Invoice PDF',
          status: 'missing',
          description: 'Produce a PDF of the invoice',
          docs: 'no-code/invoices',
        },
        {
          name: 'Invoice branding',
          status: 'missing',
          description:
            'Show the business details, logo and colours on invoices',
          docs: 'no-code/invoices',
        },
        {
          name: 'Invoice template',
          status: 'missing',
          description:
            'Set a default memo, footer, numbering scheme and payment terms',
          docs: 'no-code/invoices',
        },
        {
          name: 'Payment methods per invoice template',
          status: 'missing',
          description: 'Choose which methods customers can pay invoices with',
          docs: 'no-code/invoices',
        },
        {
          name: 'Invoice tracking',
          status: 'partial',
          description: "Follow each invoice's status and filter the list",
          note: 'The Invoices list shows each status, with All, Draft, Open and Paid filters; no date or amount filters',
          docs: 'no-code/get-started',
        },
        {
          name: 'Reminder emails',
          status: 'missing',
          description: 'Email the customer when a due date is near',
          docs: 'no-code/invoices',
        },
        {
          name: 'Automatic charging',
          status: 'partial',
          description:
            "Charge the customer's stored method when an invoice is due",
          note: "Subscription invoices are collected from the wallet's approval when due; one-off invoices are not",
          docs: 'no-code/invoices',
        },
        {
          name: 'Automatic collection',
          status: 'partial',
          description: 'Have unpaid invoices retried and chased',
          note: 'Failed subscription invoices are retried a set number of times; no reminder emails and no settings',
          docs: 'no-code/invoices',
        },
        {
          name: 'Duplicate an invoice',
          status: 'missing',
          description: 'Copy an invoice and edit it for another customer',
          docs: 'payment-links',
        },
        {
          name: 'Language per customer',
          status: 'missing',
          description: "Set the language a customer's invoices are written in",
          note: "A customer's language is stored but nothing is written in it",
          docs: 'payment-links',
        },
        {
          name: 'Partial payments and payment plans',
          status: 'missing',
          description: 'Collect an invoice in parts',
          docs: 'payment-links',
        },
        {
          name: 'Bank payment reconciliation',
          status: 'not_applicable',
          description: 'Match incoming bank transfers to invoices',
          note: 'Bank transfers only',
          docs: 'no-code/invoices',
        },
      ],
    },
    {
      name: 'No-code subscriptions',
      features: [
        {
          name: 'Create a subscription by hand',
          status: 'missing',
          description:
            'Subscribe a customer from the Dashboard, with products, dates and a billing day',
          note: 'Create subscription is disabled; subscriptions start from checkout, a link or the API',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Tax, coupon, trial and metadata on creation',
          status: 'missing',
          description:
            'Add tax, a discount, a free trial or metadata when creating a subscription',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Subscriber emails',
          status: 'missing',
          description:
            'Set up reminder and notification emails for subscribers',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Edit a subscription',
          status: 'missing',
          description: 'Change a subscription from its page',
          note: 'Only metadata can be changed',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Cancel with options',
          status: 'partial',
          description:
            'Cancel now, at period end or on a date, optionally refunding the last payment',
          note: 'Cancel now or at period end, and undo a scheduled cancel; no date, refund or credit note options',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Pause collection',
          status: 'missing',
          description: 'Stop collecting for a while or until a date',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Payment update link',
          status: 'missing',
          description:
            "Make a link the customer uses to change the subscription's payment method",
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Usage billing without code',
          status: 'missing',
          description: 'Track usage elsewhere and raise an invoice each cycle',
          docs: 'no-code/subscriptions',
        },
        {
          name: 'Subscriptions in the mobile app',
          status: 'missing',
          description: 'Create and cancel subscriptions from a phone app',
          docs: 'no-code/subscriptions',
        },
      ],
    },
    {
      name: 'Customer portal',
      features: [
        {
          name: 'Portal login link',
          status: 'missing',
          description:
            'Switch on one shareable link where customers sign in to manage their billing',
          note: 'There is no customer portal',
          docs: 'no-code/customer-portal',
        },
        {
          name: 'Email sign-in',
          status: 'missing',
          description:
            'Let a customer enter their email and get a link that opens their portal',
          docs: 'no-code/customer-portal',
        },
        {
          name: 'Prefilled email on the login link',
          status: 'missing',
          description:
            "Fill in the email on the portal's login page from the URL",
          docs: 'no-code/customer-portal',
        },
        {
          name: 'Portal settings',
          status: 'missing',
          description: 'Choose what customers are allowed to do in the portal',
          docs: 'no-code/customer-portal',
        },
        {
          name: 'What customers can do',
          status: 'missing',
          description:
            'Let customers update details and payment methods, pay invoices and manage subscriptions',
          docs: 'no-code/get-started',
        },
        {
          name: 'Update phone number in the portal',
          status: 'missing',
          description: 'Let customers change their phone number themselves',
          docs: 'payments/checkout/phone-numbers',
        },
        {
          name: 'Portal branding',
          status: 'missing',
          description: 'Show the logo, colours and business name in the portal',
          docs: 'no-code/customer-portal',
        },
        {
          name: "Portal session from the merchant's site",
          status: 'missing',
          description:
            'Send a signed-in customer straight into the portal and back afterwards',
          docs: 'payments/checkout/build-subscriptions',
        },
        {
          name: 'Default return link',
          status: 'missing',
          description: 'Set where the portal sends customers when they leave',
          docs: 'payments/checkout/build-subscriptions',
        },
      ],
    },
    {
      name: 'Revenue recovery',
      features: [
        {
          name: 'Recovery dashboard',
          status: 'missing',
          description:
            'See how many failed payments were recovered, how, and why they failed',
          docs: 'no-code/get-started',
        },
        {
          name: 'Automatic retries',
          status: 'partial',
          description: 'Retry failed payments at times chosen to succeed',
          note: 'Failed renewal payments are retried on a fixed schedule; no smart timing and no settings',
          docs: 'no-code/get-started',
        },
        {
          name: 'Failed payment emails',
          status: 'missing',
          description: 'Email customers when a payment fails',
          docs: 'no-code/get-started',
        },
        {
          name: 'Recovery automations',
          status: 'missing',
          description: 'Build custom follow-up steps for failed payments',
          docs: 'no-code/get-started',
        },
      ],
    },
    {
      name: 'No-code payouts',
      features: [
        {
          name: 'Create a connected account and onboarding link',
          status: 'supported',
          description:
            'Create an account for a seller in the Dashboard and get an onboarding link to send them',
          note: 'Connect > Accounts > Create gives a one-time onboarding link to copy and send',
          docs: 'no-code/payout',
        },
        {
          name: 'Onboarding form branding',
          status: 'partial',
          description:
            'Set the colour and logos sellers see on the onboarding form',
          note: "The form shows the platform's logo and name; its colours are fixed",
          docs: 'no-code/payout',
        },
        {
          name: 'Add funds to the balance',
          status: 'supported',
          description: 'Top up the platform balance from the Dashboard',
          note: "Balances > Add funds: send USDC to the platform's deposit address and the page confirms receipt",
          docs: 'no-code/payout',
        },
        {
          name: 'Top-up history',
          status: 'supported',
          description: 'See each top-up and its details',
          note: 'Balances and Transactions have a Top-ups tab, with a detail panel for each top-up',
          docs: 'no-code/payout',
        },
        {
          name: 'Send funds to a connected account',
          status: 'supported',
          description:
            "Move money from the platform balance to a seller from the seller's page",
          note: "Add funds on a connected account's page moves USDC from the platform balance",
          docs: 'no-code/payout',
        },
        {
          name: 'Payout schedule per account',
          status: 'missing',
          description: 'Change how often a connected account is paid out',
          note: 'Each payout is made by hand and signed with the platform wallet',
          docs: 'no-code/payout',
        },
        {
          name: 'Bank account verification',
          status: 'not_applicable',
          description: 'Verify a funding bank account with two small deposits',
          note: 'Verifies a bank account',
          docs: 'no-code/payout',
        },
      ],
    },
    {
      name: 'No-code quotes',
      features: [
        {
          name: 'Create a quote',
          status: 'missing',
          description:
            'Build a price estimate with a customer, items, an optional coupon and an expiry date',
          docs: 'no-code/quotes',
        },
        {
          name: 'Memo, header and footer',
          status: 'missing',
          description:
            'Add a memo and custom header and footer text to a quote',
          docs: 'no-code/quotes',
        },
        {
          name: 'Quote template',
          status: 'missing',
          description: 'Set default header and footer text for future quotes',
          docs: 'no-code/quotes',
        },
        {
          name: 'Preview and finalise',
          status: 'missing',
          description: 'Download a preview PDF, then finalise the quote',
          docs: 'no-code/quotes',
        },
        {
          name: 'Quote PDF',
          status: 'missing',
          description: 'Download the final PDF to send to the customer',
          docs: 'no-code/quotes',
        },
        {
          name: 'Convert to an invoice',
          status: 'missing',
          description:
            'Mark a quote accepted and get a draft invoice to edit and send',
          docs: 'no-code/quotes',
        },
        {
          name: 'Convert to a subscription',
          status: 'missing',
          description: 'Turn a quote with recurring items into a subscription',
          docs: 'no-code/quotes',
        },
      ],
    },
    {
      name: 'Buy button',
      features: [
        {
          name: 'Buy button from a link',
          status: 'missing',
          description:
            'Turn a payment link into a button and copy its embed code for a website',
          docs: 'payment-links/buy-button',
        },
        {
          name: 'Button or card layout',
          status: 'missing',
          description: 'Choose a plain button or a card that shows the product',
          docs: 'payment-links/buy-button',
        },
        {
          name: 'Button colours, shapes and fonts',
          status: 'missing',
          description: 'Match the button to the look of the website',
          docs: 'payment-links/buy-button',
        },
        {
          name: 'Button language',
          status: 'missing',
          description:
            'Set the language of the button and of the page it opens',
          docs: 'payment-links/buy-button',
        },
        {
          name: 'Button call to action',
          status: 'missing',
          description: 'Change the wording on the button',
          docs: 'payment-links/buy-button',
        },
        {
          name: 'Reference and email attributes',
          status: 'missing',
          description:
            "Pass the business's reference and a locked email from the page to the checkout",
          docs: 'payment-links/buy-button',
        },
        {
          name: 'Known customer on a buy button',
          status: 'missing',
          description: "Open the button's checkout for a signed-in customer",
          docs: 'payment-links/buy-button',
        },
      ],
    },
    {
      name: 'Pricing table',
      features: [
        {
          name: 'Pricing table builder',
          status: 'missing',
          description:
            'Build a table of plans in the Dashboard and copy embed code that leads to checkout',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Products and intervals',
          status: 'missing',
          description:
            'Show several products, each with prices for different billing intervals',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Highlighted plan',
          status: 'missing',
          description: 'Mark one product as the recommended one',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Table look',
          status: 'missing',
          description:
            "Set the table's language, colours, font and button design",
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Feature lists',
          status: 'missing',
          description: "List each product's selling points in the table",
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Custom call to action',
          status: 'missing',
          description:
            'Give one product a button that goes to any link, such as contact sales',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Payment settings',
          status: 'missing',
          description:
            'Choose what the checkout collects and offers for each price in the table',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Confirmation or redirect',
          status: 'missing',
          description:
            'Show a thank-you page or send buyers back to the site after purchase',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Trials in a pricing table',
          status: 'missing',
          description: 'Offer a free trial per price',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Email, reference and customer attributes',
          status: 'missing',
          description:
            "Pass the buyer's email, a reference or a signed-in customer from the page",
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Edit a live table',
          status: 'missing',
          description:
            'Change products and settings and have the embedded table update by itself',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Portal set-up in the builder',
          status: 'missing',
          description:
            'Set up the customer portal as a step of creating the table',
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Lost benefits on cancel',
          status: 'missing',
          description:
            "Show a product's features as what a subscriber gives up when cancelling",
          docs: 'payments/checkout/pricing-table',
        },
        {
          name: 'Local currency in a table',
          status: 'not_applicable',
          description: "Show the table's prices in the buyer's own currency",
          note: 'USDC is the only currency',
          docs: 'payments/checkout/pricing-table',
        },
      ],
    },
    {
      name: 'In-person',
      features: [
        {
          name: 'Dashboard mobile app',
          status: 'missing',
          description:
            'Create invoices, payment links and subscriptions and take payments from a phone',
          docs: 'no-code/get-started',
        },
        {
          name: 'Tap to Pay in the Dashboard app',
          status: 'not_applicable',
          description: 'Take contactless card payments on a phone',
          note: 'Contactless card payments',
          docs: 'no-code/in-person',
        },
        {
          name: 'Ready-made point-of-sale app',
          status: 'not_applicable',
          description: 'Take in-person card payments with a dedicated app',
          note: 'In-person card payments',
          docs: 'no-code/in-person',
        },
        {
          name: 'Card reader without an app',
          status: 'not_applicable',
          description: 'Type an amount on a card reader and take payment',
          note: 'Card reader',
          docs: 'no-code/in-person',
        },
        {
          name: 'Manual card entry',
          status: 'not_applicable',
          description: "Type a customer's card details into the mobile app",
          note: 'Card details',
          docs: 'no-code/in-person',
        },
      ],
    },
  ],
};
