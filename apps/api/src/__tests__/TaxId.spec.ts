import type { Customer } from '@zoneless/shared-types';
import { CreateCustomerSchema, ReadTaxId } from '@zoneless/shared-schemas';
import { CustomerModule } from '../modules/Customer';
import { Database } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { TaxIdModule } from '../modules/TaxId';
import { CreateMockDatabase, ResetIdCounter } from './Setup';

const PLATFORM = 'acct_z_platform';
const EIN = { type: 'us_ein', value: '47-3916825' } as const;

describe('TaxIdModule', () => {
  let db: jest.Mocked<Database>;
  let events: { Emit: jest.Mock };
  let module: TaxIdModule;
  let customer: Customer;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    db = CreateMockDatabase();
    events = { Emit: jest.fn() };
    const eventService = events as unknown as EventService;
    const customers = new CustomerModule(db, eventService);
    module = new TaxIdModule(db, eventService, customers);
    customer = customers.CustomerObject(PLATFORM, { tax_id_data: [EIN] });
    db.Get.mockResolvedValue(customer);
    db.FindOneAndUpdateByFilter.mockResolvedValue(customer);
  });

  describe('CreateTaxId', () => {
    it('adds one written as its type is, and says so in an event', async () => {
      const taxId = await module.CreateTaxId(customer.id, PLATFORM, {
        type: 'us_ein',
        value: '473916826',
      });

      expect(taxId).toMatchObject({
        object: 'tax_id',
        customer: customer.id,
        owner: { type: 'customer', customer: customer.id },
        type: 'us_ein',
        value: '47-3916826',
        country: 'US',
        verification: { status: 'unavailable' },
      });
      expect(db.FindOneAndUpdateByFilter).toHaveBeenCalledWith(
        'Customers',
        expect.objectContaining({ id: customer.id }),
        { $push: { 'tax_ids.data': taxId } }
      );
      expect(events.Emit).toHaveBeenCalledWith(
        'customer.tax_id.created',
        PLATFORM,
        taxId
      );
    });

    it('refuses a value that is not one of its type', async () => {
      await expect(
        module.CreateTaxId(customer.id, PLATFORM, { ...EIN, value: '47' })
      ).rejects.toMatchObject({
        statusCode: 400,
        code: 'tax_id_invalid',
        param: 'value',
      });
      expect(db.FindOneAndUpdateByFilter).not.toHaveBeenCalled();
    });

    it('refuses one the customer has', async () => {
      db.FindOneAndUpdateByFilter.mockResolvedValue(null);

      await expect(
        module.CreateTaxId(customer.id, PLATFORM, EIN)
      ).rejects.toMatchObject({ code: 'resource_already_exists' });
      expect(events.Emit).not.toHaveBeenCalled();
    });

    it('refuses one more than the customer can have', async () => {
      db.FindOneAndUpdateByFilter.mockResolvedValue(null);

      await expect(
        module.CreateTaxId(customer.id, PLATFORM, {
          ...EIN,
          value: '47-3916826',
        })
      ).rejects.toThrow('already has 5 tax IDs');
    });

    it("finds no customer of another platform's", async () => {
      await expect(
        module.CreateTaxId(customer.id, 'acct_z_other', EIN)
      ).rejects.toMatchObject({ statusCode: 404, code: 'resource_missing' });
      expect(db.FindOneAndUpdateByFilter).not.toHaveBeenCalled();
    });
  });

  describe('DeleteTaxId', () => {
    it('takes it from the customer, and says so in an event', async () => {
      const [taxId] = customer.tax_ids?.data ?? [];

      expect(await module.DeleteTaxId(taxId.id, customer.id, PLATFORM)).toEqual(
        { id: taxId.id, object: 'tax_id', deleted: true }
      );
      expect(db.FindOneAndUpdateByFilter).toHaveBeenCalledWith(
        'Customers',
        { id: customer.id, 'tax_ids.data.id': taxId.id },
        { $pull: { 'tax_ids.data': { id: taxId.id } } }
      );
      expect(events.Emit).toHaveBeenCalledWith(
        'customer.tax_id.deleted',
        PLATFORM,
        taxId
      );
    });

    it('sends no event when another request took it first', async () => {
      const [taxId] = customer.tax_ids?.data ?? [];
      db.FindOneAndUpdateByFilter.mockResolvedValue(null);

      await expect(
        module.DeleteTaxId(taxId.id, customer.id, PLATFORM)
      ).rejects.toMatchObject({ statusCode: 404 });
      expect(events.Emit).not.toHaveBeenCalled();
    });

    it('finds none the customer does not have', async () => {
      await expect(
        module.DeleteTaxId('txi_z_other', customer.id, PLATFORM)
      ).rejects.toMatchObject({ statusCode: 404, code: 'resource_missing' });
    });
  });
});

describe('ReadTaxId', () => {
  it.each([
    ['mx_rfc', 'ñ&k-910427-qr5', 'Ñ&K910427QR5', 'MX'],
    ['us_ein', '47&3916825', '47-3916825', 'US'],
    ['eu_vat', 'EL473916825', 'EL473916825', 'GR'],
    ['eu_vat', 'XI473916825', 'XI473916825', 'GB'],
  ] as const)('reads %s %s', (type, value, written, country) => {
    expect(ReadTaxId(type, value)).toEqual({ value: written, country });
  });

  it('gives back nothing for a value with no letter or digit', () => {
    expect(ReadTaxId('us_ein', ' - ')).toBeNull();
  });
});

describe('The tax IDs a customer can be created with', () => {
  const Parse = (tax_id_data: object[]) =>
    CreateCustomerSchema.safeParse({ tax_id_data }).success;

  it('are five at most, each of a type there is', () => {
    expect(Parse(Array(5).fill(EIN))).toBe(true);
    expect(Parse(Array(6).fill(EIN))).toBe(false);
    expect(Parse([{ ...EIN, type: 'unknown' }])).toBe(false);
  });
});
