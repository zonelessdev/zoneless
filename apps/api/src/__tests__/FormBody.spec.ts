import { z } from 'zod';
import {
  CreateCheckoutSessionSchema,
  CreatePriceSchema,
} from '@zoneless/shared-schemas';
import { CoerceFormBody, UnsetEmptyValues } from '../utils/FormBody';

const Schema = z.object({
  amount: z.number().int(),
  rate: z.number().optional(),
  active: z.boolean().optional(),
  name: z.string().optional(),
  description: z.string().nullable().optional(),
  trial_end: z.union([z.literal('now'), z.number().int()]).optional(),
  expand: z.array(z.string()).optional(),
  metadata: z.record(z.string(), z.string()).optional(),
  line_items: z
    .array(
      z.object({
        price: z.string().optional(),
        quantity: z.number().int().optional(),
        adjustable_quantity: z.object({ enabled: z.boolean() }).optional(),
        price_data: z
          .object({
            unit_amount: z.number().int(),
            recurring: z
              .object({
                interval: z.string(),
                interval_count: z.number().int().optional(),
              })
              .optional(),
          })
          .optional(),
      })
    )
    .optional(),
});

describe('CoerceFormBody', () => {
  it('turns the text of a form into the numbers and booleans it stands for', () => {
    expect(
      CoerceFormBody(
        { amount: '1200', rate: '0.25', active: 'false', name: 'Ada' },
        Schema
      )
    ).toEqual({ amount: 1200, rate: 0.25, active: false, name: 'Ada' });
  });

  it('leaves text that looks like a number as text where the field is text', () => {
    expect(
      CoerceFormBody(
        {
          amount: '5',
          name: '0042',
          metadata: { order: '6735', paid: 'true' },
        },
        Schema
      )
    ).toEqual({
      amount: 5,
      name: '0042',
      metadata: { order: '6735', paid: 'true' },
    });
  });

  it('leaves text that is no number as it is, for the schema to refuse', () => {
    expect(
      CoerceFormBody({ amount: 'twelve', rate: '1.2.3', active: 'yes' }, Schema)
    ).toEqual({ amount: 'twelve', rate: '1.2.3', active: 'yes' });
    expect(Schema.safeParse({ amount: 'twelve' }).success).toBe(false);
  });

  it('reads an empty value as null where the field may be null', () => {
    expect(
      CoerceFormBody({ amount: '5', description: '', name: '' }, Schema)
    ).toEqual({ amount: 5, description: null, name: '' });
  });

  it('reads a field that is a number or a word', () => {
    expect(CoerceFormBody({ amount: '5', trial_end: 'now' }, Schema)).toEqual({
      amount: 5,
      trial_end: 'now',
    });
    expect(
      CoerceFormBody({ amount: '5', trial_end: '1798761600' }, Schema)
    ).toEqual({ amount: 5, trial_end: 1798761600 });
  });

  it('reads what is nested, to any depth', () => {
    expect(
      CoerceFormBody(
        {
          amount: '5',
          line_items: [
            {
              quantity: '2',
              adjustable_quantity: { enabled: 'true' },
              price_data: {
                unit_amount: '1500',
                recurring: { interval: 'month', interval_count: '3' },
              },
            },
          ],
        },
        Schema
      )
    ).toEqual({
      amount: 5,
      line_items: [
        {
          quantity: 2,
          adjustable_quantity: { enabled: true },
          price_data: {
            unit_amount: 1500,
            recurring: { interval: 'month', interval_count: 3 },
          },
        },
      ],
    });
  });

  it('reads a list whose indexes were parsed as the keys of an object', () => {
    expect(
      CoerceFormBody(
        {
          amount: '5',
          expand: { 1: 'b', 0: 'a' },
          line_items: { 30: { quantity: '2' }, 4: { quantity: '1' } },
        },
        Schema
      )
    ).toEqual({
      amount: 5,
      expand: ['a', 'b'],
      line_items: [{ quantity: 1 }, { quantity: 2 }],
    });
  });

  it('reads one item written without brackets as a list of one', () => {
    expect(CoerceFormBody({ amount: '5', expand: 'customer' }, Schema)).toEqual(
      { amount: 5, expand: ['customer'] }
    );
  });

  it('leaves a field the schema does not have as it arrived', () => {
    expect(
      CoerceFormBody({ amount: '5', extra: { deep: '1' } }, Schema)
    ).toEqual({ amount: 5, extra: { deep: '1' } });
  });

  it('leaves a body that already has its types as it is', () => {
    const body = { amount: 5, active: true, line_items: [{ quantity: 2 }] };

    expect(CoerceFormBody(body, Schema)).toEqual(body);
  });

  it('makes the form Stripe sends for a Checkout Session one the schema accepts', () => {
    // `line_items[0][price_data][unit_amount]=1500` and the like, as parsed.
    const form = {
      mode: 'payment',
      success_url: 'https://example.com/thanks',
      line_items: [
        {
          quantity: '2',
          price_data: {
            currency: 'usdc',
            unit_amount: '1500',
            product_data: { name: 'Field Notebook' },
          },
        },
      ],
      metadata: { order_id: '6735' },
      expand: ['line_items'],
    };

    expect(CreateCheckoutSessionSchema.safeParse(form).success).toBe(false);

    const body = CoerceFormBody(form, CreateCheckoutSessionSchema);
    expect(CreateCheckoutSessionSchema.safeParse(body).success).toBe(true);
    expect(body).toMatchObject({
      line_items: [{ quantity: 2, price_data: { unit_amount: 1500 } }],
      metadata: { order_id: '6735' },
    });
  });

  it('makes the form Stripe sends for a recurring Price one the schema accepts', () => {
    const body = CoerceFormBody(
      {
        currency: 'usdc',
        unit_amount: '1000',
        active: 'true',
        recurring: { interval: 'month', interval_count: '3' },
        product_data: { name: 'Pro Plan' },
      },
      CreatePriceSchema
    );

    expect(CreatePriceSchema.safeParse(body).success).toBe(true);
    expect(body).toMatchObject({
      unit_amount: 1000,
      active: true,
      recurring: { interval_count: 3 },
    });
  });
});

describe('UnsetEmptyValues', () => {
  it('reads an empty string as null where the field may be null', () => {
    expect(
      UnsetEmptyValues({ amount: 5, description: '', name: '' }, Schema)
    ).toEqual({ amount: 5, description: null, name: '' });
  });

  it('reads an empty string that is nested', () => {
    const Nested = z.object({
      address: z.object({ line2: z.string().nullable().optional() }).optional(),
      notes: z.array(z.string().nullable()).optional(),
    });

    expect(
      UnsetEmptyValues({ address: { line2: '' }, notes: ['', 'Kept'] }, Nested)
    ).toEqual({ address: { line2: null }, notes: [null, 'Kept'] });
  });

  it('reads null as an empty string where the field takes that and not null', () => {
    const Emptyable = z.object({
      tax_rates: z.union([z.array(z.string()), z.literal('')]).optional(),
      amount: z.number().optional(),
    });

    expect(
      UnsetEmptyValues({ tax_rates: null, amount: null }, Emptyable)
    ).toEqual({ tax_rates: '', amount: null });
    expect(UnsetEmptyValues({ tax_rates: '' }, Emptyable)).toEqual({
      tax_rates: '',
    });
  });

  it('leaves everything else of a JSON body as it is', () => {
    const body = {
      amount: '1200',
      active: 'true',
      description: null,
      expand: 'customer',
      line_items: { 0: { price: 'price_z_1' } },
    };

    expect(UnsetEmptyValues(body, Schema)).toEqual(body);
  });
});
