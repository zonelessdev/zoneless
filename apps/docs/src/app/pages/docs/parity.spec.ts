import { PRODUCT_CATALOG } from './data/parity/product';
import type { ParityItem, ProductArea } from './data/types';
import { PARITY_STATUSES, ParityCoverage, ProductParity } from './parity';

const Item = (name: string, status: ParityItem['status']): ParityItem => ({
  name,
  status,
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

  it('says what Zoneless has of a feature it has only part of', () => {
    const unexplained = groups.flatMap((group) =>
      group.features
        .filter((feature) => feature.status === 'partial' && !feature.note)
        .map((feature) => `${group.area} / ${group.name} / ${feature.name}`)
    );

    expect(unexplained).toEqual([]);
  });
});
