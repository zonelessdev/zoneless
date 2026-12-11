import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GetDocRoutes } from './docs-catalog';

const SPEC: {
  paths: Record<string, Record<string, { 'x-zoneless-docs-url': string }>>;
} = JSON.parse(
  readFileSync(
    join(__dirname, '../../../../../../libs/openapi/openapi.json'),
    'utf8'
  )
);

describe('docs catalog', () => {
  it('exposes the public guide and API slugs', () => {
    const routes = GetDocRoutes().map((route) => route.route);

    expect(routes).toContain('/quickstart');
    expect(routes).toContain('/accounts/create');
    expect(routes).toContain('/checkout-sessions');
  });

  it('links only to pages that exist', () => {
    const routes = GetDocRoutes();
    const known = new Set(routes.map(({ route }) => route));
    const broken = routes.flatMap(({ route, pages }) =>
      [...JSON.stringify(pages).matchAll(/href=\\"(\/[^"\\#?]*)/g)]
        .filter(([, path]) => !known.has(path))
        .map(([, path]) => `${route} links to ${path}`)
    );

    expect(broken).toEqual([]);
  });

  // An SDK prints the address beside the method. Where one is missing, list
  // the resource's pages in `docPageGroups`, under the first part of the address.
  it('has the page the spec names for every operation', () => {
    const known = new Set(
      GetDocRoutes().map(({ route }) => `https://docs.zoneless.com${route}`)
    );
    const named = Object.values(SPEC.paths).flatMap((methods) =>
      Object.values(methods).map(
        (operation) => operation['x-zoneless-docs-url']
      )
    );

    expect(named.filter((url) => !known.has(url))).toEqual([]);
  });
});
