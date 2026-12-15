import Stripe from 'stripe';
import { TAX_ID_TYPES } from '@zoneless/shared-types';
import { ReadTaxId, TAX_ID_FORMATS } from '@zoneless/shared-schemas';
import { ConformanceClient } from '../../support/Conformance';

/** As many as a customer can have. */
const AT_ONCE = 5;

const BATCHES = Array.from(
  { length: Math.ceil(TAX_ID_TYPES.length / AT_ONCE) },
  (_, batch) => TAX_ID_TYPES.slice(batch * AT_ONCE, (batch + 1) * AT_ONCE)
);

describe('The value of a tax ID', () => {
  let stripe: Stripe;

  /** The tax IDs a customer has who is created with these. */
  const Added = async (
    tax_id_data: Stripe.CustomerCreateParams.TaxIdDatum[]
  ): Promise<Stripe.TaxId[]> => {
    const { tax_ids } = await stripe.customers.create({
      tax_id_data,
      expand: ['tax_ids'],
    });
    return tax_ids?.data ?? [];
  };

  beforeAll(async () => {
    stripe = await ConformanceClient('Tax ID Format Conformance');
  });

  it('is taken for an example of every type, kept as it is written and given the country of the type', async () => {
    for (const types of BATCHES) {
      const examples = types.map((type) => ({
        type,
        value: TAX_ID_FORMATS[type].example,
      }));
      const added = await Added(examples);

      expect(added).toHaveLength(examples.length);
      for (const { type, value } of examples) {
        const country = ReadTaxId(type, value)?.country;
        expect(added).toContainEqual(
          expect.objectContaining({ type, value, country })
        );
      }
    }
  });

  it('is refused for every type when it has the format of none', async () => {
    const { id } = await stripe.customers.create({ name: 'Vantongeren BV' });
    for (const types of BATCHES) {
      const answers = await Promise.allSettled(
        types.map((type) =>
          stripe.customers.createTaxId(id, { type, value: '47-X' })
        )
      );

      expect(answers).toMatchObject(
        types.map(() => ({
          status: 'rejected',
          reason: { statusCode: 400, code: 'tax_id_invalid' },
        }))
      );
    }
  });

  it.each([
    ['us_ein', ' 47 391 6825 ', '47-3916825'],
    ['gb_vat', 'gb473916825', 'GB473916825'],
    ['br_cpf', '47391682574', '473.916.825-74'],
    ['cl_tin', '4739168k', '4.739.168-K'],
    ['de_stn', '47/391/68257', '4739168257'],
  ] as const)(
    'is written as its type is, whatever its spaces, punctuation and case: %s "%s" as "%s"',
    async (type, value, written) => {
      expect(await Added([{ type, value }])).toMatchObject([
        { type, value: written },
      ]);
    }
  );

  it.each([
    ['ATU47391682', 'AT'],
    ['BE0473916825', 'BE'],
    ['CY47391682K', 'CY'],
    ['EL473916825', 'GR'],
    ['ESK4739168M', 'ES'],
    ['FRK7473916825', 'FR'],
    ['IE4739168KM', 'IE'],
    ['LT473916825747', 'LT'],
    ['NL473916825B47', 'NL'],
    ['XI473916825', 'GB'],
  ])(
    'says which country a VAT number of the European Union is of: %s of %s',
    async (value, country) => {
      expect(await Added([{ type: 'eu_vat', value }])).toMatchObject([
        { value, country },
      ]);
    }
  );

  it.each(['BE4739168257', 'DE47391682', 'GR473916825', '473916825'])(
    'is refused when no country of the European Union has a VAT number like it: %s',
    async (value) => {
      await expect(Added([{ type: 'eu_vat', value }])).rejects.toMatchObject({
        statusCode: 400,
        code: 'tax_id_invalid',
      });
    }
  );
});
