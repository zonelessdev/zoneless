import type { AccountLink } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: AccountLink = {
  object: 'account_link',
  created: 1704067200,
  expires_at: 1704070800,
  url: 'https://dashboard.yourdomain.com/onboard?token=al_z_abc123...',
};

export const ACCOUNT_LINK_RESOURCE: ApiResource = {
  tag: 'Account Links',
  name: 'Account Link',
  type: 'AccountLink',
  description:
    'Account Links are the means by which a platform grants a connected account permission to access Zoneless-hosted applications, such as the onboarding flow.\n\nAfter creating a connected account, create an account link and redirect the user to the `url` to guide them through onboarding. Once they complete onboarding or leave the flow, they will be redirected to your `return_url`.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'Account links are single-use URLs that expire after 1 hour. When the user visits the URL, they are taken through the Connect Onboarding flow to complete their account setup and connect their Solana wallet.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/account_links',
};
