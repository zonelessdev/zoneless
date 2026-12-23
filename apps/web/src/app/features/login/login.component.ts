import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { Router } from '@angular/router';

import { MetaService, AuthService, type ApiError } from '../../core';
import { PageLoaderComponent } from '../../shared';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [PageLoaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  private token: string | null = null;
  exchangeError: WritableSignal<boolean> = signal(false);

  async ngOnInit(): Promise<void> {
    this.meta.SetMetaTitle('Sign in');

    this.token = this.GetTokenFromUrl();

    if (!this.token) {
      this.router.navigateByUrl('/session-expired?reason=link_invalid');
      return;
    }

    await this.ExchangeToken(this.token);
  }

  async RetryExchange(): Promise<void> {
    const token = this.token;
    if (!token) {
      this.router.navigateByUrl('/session-expired?reason=link_invalid');
      return;
    }

    await this.ExchangeToken(token);
  }

  private async ExchangeToken(token: string): Promise<void> {
    this.exchangeError.set(false);
    try {
      await this.auth.Exchange(token);
      this.router.navigateByUrl('/');
    } catch (err: unknown) {
      console.error('Login failed:', err);
      const apiError = err as ApiError | undefined;
      if (apiError?.code === 'link_expired') {
        this.router.navigateByUrl('/session-expired?reason=link_expired');
        return;
      }
      this.exchangeError.set(true);
    }
  }

  private GetTokenFromUrl(): string | null {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    return urlParams.get('token');
  }
}
