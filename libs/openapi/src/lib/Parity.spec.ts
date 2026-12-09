import { CompareSpecs } from './CompareSpecs';
import type { JsonSchema, OpenApiDocument, OpenApiOperation } from './OpenApi';
import {
  BuildParity,
  PARITY_GAP_REASONS,
  type ParityAreaSpec,
  type ParityGap,
} from './Parity';

const wallet: JsonSchema = {
  type: 'object',
  properties: { id: { type: 'string' } },
  required: ['id'],
};

function Operation(parameters: string[] = []): OpenApiOperation {
  return {
    operationId: 'Operation',
    summary: '',
    description: '',
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: Object.fromEntries(
              parameters.map((name) => [name, { type: 'string' }])
            ),
          },
        },
      },
    },
    responses: {
      '200': {
        description: 'Successful response.',
        content: { 'application/json': { schema: wallet } },
      },
    },
  };
}

function Spec(paths: OpenApiDocument['paths']): OpenApiDocument {
  return {
    openapi: '3.1.0',
    info: { title: 'Test', version: '2026-01-01' },
    paths,
    components: { schemas: {} },
  };
}

const stripe = Spec({
  '/v1/wallets': { get: Operation(), post: Operation(['label', 'memo']) },
  '/v1/wallets/{wallet}': { get: Operation() },
  '/v1/wallets/{wallet}/freezes': { post: Operation() },
  '/v1/coupons': { post: Operation() },
  '/v1/cards': { post: Operation() },
  '/v1/quotes': { get: Operation() },
  '/v2/core/ledgers': { get: Operation() },
  '/v2/core/wallets': { get: Operation() },
});
const zoneless = Spec({
  '/v1/wallets': { get: Operation(), post: Operation(['label']) },
  '/v1/wallets/{id}': { get: Operation() },
});

const OTHER = { name: 'Other', description: 'The rest.' };

function Build(catalog: ParityAreaSpec[]) {
  return BuildParity(
    CompareSpecs(zoneless, stripe, '/v1'),
    stripe,
    catalog,
    OTHER
  );
}

const Area = (features: ParityAreaSpec['features']): ParityAreaSpec[] => [
  { name: 'Money', description: 'Moving it.', features },
];

describe('BuildParity', () => {
  it('gives an endpoint to the feature with the longest path that fits', () => {
    const [area] = Build(
      Area([
        { name: 'Wallets', paths: ['/v1/wallets'] },
        { name: 'Freezes', paths: ['/v1/wallets/{}/freezes'] },
      ])
    ).areas;

    expect(area.features[0].endpoints.map((each) => each.path)).toEqual([
      '/v1/wallets',
      '/v1/wallets',
      '/v1/wallets/{wallet}',
    ]);
    expect(area.features[1].endpoints).toEqual([
      {
        method: 'POST',
        path: '/v1/wallets/{wallet}/freezes',
        supported: false,
      },
    ]);
  });

  it('works out the status of a feature from its endpoints', () => {
    const [area] = Build(
      Area([
        { name: 'Wallets', paths: ['/v1/wallets'] },
        { name: 'Wallets alone', paths: ['/v1/wallets/{}'] },
        { name: 'Coupons', paths: ['/v1/coupons'] },
      ])
    ).areas;

    expect(area.features.map((each) => [each.name, each.status])).toEqual([
      ['Wallets', 'supported'],
      ['Wallets alone', 'partial'],
      ['Coupons', 'missing'],
    ]);
  });

  it('names the parameters of Stripe that an endpoint leaves out', () => {
    const [area] = Build(
      Area([{ name: 'Wallets', paths: ['/v1/wallets'] }])
    ).areas;

    expect(area.features[0].endpoints).toContainEqual({
      method: 'POST',
      path: '/v1/wallets',
      supported: true,
      missingParameters: ['memo'],
      parameters: 1,
    });
  });

  it('says which endpoints and parameters a conformance test has given', () => {
    const parity = BuildParity(
      CompareSpecs(zoneless, stripe, '/v1'),
      stripe,
      Area([{ name: 'Wallets', paths: ['/v1/wallets'] }]),
      OTHER,
      {
        requests: [
          { method: 'GET', path: '/v1/wallets/{}', parameters: [] },
          // `memo` is not a parameter both take, so it is not one checked.
          {
            method: 'POST',
            path: '/v1/wallets',
            parameters: ['label', 'memo'],
          },
        ],
      }
    );

    expect(
      parity.areas[0].features[0].endpoints.filter((each) => each.supported)
    ).toEqual([
      { method: 'GET', path: '/v1/wallets', supported: true, parameters: 0 },
      {
        method: 'POST',
        path: '/v1/wallets',
        supported: true,
        missingParameters: ['memo'],
        parameters: 1,
        checked: true,
        checkedParameters: ['label'],
      },
      {
        method: 'GET',
        path: '/v1/wallets/{wallet}',
        supported: true,
        parameters: 0,
        checked: true,
      },
    ]);
  });

  it('scores an endpoint half for what it takes and half for what was checked', () => {
    const Score = (
      requests: { method: string; path: string; parameters: string[] }[]
    ) =>
      BuildParity(
        CompareSpecs(zoneless, stripe, '/v1'),
        stripe,
        Area([
          { name: 'Wallets', paths: ['/v1/wallets'] },
          { name: 'Cards', paths: ['/v1/cards'], status: 'not_applicable' },
        ]),
        OTHER,
        { requests }
      ).score;

    // Of Stripe's nine endpoints, one of them of a feature that does not
    // apply, Zoneless has three. Two take no parameter, and the third takes
    // one of Stripe's two.
    expect(Score([])).toEqual({
      percent: 13.9,
      endpoints: { have: 3, of: 9 },
      parameters: { have: 1, of: 2 },
      checked: { have: 0, of: 1 },
    });
    expect(
      Score([
        { method: 'GET', path: '/v1/wallets', parameters: [] },
        { method: 'POST', path: '/v1/wallets', parameters: ['label'] },
      ])
    ).toMatchObject({ percent: 25, checked: { have: 1, of: 1 } });
  });

  it('calls a feature partial when part of it is not carried out', () => {
    const gaps: ParityGap[] = [
      { text: 'label is stored and not shown.', reason: 'page' },
    ];
    const [area] = Build(
      Area([{ name: 'Wallets', paths: ['/v1/wallets'], gaps }])
    ).areas;

    expect(area.features[0]).toMatchObject({ status: 'partial', gaps });
  });

  it('gives the page the reasons a gap can have', () => {
    expect(Build(Area([])).gapReasons).toEqual(PARITY_GAP_REASONS);
  });

  it('keeps the status and the note the catalogue gives', () => {
    const note = 'A customer pays from a wallet.';
    const [area] = Build(
      Area([
        { name: 'Cards', paths: ['/v1/cards'], status: 'not_applicable', note },
        { name: 'Statements', status: 'missing' },
      ])
    ).areas;

    expect(area.features).toEqual([
      expect.objectContaining({ status: 'not_applicable', note }),
      { name: 'Statements', status: 'missing', endpoints: [] },
    ]);
  });

  it('lists the endpoints of each version of the API', () => {
    const [area] = Build(
      Area([
        { name: 'Wallets', paths: ['/v1/wallets'] },
        { name: 'Wallets of v2', paths: ['/v2/core/wallets'] },
      ])
    ).areas;

    expect(area.features[1]).toEqual({
      name: 'Wallets of v2',
      status: 'missing',
      endpoints: [
        { method: 'GET', path: '/v2/core/wallets', supported: false },
      ],
    });
  });

  it('lists the endpoints no feature claims, so none is left out', () => {
    const parity = Build(Area([{ name: 'Wallets', paths: ['/v1/wallets'] }]));

    expect(parity.areas[1]).toMatchObject({
      name: 'Other',
      features: [
        { name: 'cards' },
        { name: 'coupons' },
        { name: 'quotes' },
        { name: 'v2/core' },
      ],
    });
    expect(parity.totals).toEqual({
      supported: 0,
      partial: 1,
      missing: 4,
      not_applicable: 0,
    });
    expect(parity.stripeVersion).toBe('2026-01-01');
  });
});
