import { GetDocRoutes } from './docs-catalog';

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
});
