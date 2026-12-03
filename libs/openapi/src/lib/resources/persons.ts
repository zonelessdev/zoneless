import type { Person } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const NO_REQUIREMENTS: NonNullable<Person['requirements']> = {
  alternatives: [],
  currently_due: [],
  errors: [],
  eventually_due: [],
  past_due: [],
  pending_verification: [],
};

export const PERSON_EXAMPLE: Person = {
  id: 'person_z_1MqjB62eZvKYlo2CaeEJzKVR',
  object: 'person',
  account: 'acct_z_1032D82eZvKYlo2C',
  address: {
    city: 'San Francisco',
    country: 'US',
    line1: '123 Market St',
    line2: 'Suite 400',
    postal_code: '94105',
    state: 'CA',
  },
  created: 1704067200,
  dob: { day: 15, month: 6, year: 1990 },
  email: 'tom.jones@example.com',
  first_name: 'Tom',
  future_requirements: NO_REQUIREMENTS,
  id_number_provided: false,
  last_name: 'Jones',
  metadata: {},
  phone: '+14155551234',
  platform_account: 'acct_z_Platform123abc',
  relationship: {
    authorizer: null,
    director: false,
    executive: false,
    legal_guardian: null,
    owner: true,
    percent_ownership: 100,
    representative: true,
    title: 'CEO',
  },
  requirements: NO_REQUIREMENTS,
  ssn_last_4_provided: true,
  verification: {
    additional_document: null,
    details: null,
    details_code: null,
    document: { back: null, details: null, details_code: null, front: null },
    status: 'unverified',
  },
};

export const PERSON_RESOURCE: ApiResource = {
  tag: 'Persons',
  name: 'Person',
  type: 'Person',
  description:
    "This is an object representing a person associated with a Zoneless account. Persons are used to collect information about individuals associated with the account's legal entity, such as owners, directors, executives, and representatives.",
  notes: [
    {
      variant: 'info',
      title: 'Fewer fields:',
      text: 'A person has fewer fields here than in Stripe. The Japan-specific fields (`address_kana`, `address_kanji`, `name_kana`, `name_kanji`) and some rarely used ones (`maiden_name`, `nationality`, `political_exposure`, `registered_address`, `gender`, `full_name_aliases`) are not supported.',
    },
  ],
  example: PERSON_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/persons',
};
