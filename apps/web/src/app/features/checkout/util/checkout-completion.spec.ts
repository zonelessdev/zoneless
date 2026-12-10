import type { CheckoutSession } from '@zoneless/shared-types';
import { GetCheckoutRedirectUrl } from './checkout-completion';

const Session = (fields: Partial<CheckoutSession>) =>
  ({ id: 'cs_z_1', ...fields } as CheckoutSession);

describe('GetCheckoutRedirectUrl', () => {
  it('gives the success URL, with the ID of the session put in', () => {
    expect(
      GetCheckoutRedirectUrl(
        Session({
          success_url: 'https://shop.example/thanks?s={CHECKOUT_SESSION_ID}',
        })
      )
    ).toBe('https://shop.example/thanks?s=cs_z_1');
  });

  it('prefers the URL the session is set to redirect to', () => {
    expect(
      GetCheckoutRedirectUrl(
        Session({
          success_url: 'https://shop.example/thanks',
          after_completion: {
            type: 'redirect',
            redirect: { url: 'https://shop.example/done' },
          },
        } as Partial<CheckoutSession>)
      )
    ).toBe('https://shop.example/done');
  });

  it('gives no URL to follow unless it is one of a web page', () => {
    for (const url of [
      'javascript:alert(1)',
      'data:text/html,x',
      'not a url',
    ]) {
      expect(GetCheckoutRedirectUrl(Session({ success_url: url }))).toBeNull();
    }
  });
});
