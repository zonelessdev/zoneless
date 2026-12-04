import { GUIDE_EXAMPLES } from './generated/guide-examples';
import { DocPage } from './types';

export const CONNECTED_ACCOUNTS_PAGE: DocPage = {
  id: 'connected-accounts',
  title: 'Connected Accounts',
  description:
    'If you use Zoneless, you can issue requests on behalf of your connected accounts. To act as a connected account, include a Zoneless-Account header containing the connected account ID, which starts with the acct_z_ prefix.',
  stripeDocsUrl: 'https://docs.stripe.com/api/connected-accounts',
  sections: [
    {
      left: [
        {
          type: 'paragraph',
          text: 'The connected account ID is set per-request via the <code>Zoneless-Account</code> header. When using the Node.js SDK, pass the <code>zonelessAccount</code> option instead. Methods on the returned object reuse the same account ID.',
          html: true,
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Stripe equivalent: ',
          text: "The <code>Zoneless-Account</code> header is the equivalent of Stripe's <code>Stripe-Account</code> header. The API reads <code>Stripe-Account</code> too, and uses <code>Zoneless-Account</code> when a request has both. In the same way, each SDK takes Stripe's name for its option, such as <code>stripeAccount</code> for <code>zonelessAccount</code> in Node.js.",
          html: true,
        },
        {
          type: 'paragraph',
          text: 'Use your platform API key to authenticate, then specify which connected account the request should act on. This allows your platform to retrieve balances, create payouts, and perform other operations on behalf of any connected account.',
        },
        {
          type: 'list',
          items: [
            {
              text: 'Related guide: <a href="/authentication">Authentication</a>',
              html: true,
            },
            {
              text: 'API reference: <a href="/accounts">Accounts API</a>',
              html: true,
            },
          ],
        },
      ],
      right: [
        {
          type: 'code',
          title: 'Acting as a connected account',
          tabs: GUIDE_EXAMPLES['retrieve-balance-as-account'],
        },
      ],
    },
  ],
};
