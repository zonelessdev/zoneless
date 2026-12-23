import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { AuthService, MetaService, type ApiError } from '../../core';
import { LoginComponent } from './login.component';

describe('LoginComponent link exchange', () => {
  const router = { navigateByUrl: jest.fn() };
  const exchange = jest.fn();

  function Render(
    path = '/login?token=ll_z_link'
  ): ComponentFixture<LoginComponent> {
    window.history.pushState({}, '', path);
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: MetaService, useValue: { SetMetaTitle: jest.fn() } },
        { provide: Router, useValue: router },
        { provide: AuthService, useValue: { Exchange: exchange } },
      ],
    });
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(() => {
    exchange.mockReset();
    router.navigateByUrl.mockReset();
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    window.history.pushState({}, '', '/');
    jest.restoreAllMocks();
  });

  it('sends a person whose link was used to session expired', async () => {
    const error = Object.assign(new Error('This link has already been used'), {
      code: 'link_expired',
    }) as ApiError;
    exchange.mockRejectedValue(error);

    const fixture = Render();
    await fixture.whenStable();

    expect(router.navigateByUrl).toHaveBeenCalledWith(
      '/session-expired?reason=link_expired'
    );
    expect(fixture.componentInstance.exchangeError()).toBe(false);
  });

  it('keeps a person on the page after a request with no response and lets them try again', async () => {
    exchange
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce({ token: 'jwt_z_token', context: {} });

    const fixture = Render();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.navigateByUrl).not.toHaveBeenCalled();
    expect(fixture.componentInstance.exchangeError()).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Something went wrong');
    const retry = fixture.nativeElement.querySelector(
      'button'
    ) as HTMLButtonElement;
    expect(retry.textContent?.trim()).toBe('Try again');

    retry.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(exchange).toHaveBeenCalledTimes(2);
    expect(exchange).toHaveBeenLastCalledWith('ll_z_link');
    expect(router.navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('sends a person with no token to session expired', async () => {
    const fixture = Render('/login');
    await fixture.whenStable();

    expect(exchange).not.toHaveBeenCalled();
    expect(router.navigateByUrl).toHaveBeenCalledWith(
      '/session-expired?reason=link_invalid'
    );
  });
});
