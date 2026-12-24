import { PriceModule } from '../modules/Price';
import { Database, IsDuplicateKey } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { Price, QueryOperators } from '@zoneless/shared-types';
import { ProductModule } from '../modules/Product';
import { ListHelper } from '../utils/ListHelper';
import { CreateMockDatabase, ResetIdCounter } from './Setup';

describe('PriceModule', () => {
  let module: PriceModule;
  let mockDb: jest.Mocked<Database>;
  let productModule: ProductModule;
  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    mockDb = CreateMockDatabase();
    productModule = new ProductModule(mockDb);
    module = new PriceModule(mockDb, undefined, productModule);
  });

  describe('PeriodToHours', () => {
    it('should convert each recurring interval to hours', () => {
      expect(module.PeriodToHours('hour')).toBe(1);
      expect(module.PeriodToHours('day')).toBe(24);
      expect(module.PeriodToHours('week')).toBe(168);
      expect(module.PeriodToHours('month')).toBe(720);
      expect(module.PeriodToHours('year')).toBe(8760);
    });

    it('should multiply by interval_count', () => {
      expect(module.PeriodToHours('hour', 3)).toBe(3);
      expect(module.PeriodToHours('day', 2)).toBe(48);
    });
  });

  describe('PriceObject', () => {
    it('should create a price with sensible defaults', () => {
      const price = module.PriceObject('acct_z_platform', {
        unit_amount: 1000,
        currency: 'usdc',
        product: 'prod_z_1',
        tax_behavior: 'exclusive',
        billing_scheme: 'per_unit',
        currency_options: {
          usdc: {
            unit_amount: 1000,
          },
        },
      });

      expect(price.object).toBe('price');
      expect(price.unit_amount).toBe(1000);
      expect(price.currency).toBe('usdc');
      expect(price.product).toBe('prod_z_1');
      expect(price.tax_behavior).toBe('exclusive');
      expect(price.billing_scheme).toBe('per_unit');
      expect(price.currency_options).toEqual({ usdc: { unit_amount: 1000 } });
      expect(price.subscription_plan_pda).toBeNull();
    });

    it('should accept provided input fields', () => {
      const price = module.PriceObject('acct_z_platform', {
        unit_amount: 1000,
        currency: 'usdc',
        product: 'prod_z_1',
        tax_behavior: 'exclusive',
        billing_scheme: 'per_unit',
        currency_options: {
          usdc: {
            unit_amount: 1000,
          },
        },
      });

      expect(price.unit_amount).toBe(1000);
      expect(price.currency).toBe('usdc');
      expect(price.product).toBe('prod_z_1');
      expect(price.tax_behavior).toBe('exclusive');
      expect(price.billing_scheme).toBe('per_unit');
      expect(price.currency_options).toEqual({ usdc: { unit_amount: 1000 } });
    });

    it('should derive unit_amount from a whole unit_amount_decimal', () => {
      const price = module.PriceObject('acct_z_platform', {
        currency: 'usdc',
        product: 'prod_z_1',
        unit_amount_decimal: '1200',
      });

      expect(price.unit_amount).toBe(1200);
      expect(price.unit_amount_decimal).toBe('1200');
    });

    it('should allow custom_unit_amount without optional bounds', () => {
      const price = module.PriceObject('acct_z_platform', {
        currency: 'usdc',
        product: 'prod_z_1',
        unit_amount: 1000,
        custom_unit_amount: { enabled: true },
      });

      expect(price.unit_amount).toBe(1000);
      expect(price.custom_unit_amount).toEqual({
        enabled: true,
        maximum: null,
        minimum: null,
        preset: null,
      });
    });

    it('should allow tiered prices without tier flat_amount', () => {
      const price = module.PriceObject('acct_z_platform', {
        currency: 'usdc',
        product: 'prod_z_1',
        unit_amount: 1000,
        billing_scheme: 'tiered',
        tiers_mode: 'graduated',
        tiers: [{ up_to: 10, unit_amount: 500 }],
      });

      expect(price.billing_scheme).toBe('tiered');
      expect(price.tiers).toEqual([
        { flat_amount: null, unit_amount: 500, up_to: 10 },
      ]);
    });
  });

  describe('CreatePrice', () => {
    it('should persist the price to the database', async () => {
      const product = await productModule.CreateProduct('acct_z_platform', {
        name: 'Test Product',
      });
      mockDb.Get.mockResolvedValueOnce(product);
      const price = await module.CreatePrice('acct_z_platform', {
        unit_amount: 1000,
        currency: 'usdc',
        product: product.id,
        tax_behavior: 'exclusive',
        billing_scheme: 'per_unit',
        currency_options: {
          usdc: {
            unit_amount: 1000,
          },
        },
      });
      expect(mockDb.Set).toHaveBeenCalledTimes(2);
      expect(mockDb.Set).toHaveBeenCalledWith('Products', product.id, product);
      expect(mockDb.Set).toHaveBeenCalledWith('Prices', price.id, price);
    });

    it('should create a price with whole unit_amount_decimal and normalize optional fields', async () => {
      const product = await productModule.CreateProduct('acct_z_platform', {
        name: 'Flexible Product',
      });
      mockDb.Get.mockResolvedValue(product);

      const price = await module.CreatePrice('acct_z_platform', {
        currency: 'usdc',
        product: product.id,
        unit_amount_decimal: '1200',
        custom_unit_amount: { enabled: true },
        currency_options: {
          usdc: {
            custom_unit_amount: { enabled: true, minimum: 100 },
            tiers: [{ up_to: 5, unit_amount: 200 }],
          },
        },
      });

      expect(price.unit_amount).toBe(1200);
      expect(price.unit_amount_decimal).toBe('1200');
      expect(price.custom_unit_amount).toEqual({
        enabled: true,
        maximum: null,
        minimum: null,
        preset: null,
      });
      expect(price.currency_options).toEqual({
        usdc: {
          custom_unit_amount: {
            enabled: true,
            maximum: null,
            minimum: 100,
            preset: null,
          },
          tiers: [{ flat_amount: null, unit_amount: 200, up_to: 5 }],
        },
      });
    });

    it('should refuse a lookup key another price of the platform has', async () => {
      mockDb.Query.mockResolvedValueOnce([
        { id: 'price_z_holder', lookup_key: 'standard_monthly' },
      ]);

      await expect(
        module.CreatePrice(
          'acct_z_platform',
          {
            currency: 'usdc',
            product: 'prod_z_1',
            unit_amount: 2000,
            lookup_key: 'standard_monthly',
          },
          true
        )
      ).rejects.toMatchObject({
        statusCode: 400,
        type: 'invalid_request_error',
        message: expect.stringContaining('price_z_holder'),
      });
      expect(mockDb.Query).toHaveBeenCalledWith({
        collection: 'Prices',
        method: 'READ',
        parameters: [
          {
            key: 'lookup_key',
            operator: QueryOperators['=='],
            value: 'standard_monthly',
          },
          {
            key: 'platform_account',
            operator: QueryOperators['=='],
            value: 'acct_z_platform',
          },
        ],
      });
      expect(mockDb.Set).not.toHaveBeenCalled();
    });

    it('should take the lookup key from the price that has it when transfer_lookup_key is set', async () => {
      const holder = {
        id: 'price_z_holder',
        platform_account: 'acct_z_platform',
        lookup_key: 'standard_monthly',
      } as Price;
      const eventService = { Emit: jest.fn() };
      module = new PriceModule(
        mockDb,
        eventService as unknown as EventService,
        productModule
      );
      mockDb.Query.mockResolvedValueOnce([holder]);

      const price = await module.CreatePrice(
        'acct_z_platform',
        {
          currency: 'usdc',
          product: 'prod_z_1',
          unit_amount: 2000,
          lookup_key: 'standard_monthly',
          transfer_lookup_key: true,
        },
        true
      );

      const session = expect.anything();
      expect(price.lookup_key).toBe('standard_monthly');
      expect(price).not.toHaveProperty('transfer_lookup_key');
      expect(mockDb.RunTransaction).toHaveBeenCalledTimes(1);
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Prices',
        'price_z_holder',
        { lookup_key: null },
        session
      );
      expect(mockDb.Set).toHaveBeenCalledWith(
        'Prices',
        price.id,
        price,
        session
      );
      expect(eventService.Emit).toHaveBeenCalledWith(
        'price.updated',
        'acct_z_platform',
        { ...holder, lookup_key: null },
        { previousAttributes: { lookup_key: 'standard_monthly' } }
      );
    });

    describe('when another request gives the lookup key to a price after it was read', () => {
      const holder = {
        id: 'price_z_holder',
        platform_account: 'acct_z_platform',
        lookup_key: 'standard_monthly',
      } as Price;
      const Create = (transfer_lookup_key?: boolean) =>
        module.CreatePrice(
          'acct_z_platform',
          {
            currency: 'usdc',
            product: 'prod_z_1',
            unit_amount: 2000,
            lookup_key: 'standard_monthly',
            ...(transfer_lookup_key && { transfer_lookup_key }),
          },
          true
        );

      beforeEach(() => {
        jest
          .mocked(IsDuplicateKey)
          .mockImplementation(
            (error) => (error as { code?: number }).code === 11000
          );
        mockDb.Query.mockResolvedValueOnce([]).mockResolvedValueOnce([holder]);
        mockDb.Set.mockRejectedValueOnce({ code: 11000 });
      });

      it('should refuse it as the check does', async () => {
        await expect(Create()).rejects.toMatchObject({
          statusCode: 400,
          type: 'invalid_request_error',
          message: expect.stringContaining('price_z_holder'),
        });
        expect(mockDb.Set).toHaveBeenCalledTimes(1);
      });

      it('should take the key from that price too when transfer_lookup_key is set', async () => {
        const eventService = { Emit: jest.fn() };
        module = new PriceModule(
          mockDb,
          eventService as unknown as EventService,
          productModule
        );

        const price = await Create(true);

        const session = expect.anything();
        expect(mockDb.Update).toHaveBeenCalledWith(
          'Prices',
          'price_z_holder',
          { lookup_key: null },
          session
        );
        expect(mockDb.Set).toHaveBeenLastCalledWith(
          'Prices',
          price.id,
          price,
          session
        );
        expect(eventService.Emit).toHaveBeenCalledTimes(2);
        expect(eventService.Emit).toHaveBeenCalledWith(
          'price.updated',
          'acct_z_platform',
          { ...holder, lookup_key: null },
          { previousAttributes: { lookup_key: 'standard_monthly' } }
        );
      });
    });

    it('should keep a fractional unit_amount_decimal given with a unit_amount', async () => {
      const price = await module.CreatePrice(
        'acct_z_platform',
        {
          currency: 'usdc',
          product: 'prod_z_1',
          unit_amount: 1251,
          unit_amount_decimal: '1250.5',
        },
        true
      );

      expect(price.unit_amount).toBe(1251);
      expect(price.unit_amount_decimal).toBe('1250.5');
    });

    it('should reject creating a price with neither unit_amount nor unit_amount_decimal', async () => {
      await expect(
        module.CreatePrice('acct_z_platform', {
          currency: 'usdc',
          product: 'prod_z_1',
        })
      ).rejects.toThrow(
        'unit_amount: Either `unit_amount` or `unit_amount_decimal` is required'
      );
    });

    it.each(['1200.5', '0x10', '1e3', '0', 'abc'])(
      'should reject non-whole or non-digit unit_amount_decimal %s',
      async (decimal) => {
        await expect(
          module.CreatePrice('acct_z_platform', {
            currency: 'usdc',
            product: 'prod_z_1',
            unit_amount_decimal: decimal,
          })
        ).rejects.toThrow('unit_amount_decimal:');
      }
    );
  });

  describe('UpdatePrice', () => {
    it('should update price metadata', async () => {
      const existingPrice = {
        id: 'price_z_1',
        object: 'price',
        platform_account: 'acct_z_1',
        metadata: {},
      } as Price;
      mockDb.Get = jest.fn().mockResolvedValue(existingPrice);

      const result = await module.UpdatePrice('price_z_1', {
        metadata: { tracking_number: '12345' },
      });

      expect(mockDb.Update).toHaveBeenCalledWith(
        'Prices',
        'price_z_1',
        expect.objectContaining({ metadata: { tracking_number: '12345' } })
      );
      expect(result).toEqual(existingPrice);
    });

    it('should leave an archived price archived when the update does not say', async () => {
      mockDb.Get = jest.fn().mockResolvedValue({
        id: 'price_z_1',
        platform_account: 'acct_z_1',
        active: false,
        metadata: {},
      });

      await module.UpdatePrice('price_z_1', { nickname: 'Retired' });

      expect(mockDb.Update).toHaveBeenCalledWith('Prices', 'price_z_1', {
        nickname: 'Retired',
      });
    });

    it('should refuse a lookup key another price of the platform has', async () => {
      mockDb.Get = jest.fn().mockResolvedValue({
        id: 'price_z_1',
        platform_account: 'acct_z_1',
        metadata: {},
      });
      mockDb.Query.mockResolvedValueOnce([
        { id: 'price_z_holder', lookup_key: 'standard_monthly' },
      ]);

      await expect(
        module.UpdatePrice('price_z_1', { lookup_key: 'standard_monthly' })
      ).rejects.toThrow('price_z_holder already has this lookup key');
      expect(mockDb.Update).not.toHaveBeenCalled();
    });

    it('should let a price be given the lookup key it has', async () => {
      const existingPrice = {
        id: 'price_z_1',
        platform_account: 'acct_z_1',
        lookup_key: 'standard_monthly',
        metadata: {},
      } as Price;
      mockDb.Get = jest.fn().mockResolvedValue(existingPrice);
      mockDb.Query.mockResolvedValueOnce([existingPrice]);

      await module.UpdatePrice('price_z_1', { lookup_key: 'standard_monthly' });

      expect(mockDb.RunTransaction).not.toHaveBeenCalled();
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Prices',
        'price_z_1',
        expect.objectContaining({ lookup_key: 'standard_monthly' })
      );
    });

    it('should take the lookup key from the price that has it, and not store transfer_lookup_key', async () => {
      mockDb.Get = jest.fn().mockResolvedValue({
        id: 'price_z_1',
        platform_account: 'acct_z_1',
        metadata: {},
      });
      mockDb.Query.mockResolvedValueOnce([
        { id: 'price_z_holder', lookup_key: 'standard_monthly' },
      ]);

      await module.UpdatePrice('price_z_1', {
        lookup_key: 'standard_monthly',
        transfer_lookup_key: true,
      });

      const session = expect.anything();
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Prices',
        'price_z_holder',
        { lookup_key: null },
        session
      );
      expect(mockDb.Update).toHaveBeenCalledWith(
        'Prices',
        'price_z_1',
        expect.objectContaining({ lookup_key: 'standard_monthly' }),
        session
      );
      expect(mockDb.Update).not.toHaveBeenCalledWith(
        'Prices',
        'price_z_1',
        expect.objectContaining({ transfer_lookup_key: true }),
        session
      );
    });

    it('should throw when price not found', async () => {
      await expect(
        module.UpdatePrice('nonexistent', { metadata: {} })
      ).rejects.toThrow('Price not found');
    });
  });

  describe('GetPrice', () => {
    it('should return the price when found', async () => {
      const mockPrice = { id: 'price_z_1', object: 'price' } as Price;
      mockDb.Get = jest.fn().mockResolvedValue(mockPrice);

      const result = await module.GetPrice('price_z_1');
      expect(result).toEqual(mockPrice);
    });

    it('should return null when not found', async () => {
      const result = await module.GetPrice('nonexistent');
      expect(result).toBeNull();
    });
  });

  describe('ListPrices', () => {
    it('should pass account and price filters to ListHelper', async () => {
      const listSpy = jest
        .spyOn(ListHelper.prototype, 'List')
        .mockResolvedValue({
          object: 'list',
          data: [],
          has_more: false,
          url: '/v1/prices',
        });
      await module.ListPrices({
        account: 'acct_z_platform',
        limit: 25,
        active: true,
        currency: 'usdc',
        product: 'prod_z_1',
        type: 'recurring',
        lookup_keys: ['lookup_key_1', 'lookup_key_2'],
        recurring: {
          interval: 'day',
          meter: 'meter_1',
          usage_type: 'metered',
        },
      });
      expect(listSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          account: 'acct_z_platform',
          limit: 25,
          filters: expect.objectContaining({
            active: true,
            currency: 'usdc',
            product: 'prod_z_1',
            type: 'recurring',
            lookup_key: {
              operator: QueryOperators['in'],
              value: ['lookup_key_1', 'lookup_key_2'],
            },
            'recurring.interval': 'day',
            'recurring.meter': 'meter_1',
            'recurring.usage_type': 'metered',
          }),
        })
      );
      listSpy.mockRestore();
    });
    it('should omit optional filters when not provided', async () => {
      const listSpy = jest
        .spyOn(ListHelper.prototype, 'List')
        .mockResolvedValue({
          object: 'list',
          data: [],
          has_more: false,
          url: '/v1/prices',
        });
      await module.ListPrices({ account: 'acct_z_platform' });
      expect(listSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          filters: {},
        })
      );
      listSpy.mockRestore();
    });
  });
});
