import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PARITY_CATALOG } from '@zoneless/openapi';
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

  it('counts each feature once in its totals', () => {
    const total = Object.values(STRIPE_PARITY.totals).reduce(
      (sum, count) => sum + count,
      0
    );

    expect(total).toBe(features.length);
  });

  it('is written out for an agent as a table and the gaps of each feature', () => {
    const markdown = GeneratePageMarkdown(STRIPE_PARITY_PAGE);

    expect(markdown).toContain('| Feature | Status | Endpoints | Note |');
    expect(markdown).toMatch(/\| Refunds \| Missing \| 0 of \d+ endpoints \|/);
    expect(markdown).toContain('- Not carried out yet: ');
    expect(markdown).toContain('`POST /v1/refunds`: Missing');
    expect(markdown).toMatch(/parameters? left out: `[a-z_.[\]]+`/);
  });
});
