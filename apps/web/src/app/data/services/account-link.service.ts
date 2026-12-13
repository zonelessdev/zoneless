import { Injectable, inject, WritableSignal, signal } from '@angular/core';
import {
  AuthService,
  ExchangeContext,
  ApiService,
  type ApiError,
} from '../../core';
import type { AccountLink } from '@zoneless/shared-types';
import type { CreateAccountLinkInput } from '@zoneless/shared-schemas';

export interface LinkError {
  type: string;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class AccountLinkService {
  private readonly auth = inject(AuthService);
  private readonly api = inject(ApiService);

  accountId: WritableSignal<string> = signal('');
  linkContext: WritableSignal<ExchangeContext | null> = signal(null);
  linkError: WritableSignal<LinkError | null> = signal(null);

  Reset(): void {
    this.accountId.set('');
    this.linkContext.set(null);
    this.linkError.set(null);
  }

  /**
   * Create an account link for connected-account onboarding or update.
   */
  async CreateAccountLink(data: CreateAccountLinkInput): Promise<AccountLink> {
    return this.api.Call<AccountLink>('POST', 'account_links', data);
  }

  async ExchangeToken(token: string): Promise<void> {
    this.linkError.set(null);

    try {
      // Exchange the token for a JWT and get the session context
      const { context } = await this.auth.Exchange(token);

      this.linkContext.set(context);
      this.accountId.set(context.account);
    } catch (error: unknown) {
      console.error('Failed to exchange token:', error);
      this.linkContext.set(null);

      // A link that was already used is answered with the code link_expired
      const apiError = error as ApiError | undefined;
      if (apiError?.code === 'link_expired') {
        this.linkError.set({
          type: 'link_expired',
          message: apiError.message || 'This link is no longer valid',
        });
      } else {
        this.linkError.set({
          type: 'unknown_error',
          message: 'An error occurred while processing this link',
        });
      }
      throw error;
    }
  }
}
