import { PRODUCT_CAPABILITIES, PRODUCT_CATALOG } from './data/parity/product';
import type { ParityItem, ProductArea } from './data/types';
import { PARITY_STATUSES, ParityCoverage, ProductParity } from './parity';

const Item = (
  name: string,
  status: ParityItem['status'],
  needs?: string[]
): ParityItem => ({
  id: `invoicing.group.${name.toLowerCase().replace(/ /g, '-')}`,
  name,
  status,
  ...(needs && { needs }),
});

const Area = (...groups: ParityItem[][]): ProductArea[] => [
  {
    name: 'Invoicing',
    description: 'Making an invoice.',
    groups: groups.map((features, index) => ({
      name: `Group ${index + 1}`,
      features,
    })),
  },
];

describe('ProductParity', () => {
  it('gives a group the status its features add up to', () => {
    const { areas } = ProductParity(
      Area(
        [Item('Logo', 'supported'), Item('Card art', 'not_applicable')],
        [Item('Logo', 'supported'), Item('Font', 'missing')],
        [Item('Font', 'missing'), Item('Card art', 'not_applicable')],
        [Item('Card art', 'not_applicable')],
        [Item('Logo', 'partial')]
      )
    );

    expect(areas[0].features.map((group) => group.status)).toEqual([
      'supported',
      'partial',
      'missing',
      'not_applicable',
      'partial',
    ]);
  });

  it('counts the features by status, and those of a group that apply', () => {
    const list = ProductParity(
      Area([
        Item('Logo', 'supported'),
        Item('Font', 'missing'),
        Item('Colour', 'partial'),
        Item('Card art', 'not_applicable'),
      ])
    );

    expect(list.totals).toEqual({
      supported: 1,
      partial: 1,
      missing: 1,
      not_applicable: 1,
    });
    expect(ParityCoverage(list.areas[0].features[0])).toBe('1 of 3 features');
  });

  it('counts the features that need a capability, and those that need it alone', () => {
    const Capability = (id: string) => ({ id, name: id, description: id });
    const { capabilities } = ProductParity(
      Area([
        Item('Receipt', 'missing', ['email']),
        Item('Invoice email', 'missing', ['email', 'pdf']),
        Item('Reminder', 'partial', ['email']),
        Item('Logo', 'supported'),
      ]),
      [Capability('pdf'), Capability('email'), Capability('refunds')]
    );

    expect(
      capabilities?.map(({ id, needed, alone }) => ({ id, needed, alone }))
    ).toEqual([
      { id: 'email', needed: 3, alone: 2 },
      { id: 'pdf', needed: 1, alone: 0 },
      { id: 'refunds', needed: 0, alone: 0 },
    ]);
  });
});

describe('The catalogue of what Stripe offers outside its API', () => {
  const groups = PRODUCT_CATALOG.flatMap((area) =>
    area.groups.map((group) => ({ area: area.name, ...group }))
  );

  it('gives every feature a name and one of the four statuses', () => {
    const wrong = groups.flatMap((group) =>
      group.features
        .filter(
          (feature) =>
            feature.name.trim() === '' ||
            !PARITY_STATUSES.includes(feature.status)
        )
        .map((feature) => `${group.area} / ${group.name} / ${feature.name}`)
    );

    expect(wrong).toEqual([]);
  });

  it('names each feature once in its group', () => {
    const repeated = groups.flatMap((group) => {
      const names = group.features.map((feature) => feature.name);
      return names
        .filter((name, index) => names.indexOf(name) !== index)
        .map((name) => `${group.area} / ${group.name} / ${name}`);
    });

    expect(repeated).toEqual([]);
  });

  it('gives every feature an ID of its own, of lowercase words', () => {
    const ids = groups.flatMap((group) =>
      group.features.map((feature) => feature.id)
    );

    expect(
      ids.filter((id) => !/^[a-z]+(\.[a-z0-9]+(-[a-z0-9]+)*){2}$/.test(id))
    ).toEqual([]);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  it('starts the IDs of an area with the same word', () => {
    const starts = PRODUCT_CATALOG.map(
      (area) =>
        new Set(
          area.groups.flatMap((group) =>
            group.features.map((feature) => feature.id.split('.')[0])
          )
        ).size
    );

    expect(starts).toEqual(PRODUCT_CATALOG.map(() => 1));
  });

  it('names only capabilities that are listed, each once', () => {
    const known = PRODUCT_CAPABILITIES.map((capability) => capability.id);
    const wrong = groups.flatMap((group) =>
      group.features
        .filter(
          ({ needs = [] }) =>
            needs.some((need) => !known.includes(need)) ||
            new Set(needs).size !== needs.length
        )
        .map((feature) => feature.id)
    );

    expect(new Set(known).size).toBe(known.length);
    expect(wrong).toEqual([]);
  });

  it('names no capability for a feature Zoneless has, or will not have', () => {
    const wrong = groups.flatMap((group) =>
      group.features
        .filter(
          (feature) =>
            feature.needs !== undefined &&
            (feature.needs.length === 0 ||
              feature.status === 'supported' ||
              feature.status === 'not_applicable')
        )
        .map((feature) => feature.id)
    );

    expect(wrong).toEqual([]);
  });

  it('says what Zoneless has of a feature it has only part of', () => {
    const unexplained = groups.flatMap((group) =>
      group.features
        .filter((feature) => feature.status === 'partial' && !feature.note)
        .map((feature) => `${group.area} / ${group.name} / ${feature.name}`)
    );

    expect(unexplained).toEqual([]);
  });
});
