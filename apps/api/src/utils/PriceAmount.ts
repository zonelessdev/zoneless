import { Price } from '@zoneless/shared-types';

/**
 * What a quantity of a price costs. A price sold in packs has a
 * `transform_quantity`: the quantity is divided by the size of a pack and
 * rounded before it is multiplied, so 25 of a price sold in tens, rounded up,
 * cost three times its amount.
 */
export function PriceAmount(
  price: Pick<Price, 'unit_amount' | 'transform_quantity'>,
  quantity: number
): number {
  const transform = price.transform_quantity;
  const Round = transform?.round === 'down' ? Math.floor : Math.ceil;
  const units = transform ? Round(quantity / transform.divide_by) : quantity;
  return Math.round((price.unit_amount ?? 0) * units);
}
