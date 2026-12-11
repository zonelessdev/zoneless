import type { SdkMethod, SdkService } from './SdkServices';

/**
 * Where the docs have the page of each operation. The docs name their pages
 * with these, and the spec gives every operation the address of its page,
 * which an SDK prints beside the method.
 */

export const DOCS_URL = 'https://docs.zoneless.com';

/** The tags whose pages are not at the address their name would give. */
const GROUP_IDS: Record<string, string> = {
  'External Accounts': 'external-wallets',
  'Invoice Items': 'invoiceitems',
  'Subscription Items': 'subscriptionitems',
  'Top-ups': 'topups',
};

/**
 * Pages whose address is not the name of their method. A page keeps the
 * address it has always had.
 */
const PAGE_IDS: Record<string, Record<string, string>> = {
  accounts: { retrieve_current: 'retrieve-current' },
  billing: { monitor_status: 'monitor-status' },
  'checkout-sessions': { 'line-items': 'list-line-items' },
  invoices: { finalize_invoice: 'finalize', void_invoice: 'void' },
  'payment-links': { 'line-items': 'list-line-items' },
  topups: { check_deposits: 'check-deposits' },
};

/** `Account Links` is the `account-links` group of pages. */
export function DocsGroupId(tag: string): string {
  return GROUP_IDS[tag] ?? tag.toLowerCase().replace(/\s/g, '-');
}

/**
 * The page of a method within its group: its name, unless the page has long
 * had another address. A list below an item is named after what it lists.
 */
export function DocsPageId(
  tag: string,
  service: Pick<SdkService<unknown>, 'kind' | 'attribute'>,
  method: Pick<SdkMethod<unknown>, 'name'>
): string {
  const name =
    service.kind === 'list'
      ? service.attribute.replace(/_/g, '-')
      : method.name;
  return PAGE_IDS[DocsGroupId(tag)]?.[name] ?? name;
}

export function DocsUrl(
  tag: string,
  service: Pick<SdkService<unknown>, 'kind' | 'attribute'>,
  method: Pick<SdkMethod<unknown>, 'name'>
): string {
  return `${DOCS_URL}/${DocsGroupId(tag)}/${DocsPageId(tag, service, method)}`;
}
