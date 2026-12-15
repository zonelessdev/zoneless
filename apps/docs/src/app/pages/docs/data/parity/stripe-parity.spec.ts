import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  ConformanceBehavioursByFolder,
  ConformanceFolder,
  PARITY_CATALOG,
  ReadConformanceTests,
} from '@zoneless/openapi';
import { GeneratePageMarkdown } from '../../docs-markdown';
import { STRIPE_PARITY_PAGE } from '../stripe-parity';
import { STRIPE_PARITY } from './stripe-parity';

const spec: { paths: Record<string, Record<string, unknown>> } = JSON.parse(
  readFileSync(
    join(__dirname, '../../../../../../../../libs/openapi/openapi.json'),
    'utf8'
  )
);
const Key = (method: string, path: string) =>
  `${method.toLowerCase()} ${path.replace(/\{[^}]+\}/g, '{}')}`;
const served = new Set(
  Object.entries(spec.paths).flatMap(([path, methods]) =>
    Object.keys(methods).map((method) => Key(method, path))
  )
);
const features = STRIPE_PARITY.areas.flatMap((area) => area.features);
const conformance = ReadConformanceTests(
  join(__dirname, '../../../../../../../../apps/api-e2e/src/conformance')
);

// The page is generated with Stripe's spec, which the tests do not download.
// These catch the page falling behind the API or the catalogue; run
// `npx nx run docs:generate-parity` to bring it up to date.
describe('The page on Stripe parity', () => {
  it('says an endpoint is supported when the API serves it, and only then', () => {
    const wrong = features
      .flatMap((feature) => feature.endpoints)
      .filter(
        (each) => served.has(Key(each.method, each.path)) !== each.supported
      )
      .map((each) => `${each.method} ${each.path}`);

    expect(wrong).toEqual([]);
  });

  it('has the features, notes and gaps of the catalogue', () => {
    for (const area of PARITY_CATALOG) {
      const generated = STRIPE_PARITY.areas.find(
        (each) => each.name === area.name
      );

      expect(
        generated?.features.map(({ name, note, gaps }) => ({
          name,
          note,
          gaps,
        }))
      ).toEqual(
        area.features.map(({ name, note, gaps }) => ({ name, note, gaps }))
      );
    }
  });

  // A test of conformance says something true of Stripe only once it has
  // passed there. Run `npx nx run api-e2e:conformance-stripe`, which needs a
  // test-mode key of Stripe, then `npx nx run docs:generate-parity`.
  it('has no conformance test that has not passed against Stripe as it is now', () => {
    const unchecked = conformance
      .filter((test) => !test.checked)
      .map((test) => test.path);

    expect(unchecked).toEqual([]);
  });

  it('keeps each conformance test in the folder of a feature', () => {
    const folders = PARITY_CATALOG.flatMap((area) => area.features).map(
      (feature) => ConformanceFolder(feature.name)
    );
    const astray = conformance
      .filter((test) => !folders.includes(test.folder))
      .map((test) => test.path);

    expect(astray).toEqual([]);
  });

  it('lists what the conformance tests check', () => {
    const checked = Object.fromEntries(
      ConformanceBehavioursByFolder(conformance)
    );
    const listed = Object.fromEntries(
      features
        .filter((feature) => feature.behaviours)
        .map((feature) => [ConformanceFolder(feature.name), feature.behaviours])
    );

    expect(listed).toEqual(checked);
  });

  it('counts each feature once in its totals', () => {
    const total = Object.values(STRIPE_PARITY.totals).reduce(
      (sum, count) => sum + count,
      0
    );

    expect(total).toBe(features.length);
  });

  it('says of every gap why no test checks it against Stripe', () => {
    const reasons = STRIPE_PARITY.areas.flatMap((area) =>
      area.features.flatMap((feature) =>
        (feature.gaps ?? []).map(({ reason }) => reason)
      )
    );

    expect(reasons.length).toBeGreaterThan(0);
    expect(
      reasons.filter((reason) => !STRIPE_PARITY.gapReasons?.[reason])
    ).toEqual([]);
  });

  it('is written out for an agent as a table and the gaps of each feature', () => {
    const markdown = GeneratePageMarkdown(STRIPE_PARITY_PAGE);

    expect(markdown).toContain('| Feature | Status | Endpoints | Note |');
    expect(markdown).toMatch(
      /\| Shipping rates \| Missing \| 0 of \d+ endpoints \|/
    );
    expect(markdown).toMatch(
      /- Not carried out yet: .+ No test checks this against Stripe: \w/
    );
    expect(markdown).toMatch(
      /Behaviour checked against Stripe's test mode on \d{4}-\d{2}-\d{2}:/
    );
    expect(markdown).toContain('- Matches Stripe: ');
    expect(markdown).toContain(
      '- Stripe does this and Zoneless does not yet: '
    );
    expect(markdown).toContain('`POST /v1/shipping_rates`: Missing');
    expect(markdown).toMatch(/\d+(\.\d)?% of Stripe's API\./);
    expect(markdown).toMatch(/\d+ left out\..* Left out: `[a-z_.[\]]+`/);
    expect(markdown).toMatch(/Checked against Stripe: `[a-z_.[\]]+`/);
  });
});
