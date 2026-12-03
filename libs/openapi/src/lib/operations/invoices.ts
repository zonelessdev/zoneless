import {
  CreateInvoiceSchema,
  FinalizeInvoiceSchema,
  ListInvoicesSchema,
  MarkInvoiceUncollectibleSchema,
  PayInvoiceSchema,
  RetrieveInvoiceSchema,
  UpdateInvoiceSchema,
  VoidInvoiceSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Invoices';
const EXAMPLE_PATH = { invoice: 'in_z_1RvK8pQ2eZvKYlo2Hn4mWx9c' };

export const INVOICE_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/invoices',
    tag: TAG,
    summary: 'Create an invoice',
    description:
      'Creates a draft invoice for a given customer. The invoice remains a draft until you finalize it, which allows you to pay or send the invoice to your customer.',
    body: CreateInvoiceSchema,
    response: { type: 'Invoice' },
    status: 201,
    example: { params: { customer: 'cus_z_TpL8wQkR3nVmY' } },
    returns:
      'Returns the invoice object. Raises an error if the customer ID provided is invalid.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/create',
  },
  {
    method: 'post',
    path: '/v1/invoices/{invoice}/finalize',
    tag: TAG,
    summary: 'Finalize an invoice',
    description:
      'Drafts are finalized automatically before sending and attempting payment on invoices. Use this method to finalize a draft invoice manually.',
    body: FinalizeInvoiceSchema,
    response: { type: 'Invoice' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns an invoice object with `status=open`, or `paid` if the amount due is zero.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/finalize',
  },
  {
    method: 'post',
    path: '/v1/invoices/{invoice}/mark_uncollectible',
    tag: TAG,
    summary: 'Mark an invoice as uncollectible',
    description:
      'Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.',
    body: MarkInvoiceUncollectibleSchema,
    response: { type: 'Invoice' },
    example: { path: EXAMPLE_PATH },
    returns: 'Returns the invoice object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/mark_uncollectible',
  },
  {
    method: 'post',
    path: '/v1/invoices/{invoice}/pay',
    tag: TAG,
    summary: 'Pay an invoice',
    description:
      'Payment is collected automatically on invoices for customers on subscriptions. Use this endpoint to attempt payment on an invoice outside of the normal collection schedule. Collection settles in USDC on Solana.',
    body: PayInvoiceSchema,
    response: { type: 'Invoice' },
    example: { path: EXAMPLE_PATH },
    returns: 'Returns the invoice object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/pay',
  },
  {
    method: 'post',
    path: '/v1/invoices/{invoice}/void',
    tag: TAG,
    summary: 'Void an invoice',
    description:
      'Marks a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to deletion, but it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.',
    body: VoidInvoiceSchema,
    response: { type: 'Invoice' },
    example: { path: EXAMPLE_PATH },
    returns: 'Returns the voided invoice object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/void',
  },
  {
    method: 'post',
    path: '/v1/invoices/{invoice}',
    tag: TAG,
    summary: 'Update an invoice',
    description:
      'Draft invoices are fully editable. Once an invoice is finalized, monetary values and `collection_method` become uneditable. To stop automatic finalization, payment reattempts and reminders, pass `auto_advance=false`.',
    body: UpdateInvoiceSchema,
    response: { type: 'Invoice' },
    example: {
      path: EXAMPLE_PATH,
      params: { metadata: { order_id: '9284' } },
    },
    returns: 'Returns the invoice object.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/update',
  },
  {
    method: 'get',
    path: '/v1/invoices/{invoice}',
    tag: TAG,
    summary: 'Retrieve an invoice',
    description: 'Retrieves the invoice with the given ID.',
    query: RetrieveInvoiceSchema,
    response: { type: 'Invoice' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns an invoice object if a valid invoice ID was provided. Raises an error otherwise.\n\nThe invoice object contains a `lines` hash with the subscriptions and invoice items applied to the invoice, as well as any prorations calculated automatically. Its `next_payment_attempt` attribute is the next time payment will be attempted automatically. For invoices with manual payment collection, that have been closed, or that have reached the maximum number of retries, `next_payment_attempt` is `null`.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/retrieve',
  },
  {
    method: 'delete',
    path: '/v1/invoices/{invoice}',
    tag: TAG,
    summary: 'Delete a draft invoice',
    description:
      'Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized, or if it is for a subscription, it must be voided.',
    response: { type: 'InvoiceDeleted' },
    example: { path: EXAMPLE_PATH },
    returns:
      'A successfully deleted invoice. Otherwise, this call raises an error, such as if the invoice has already been deleted.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/delete',
  },
  {
    method: 'get',
    path: '/v1/invoices',
    tag: TAG,
    summary: 'List all invoices',
    description:
      'Lists all invoices, or the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.',
    query: ListInvoicesSchema,
    response: { list: 'Invoice' },
    example: { params: { limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` invoices, starting after invoice `starting_after`. Each entry in the array is a separate invoice object. If no more invoices are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/invoices/list',
  },
];
