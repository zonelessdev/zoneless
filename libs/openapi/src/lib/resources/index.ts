import type { ApiResource } from '../OpenApi';
import { ACCOUNT_LINK_RESOURCE } from './accountLinks';
import { BALANCE_RESOURCE } from './balance';
import { BALANCE_TRANSACTION_RESOURCE } from './balanceTransactions';
import { CUSTOMER_RESOURCE } from './customers';
import { LOGIN_LINK_RESOURCE } from './loginLinks';
import { PRICE_RESOURCE } from './prices';
import { PRODUCT_RESOURCE } from './products';
import { TOPUP_RESOURCE } from './topups';
import { TRANSFER_RESOURCE } from './transfers';

export const RESOURCES: ApiResource[] = [
  ACCOUNT_LINK_RESOURCE,
  BALANCE_RESOURCE,
  BALANCE_TRANSACTION_RESOURCE,
  CUSTOMER_RESOURCE,
  LOGIN_LINK_RESOURCE,
  PRICE_RESOURCE,
  PRODUCT_RESOURCE,
  TOPUP_RESOURCE,
  TRANSFER_RESOURCE,
];
