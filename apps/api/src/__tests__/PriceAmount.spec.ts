import { PriceAmount } from '../utils/PriceAmount';

describe('PriceAmount', () => {
  it('multiplies the amount of a price by the quantity', () => {
    expect(PriceAmount({ unit_amount: 900 }, 25)).toBe(22500);
  });

  it('charges a price sold in packs for each pack begun, when it rounds up', () => {
    const price = {
      unit_amount: 900,
      transform_quantity: { divide_by: 10, round: 'up' as const },
    };

    expect(PriceAmount(price, 25)).toBe(2700);
    expect(PriceAmount(price, 30)).toBe(2700);
  });

  it('charges it for whole packs alone, when it rounds down', () => {
    const price = {
      unit_amount: 900,
      transform_quantity: { divide_by: 10, round: 'down' as const },
    };

    expect(PriceAmount(price, 25)).toBe(1800);
    expect(PriceAmount(price, 9)).toBe(0);
  });

  it('counts a price with no amount as free', () => {
    expect(PriceAmount({ unit_amount: null }, 3)).toBe(0);
  });
});
