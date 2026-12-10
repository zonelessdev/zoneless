/** @jest-environment node */

import { Injector } from '@angular/core';
import { PriceService } from './price.service';
import { ApiService } from '../../core';

describe('PriceService.UpdatePrice', () => {
  const apiCall = jest.fn().mockResolvedValue({ id: 'price_z_1' });
  const service = Injector.create({
    providers: [
      PriceService,
      { provide: ApiService, useValue: { Call: apiCall } },
    ],
  }).get(PriceService);

  it('asks for the product of the price, the one field a price can expand', async () => {
    const changes = { nickname: 'Monthly' };

    await service.UpdatePrice('price_z_1', changes);

    expect(apiCall).toHaveBeenCalledWith('POST', 'prices/price_z_1', {
      nickname: 'Monthly',
      expand: ['product'],
    });
    expect(changes).toEqual({ nickname: 'Monthly' });
  });
});
