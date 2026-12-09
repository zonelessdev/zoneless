import { STRIPE_PARITY } from './parity/stripe-parity';
import { DocPage } from './types';

const { endpoints, parameters, checked } = STRIPE_PARITY.score;
const Number = (value: number) => value.toLocaleString('en-GB');

export const STRIPE_PARITY_PAGE: DocPage = {
  id: 'stripe-parity',
  title: 'Stripe parity',
  description:
    "Every feature of Stripe's API, and how much of it Zoneless has today.",
  sections: [
    { left: [{ type: 'parity', parity: STRIPE_PARITY }] },
    {
      left: [
        { type: 'heading', level: 2, text: 'Outside the API' },
        {
          type: 'paragraph',
          text: "What a person does or sees without writing code: the dashboard, the pages a customer pays or signs up on, emails, receipts and reports. No file lists these for Stripe as its API is listed, so this part is drawn up by hand from Stripe's documentation and its dashboard, and each status is a judgement.",
        },
        { type: 'product-parity' },
      ],
    },
    {
      left: [
        { type: 'heading', level: 2, text: 'How to read this page' },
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
          text: "A comparison of two APIs shows what an endpoint takes, not what it does. So some behaviour is also checked by a test that runs against Stripe's test mode and against Zoneless. A feature lists what Stripe does and Zoneless does not yet, how many behaviours were found to match, and the day they were last checked. Some differences cannot be checked that way, such as one that shows only after a buyer has paid on Stripe's own page. Those are listed as not carried out yet, each with the reason no test checks it.",
        },
        {
          type: 'paragraph',
          text: 'Open a feature to see its endpoints. An endpoint Zoneless has says how many of its parameters a test has checked against Stripe, and how many of Stripe\'s it leaves out. Select the count to see them by name. To move an integration, see <a href="/migrate-from-stripe">Migrate from Stripe</a>.',
          html: true,
        },
      ],
    },
    {
      left: [
        { type: 'heading', level: 2, text: 'How the score is worked out' },
        {
          type: 'paragraph',
          text: "Every endpoint of Stripe's API counts the same, and that includes the ones marked not applicable, which Zoneless will not have. So the score cannot reach 100%.",
        },
        {
          type: 'list',
          items: [
            { text: 'An endpoint Zoneless does not have scores nothing.' },
            {
              text: "An endpoint it has scores up to a half for taking the parameters Stripe's takes. A parameter is one thing a request can give, such as <code>amount</code> or <code>customer</code>.",
              html: true,
            },
            {
              text: 'It scores up to the other half for how many of those parameters a test has given it and seen it behave as Stripe does.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: `Today Zoneless has ${Number(
            endpoints.have
          )} of Stripe's ${Number(
            endpoints.of
          )} endpoints. Between them they take ${Number(
            parameters.have
          )} of the ${Number(
            parameters.of
          )} parameters Stripe's take, and tests have checked ${Number(
            checked.have
          )} of those against Stripe. The score rises as endpoints are added, as they take more of what Stripe's take, and as more of their behaviour is checked.`,
        },
      ],
    },
  ],
};
