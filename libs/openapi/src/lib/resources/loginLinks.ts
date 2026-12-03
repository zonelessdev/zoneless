import type { LoginLink } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: LoginLink = {
  object: 'login_link',
  created: 1704067200,
  url: 'https://dashboard.yourdomain.com/login?token=ll_z_abc123...',
};

export const LOGIN_LINK_RESOURCE: ApiResource = {
  tag: 'Login Links',
  name: 'Login Link',
  type: 'LoginLink',
  description:
    'Login Links are single-use URLs that take an Express account directly to the login page for their Zoneless dashboard. A Login Link differs from an Account Link in that it takes the user directly to their Express dashboard rather than through an onboarding flow.\n\nYou can only create login links for Express accounts that are connected to your platform. The connected account must have already completed onboarding and have access to the Express Dashboard.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'Login links are for returning users who have already completed onboarding. For new accounts that need to complete onboarding, use [Account Links](https://docs.zoneless.com/account-links/object) instead.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/account/login_link',
};
