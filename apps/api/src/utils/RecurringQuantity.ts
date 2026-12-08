import type { CheckoutSessionLineItem } from '@zoneless/shared-types';
import { AppError } from './AppError';
import { ERRORS } from './Errors';

/**
 * A subscription takes one unit of its price each period, which is all its
 * on-chain plan allows. A larger quantity would be recorded in full and
 * collected as one unit, so it is refused until a plan can take more.
 */
export function AssertRecurringQuantity(
  lineItems: CheckoutSessionLineItem[]
): void {
  const isOver = lineItems.some(
    (item) =>
      typeof item.price !== 'string' &&
      item.price?.type === 'recurring' &&
      (item.quantity ?? 1) > 1
  );
  if (isOver) {
    throw new AppError(
      'A line item with a recurring price supports a quantity of 1',
      ERRORS.INVALID_REQUEST.status,
      ERRORS.INVALID_REQUEST.type
    );
  }
}
