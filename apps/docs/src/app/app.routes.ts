import { Route, UrlMatchResult, UrlSegment } from '@angular/router';
import { Docs } from './pages/docs/docs';

/**
 * Matches `/`, `/:section` and `/:section/:subsection` as one route. With a
 * route for each, the router would build the page again on moving between them,
 * and the sidebar would lose its scroll position.
 */
export function MatchDocsPage(segments: UrlSegment[]): UrlMatchResult | null {
  if (segments.length > 2) return null;

  const [section, subsection] = segments;
  return {
    consumed: segments,
    posParams: {
      ...(section && { section }),
      ...(subsection && { subsection }),
    },
  };
}

export const appRoutes: Route[] = [
  { path: 'docs', pathMatch: 'full', redirectTo: '' },
  { path: 'docs/:section/:subsection', redirectTo: '/:section/:subsection' },
  { path: 'docs/:section', redirectTo: '/:section' },
  { matcher: MatchDocsPage, component: Docs },
];
