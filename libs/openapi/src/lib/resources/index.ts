import type { ApiResource } from '../OpenApi';
import { ACCOUNT_LINK_RESOURCE } from './accountLinks';
import { CUSTOMER_RESOURCE } from './customers';
import { LOGIN_LINK_RESOURCE } from './loginLinks';

export const RESOURCES: ApiResource[] = [
  ACCOUNT_LINK_RESOURCE,
  CUSTOMER_RESOURCE,
  LOGIN_LINK_RESOURCE,
];
