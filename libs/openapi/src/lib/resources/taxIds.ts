import type { TaxId } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const CUSTOMER = 'cus_z_NffrFeUfNV2Hib';

export const TAX_ID_EXAMPLE: TaxId & { customer: string } = {
  id: 'txi_z_7Hq2MvXc9RtLpN4s',
  object: 'tax_id',
  country: 'DE',
  created: 1778894772,
  customer: CUSTOMER,
  customer_account: null,
  livemode: false,
  owner: {
    account: null,
    application: null,
    customer: CUSTOMER,
    customer_account: null,
    type: 'customer',
  },
  type: 'eu_vat',
  value: 'DE312457896',
  verification: {
    status: 'unavailable',
    verified_address: null,
    verified_name: null,
  },
};

export const TAX_ID_RESOURCE: ApiResource = {
  tag: 'Tax IDs',
  name: 'Tax ID',
  type: 'TaxId',
  description:
    "A tax ID is a number a government gives a business or a person for tax, such as a VAT number. You can add up to five to a [customer](https://docs.zoneless.com/customers), and they're copied onto the invoices you then create for them.",
  notes: [
    {
      variant: 'info',
      title: 'Not verified:',
      text: "Zoneless checks that a tax ID has the format of its type. It doesn't look the tax ID up in a government register, so `verification.status` is always `unavailable`. Verify a tax ID yourself where you have to.",
    },
  ],
  example: TAX_ID_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/tax_ids/object',
};
