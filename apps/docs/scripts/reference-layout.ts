/**
 * The attributes a generated reference page shows first, in this order. The
 * rest sit under "More attributes", in the spec's order. A page that is not
 * listed shows every attribute.
 *
 * This is the one thing about a generated page that is decided here and not
 * in the spec, because it is a choice about the page and not about the API.
 */
export const PRIMARY_ATTRIBUTES: Record<string, Record<string, string[]>> = {
  customers: {
    object: [
      'id',
      'address',
      'balance',
      'created',
      'currency',
      'default_source',
      'delinquent',
      'description',
      'discount',
      'email',
      'invoice_prefix',
      'invoice_settings',
      'metadata',
      'name',
      'next_invoice_sequence',
      'phone',
      'preferred_locales',
      'shipping',
      'sources',
      'subscriptions',
      'tax_exempt',
      'tax_ids',
      'test_clock',
    ],
    create: [
      'address',
      'balance',
      'description',
      'email',
      'invoice_prefix',
      'invoice_settings',
      'metadata',
      'name',
      'next_invoice_sequence',
      'payment_method',
      'phone',
      'preferred_locales',
      'shipping',
      'tax_exempt',
    ],
    update: [
      'address',
      'balance',
      'default_source',
      'description',
      'email',
      'invoice_prefix',
      'invoice_settings',
      'metadata',
      'name',
      'next_invoice_sequence',
      'phone',
      'preferred_locales',
      'shipping',
      'tax_exempt',
    ],
    list: ['email', 'test_clock'],
  },
};
