import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { appRoutes } from './app.routes';
import { Docs } from './pages/docs/docs';

describe('appRoutes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(appRoutes)] });
    harness = await RouterTestingHarness.create();
  });

  it('keeps the page, and so the sidebar, when moving between URLs', async () => {
    const docs = await harness.navigateByUrl('/', Docs);
    expect(docs.activeSection()).toBe('payment-link-quickstart');

    expect(await harness.navigateByUrl('/account-links', Docs)).toBe(docs);
    expect(docs.activeSection()).toBe('account-links');
    expect(docs.activeSubSection()).toBe('');

    expect(await harness.navigateByUrl('/account-links/create', Docs)).toBe(
      docs
    );
    expect(docs.activeSubSection()).toBe('create');

    expect(await harness.navigateByUrl('/', Docs)).toBe(docs);
    expect(docs.activeSection()).toBe('payment-link-quickstart');
    expect(docs.activeSubSection()).toBe('');
  });

  it('redirects the old /docs URLs', async () => {
    const docs = await harness.navigateByUrl('/docs/accounts/create', Docs);
    expect(docs.activeSection()).toBe('accounts');
    expect(docs.activeSubSection()).toBe('create');
  });
});
