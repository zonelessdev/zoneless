import axios, { AxiosInstance } from 'axios';
import Stripe from 'stripe';
import { CreatePayableAccount, CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';
import { FORM_CONTENT_TYPE } from '../support/FormBody';
import { StripeClient } from '../support/StripeClient';

/**
 * Stripe unsets a field that a request gives an empty value. The API does
 * the same for an empty string, in a form and in JSON, and for a JSON null.
 */
describe('A field given an empty value', () => {
  let platform: Platform;
  let json: AxiosInstance;
  let forms: AxiosInstance;
  let stripe: Stripe;

  /** The ways a request may unset `field`, each sending `path` an update. */
  const WAYS: [string, (path: string, field: string) => Promise<unknown>][] = [
    ['in a form', (path, field) => forms.post(path, `${field}=`)],
    ['as an empty string in JSON', (path, field) => Send(path, field, '')],
    ['as null in JSON', (path, field) => Send(path, field, null)],
  ];

  async function Send(path: string, field: string, value: string | null) {
    const { data } = await json.post(path, { [field]: value });
    return data;
  }

  async function Fetch(path: string) {
    const { data } = await json.get(path);
    return data;
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Unset fields E2E');
    const headers = { 'x-api-key': platform.apiKey };
    const baseURL = `${API_URL}/v1`;
    json = axios.create({ baseURL, headers });
    forms = axios.create({
      baseURL,
      headers: { ...headers, 'Content-Type': FORM_CONTENT_TYPE },
    });
    stripe = StripeClient(platform.apiKey);
  });

  describe.each(WAYS)('%s', (_, Unset) => {
    it('unsets the description of a customer', async () => {
      const customer = await Send('/customers', 'description', 'Trade buyer');

      await Unset(`/customers/${customer.id}`, 'description');

      expect(customer.description).toBe('Trade buyer');
      expect(await Fetch(`/customers/${customer.id}`)).toMatchObject({
        description: null,
      });
    });

    it('unsets the description of a product', async () => {
      const { data: product } = await json.post('/products', {
        name: 'Canvas Tote',
        description: 'Heavy cotton, two handles',
      });

      await Unset(`/products/${product.id}`, 'description');

      expect(product.description).toBe('Heavy cotton, two handles');
      expect(await Fetch(`/products/${product.id}`)).toMatchObject({
        name: 'Canvas Tote',
        description: null,
      });
    });

    it('unsets the nickname of a price', async () => {
      const { data: price } = await json.post('/prices', {
        currency: 'usdc',
        unit_amount: 2400,
        nickname: 'Launch price',
        product_data: { name: 'Canvas Tote' },
      });

      await Unset(`/prices/${price.id}`, 'nickname');

      expect(price.nickname).toBe('Launch price');
      expect(await Fetch(`/prices/${price.id}`)).toMatchObject({
        unit_amount: 2400,
        nickname: null,
      });
    });
  });

  it('unsets one field of what is nested, or all of it', async () => {
    const { data: customer } = await json.post('/customers', {
      address: { line1: '9 Quay Street', line2: 'Unit 3', city: 'Bristol' },
    });

    const { data: withoutLine } = await forms.post(
      `/customers/${customer.id}`,
      'address[line1]=9%20Quay%20Street&address[line2]=&address[city]=Bristol'
    );
    const { data: withoutAddress } = await forms.post(
      `/customers/${customer.id}`,
      'address='
    );

    expect(withoutLine.address).toMatchObject({
      line1: '9 Quay Street',
      line2: null,
      city: 'Bristol',
    });
    expect(withoutAddress.address).toBeNull();
  });

  it('is not stored as an empty string when an object is created', async () => {
    const { data: customer } = await forms.post(
      '/customers',
      'name=Ines%20Duarte&description=&phone='
    );

    expect(customer).toMatchObject({
      name: 'Ines Duarte',
      description: null,
      phone: null,
    });
  });

  it('unsets fields of an account, a person and a transfer', async () => {
    await json.post('/test_helpers/treasury/topups', { amount: 5000 });
    const account = await CreatePayableAccount(json);
    const { data: persons } = await json.get(`/accounts/${account}/persons`);
    const person = `/accounts/${account}/persons/${persons.data[0].id}`;
    const { data: transfer } = await json.post('/transfers', {
      amount: 1500,
      currency: 'usdc',
      destination: account,
      description: 'March commission',
    });

    const { data: updatedAccount } = await forms.post(
      `/accounts/${account}`,
      'email='
    );
    const { data: updatedPerson } = await forms.post(
      person,
      'first_name=&dob='
    );
    const { data: updatedTransfer } = await json.post(
      `/transfers/${transfer.id}`,
      { description: '' }
    );

    expect(transfer.description).toBe('March commission');
    expect(updatedAccount.email).toBeNull();
    expect(updatedPerson).toMatchObject({
      first_name: null,
      last_name: 'Reyes',
      dob: null,
    });
    expect(updatedTransfer).toMatchObject({ amount: 1500, description: null });
  });

  it('unsets fields of an invoice and a subscription', async () => {
    const { data: customer } = await json.post('/customers', {
      email: 'billing.unset@example.com',
    });
    const { data: price } = await json.post('/prices', {
      currency: 'usdc',
      unit_amount: 900,
      recurring: { interval: 'month' },
      product_data: { name: 'Seat' },
    });
    const { data: invoice } = await json.post('/invoices', {
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 14,
      description: 'April retainer',
      footer: 'Thank you',
    });
    const { data: subscription } = await json.post('/subscriptions', {
      customer: customer.id,
      items: [{ price: price.id }],
      collection_method: 'send_invoice',
      days_until_due: 14,
      description: 'Studio plan',
    });

    const { data: updatedInvoice } = await forms.post(
      `/invoices/${invoice.id}`,
      'description=&footer='
    );
    // `default_tax_rates` is unset by an empty string. Null is read as one.
    const { data: updatedSubscription } = await json.post(
      `/subscriptions/${subscription.id}`,
      { description: null, default_tax_rates: null }
    );

    expect(invoice).toMatchObject({
      description: 'April retainer',
      footer: 'Thank you',
    });
    expect(updatedInvoice).toMatchObject({ description: null, footer: null });
    expect(subscription.description).toBe('Studio plan');
    expect(updatedSubscription).toMatchObject({
      status: 'active',
      description: null,
    });
  });

  it('unsets fields of a payment intent and a payment link', async () => {
    const { data: paymentIntent } = await json.post('/payment_intents', {
      amount: 3200,
      currency: 'usdc',
      description: 'Order 6735',
      receipt_email: 'buyer@example.com',
    });
    const { data: price } = await json.post('/prices', {
      currency: 'usdc',
      unit_amount: 3200,
      product_data: { name: 'Poster' },
    });
    const { data: paymentLink } = await json.post('/payment_links', {
      line_items: [{ price: price.id, quantity: 1 }],
      inactive_message: 'Sold out',
    });

    const { data: updatedIntent } = await forms.post(
      `/payment_intents/${paymentIntent.id}`,
      'description=&receipt_email='
    );
    const { data: updatedLink } = await json.post(
      `/payment_links/${paymentLink.id}`,
      { inactive_message: '' }
    );

    expect(paymentIntent).toMatchObject({
      description: 'Order 6735',
      receipt_email: 'buyer@example.com',
    });
    expect(updatedIntent).toMatchObject({
      amount: 3200,
      description: null,
      receipt_email: null,
    });
    expect(paymentLink.inactive_message).toBe('Sold out');
    expect(updatedLink.inactive_message).toBeNull();
  });

  it('unsets the options of a payment link that hold other fields', async () => {
    const options = {
      custom_fields: [
        {
          key: 'engraving',
          label: { type: 'custom', custom: 'Engraving' },
          type: 'text',
          text: { maximum_length: 20 },
        },
      ],
      restrictions: { completed_sessions: { limit: 5 } },
    };
    const { data: price } = await json.post('/prices', {
      currency: 'usdc',
      unit_amount: 4100,
      product_data: { name: 'Brass Keyring' },
    });
    const path = '/payment_links';
    const { data: paymentLink } = await json.post(path, {
      line_items: [{ price: price.id, quantity: 1 }],
      ...options,
    });

    const { data: unsetInForm } = await forms.post(
      `${path}/${paymentLink.id}`,
      'custom_fields=&restrictions='
    );
    const { data: setAgain } = await json.post(
      `${path}/${paymentLink.id}`,
      options
    );
    const { data: unsetInJson } = await json.post(`${path}/${paymentLink.id}`, {
      custom_fields: null,
      restrictions: null,
    });

    for (const set of [paymentLink, setAgain]) {
      expect(set.custom_fields).toMatchObject([{ key: 'engraving' }]);
      expect(set.restrictions).toMatchObject({
        completed_sessions: { limit: 5 },
      });
    }
    for (const unset of [unsetInForm, unsetInJson]) {
      expect(unset).toMatchObject({ custom_fields: [], restrictions: null });
    }
  });

  it('is refused for a field that cannot be unset, with an error that names it', async () => {
    const { data: product } = await json.post('/products', {
      name: 'Oak Tray',
    });
    const refused = {
      response: {
        status: 400,
        data: {
          error: {
            type: 'invalid_request_error',
            message: expect.stringContaining("'name' cannot be unset"),
          },
        },
      },
    };

    for (const Send of [
      () => forms.post('/products', 'name='),
      () => json.post('/products', { name: '' }),
      () => forms.post(`/products/${product.id}`, 'name='),
      () => json.post(`/products/${product.id}`, { name: null }),
    ]) {
      await expect(Send()).rejects.toMatchObject(refused);
    }
    expect((await Fetch(`/products/${product.id}`)).name).toBe('Oak Tray');
  });

  it("unsets fields through Stripe's own Node client", async () => {
    const product = await stripe.products.create({
      name: 'Enamel Mug',
      description: 'Holds 350 ml',
      url: 'https://example.com/mugs/enamel',
      images: ['https://example.com/mugs/enamel.png'],
    });
    const customer = await stripe.customers.create({
      email: 'unset.fields@example.com',
      phone: '+351210000000',
    });

    const updatedProduct = await stripe.products.update(product.id, {
      description: '',
      url: null,
      images: '',
    });
    const updatedCustomer = await stripe.customers.update(customer.id, {
      phone: '',
    });

    expect(product).toMatchObject({
      description: 'Holds 350 ml',
      images: ['https://example.com/mugs/enamel.png'],
    });
    expect(updatedProduct).toMatchObject({
      name: 'Enamel Mug',
      description: null,
      url: null,
      images: [],
    });
    expect(updatedCustomer).toMatchObject({
      email: 'unset.fields@example.com',
      phone: null,
    });
  });
});
