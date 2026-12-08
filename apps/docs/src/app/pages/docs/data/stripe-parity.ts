import { STRIPE_PARITY } from './parity/stripe-parity';
import { DocPage } from './types';

export const STRIPE_PARITY_PAGE: DocPage = {
  id: 'stripe-parity',
  title: 'Stripe parity',
  description:
    "Every feature of Stripe's API, and how much of it Zoneless has today.",
  sections: [
    {
      left: [
        {
          type: 'paragraph',
          text: `Zoneless follows the structure of Stripe's API, so that an integration written for Stripe needs little change. This page lists every feature of Stripe's API, in its v1 and v2 versions, and how much of it Zoneless has. It is worked out by comparing the two APIs, endpoint by endpoint, against version <code>${STRIPE_PARITY.stripeVersion}</code> of Stripe's.`,
          html: true,
        },
        {
          type: 'list',
          items: [
            {
              text: '<strong>Supported:</strong> Zoneless has every endpoint of the feature.',
              html: true,
            },
            {
              text: '<strong>Partial:</strong> Zoneless has some of its endpoints, or has them all and does not carry out a part of what they take.',
              html: true,
            },
            {
              text: '<strong>Missing:</strong> Zoneless has none of it yet.',
              html: true,
            },
            {
              text: '<strong>Not applicable:</strong> it belongs to cards, bank accounts or physical hardware, which Zoneless does not offer.',
              html: true,
            },
          ],
        },
        {
          type: 'paragraph',
          text: "A comparison of two APIs shows what an endpoint takes, not what it does. So some behaviour is also checked by a test that runs against Stripe's test mode and against Zoneless. A feature lists what Stripe does and Zoneless does not yet, how many behaviours were found to match, and the day they were last checked.",
        },
        {
          type: 'paragraph',
          text: 'Open a feature to see its endpoints. An endpoint Zoneless has says how many of its parameters a test has checked against Stripe, and how many of Stripe\'s it leaves out. Select the count to see them by name. To move an integration, see <a href="/migrate-from-stripe">Migrate from Stripe</a>.',
          html: true,
        },
        {
          type: 'paragraph',
          text: "The score at the top counts every endpoint of Stripe that applies the same. An endpoint Zoneless lacks scores nothing. One it has scores half for the share of Stripe's parameters it takes, and half for the share of those that a test has checked against Stripe. So the score rises as endpoints are added, as they take more of what Stripe's take, and as more of their behaviour is checked.",
          html: true,
        },
      ],
    },
    { left: [{ type: 'parity', parity: STRIPE_PARITY }] },
  ],
};
