import { db } from '../modules/Database';
import * as modules from '../Modules';

type Load = (id: string, owner: string) => Promise<unknown>;

const LOADS: [string, Load][] = [
  [
    'a customer',
    (id, owner) => modules.customerModule.GetOwnedCustomer(id, owner),
  ],
  [
    'a product',
    (id, owner) => modules.productModule.GetOwnedProduct(id, owner),
  ],
  ['a price', (id, owner) => modules.priceModule.GetOwnedPrice(id, owner)],
  [
    'an invoice',
    (id, owner) => modules.invoiceModule.GetOwnedInvoice(id, owner),
  ],
  [
    'an invoice item',
    (id, owner) => modules.invoiceItemModule.GetOwnedInvoiceItem(id, owner),
  ],
  [
    'a subscription',
    (id, owner) => modules.subscriptionModule.GetOwnedSubscription(id, owner),
  ],
  [
    'a Checkout Session',
    (id, owner) =>
      modules.checkoutSessionModule.GetOwnedCheckoutSession(id, owner),
  ],
  ['a charge', (id, owner) => modules.chargeModule.GetOwnedCharge(id, owner)],
  [
    'a PaymentIntent',
    (id, owner) => modules.paymentIntentModule.GetOwnedPaymentIntent(id, owner),
  ],
  [
    'a payment link',
    (id, owner) => modules.paymentLinkModule.GetOwnedPaymentLink(id, owner),
  ],
  ['an event', (id, owner) => modules.eventModule.GetOwnedEvent(id, owner)],
  ['a person', (id, owner) => modules.personModule.GetOwnedPerson(id, owner)],
  ['an API key', (id, owner) => modules.apiKeyModule.GetOwnedApiKey(id, owner)],
  [
    'a wallet',
    (id, owner) =>
      modules.externalWalletModule.GetOwnedExternalWallet(id, owner),
  ],
  ['a top-up', (id, owner) => modules.topUpModule.GetOwnedTopUp(id, owner)],
  [
    'a transfer',
    (id, platform) => modules.transferModule.GetOwnedTransfer(id, { platform }),
  ],
  [
    'a webhook endpoint',
    (id, owner) =>
      modules.webhookEndpointModule.GetOwnedWebhookEndpoint(id, owner),
  ],
];

describe('Loading an object for its owner', () => {
  const stored = {
    id: 'obj_1',
    platform_account: 'acct_owner',
    account: 'acct_owner',
  };

  beforeEach(() => {
    jest.spyOn(db, 'Get').mockResolvedValue(stored);
    jest.spyOn(db, 'Query').mockResolvedValue([]);
  });

  afterEach(() => jest.restoreAllMocks());

  it.each(LOADS)('returns %s to its owner', async (_what, Load) => {
    await expect(Load('obj_1', 'acct_owner')).resolves.toMatchObject({
      id: 'obj_1',
    });
  });

  it.each(LOADS)(
    'refuses %s of another owner as not found',
    async (_what, Load) => {
      await expect(Load('obj_1', 'acct_other')).rejects.toMatchObject({
        statusCode: 404,
        missing: { id: 'obj_1' },
      });
    }
  );

  it.each(LOADS)(
    'refuses %s that is missing as not found',
    async (_what, Load) => {
      jest.spyOn(db, 'Get').mockResolvedValue(null);
      await expect(Load('obj_1', 'acct_owner')).rejects.toMatchObject({
        statusCode: 404,
        missing: { id: 'obj_1' },
      });
    }
  );
});
