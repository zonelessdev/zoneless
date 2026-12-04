import { Request } from 'express';
import { ReadCredential } from '../utils/Credential';

const API_KEY = 'sk_test_z_4kV9mQ2xR7';
const SESSION = 'eyJhbGciOiJIUzI1NiJ9.eyJhY2NvdW50X2lkIjoiYWNjdF96XzEifQ.c2ln';

function RequestWith(headers: Record<string, string>): Request {
  return { headers } as Request;
}

describe('ReadCredential', () => {
  it.each([
    ['in x-api-key', { 'x-api-key': API_KEY }],
    [
      'as a bearer token, as Stripe sends one',
      { authorization: `Bearer ${API_KEY}` },
    ],
    ['as a bearer token in lowercase', { authorization: `bearer ${API_KEY}` }],
    [
      'as a bearer token with more than one space',
      { authorization: `Bearer   ${API_KEY} ` },
    ],
    ['alone in Authorization', { authorization: API_KEY }],
  ])('reads an API key %s', (_, headers) => {
    expect(ReadCredential(RequestWith(headers))).toEqual({
      type: 'api_key',
      token: API_KEY,
    });
  });

  it('reads the bearer token of a dashboard session as a session', () => {
    expect(
      ReadCredential(RequestWith({ authorization: `Bearer ${SESSION}` }))
    ).toEqual({ type: 'session', token: SESSION });
  });

  it('takes a bearer token that starts as an API key does for an API key', () => {
    expect(
      ReadCredential(RequestWith({ authorization: 'Bearer sk_live_z_wrong' }))
    ).toEqual({ type: 'api_key', token: 'sk_live_z_wrong' });
  });

  it('prefers x-api-key when a request has both headers', () => {
    expect(
      ReadCredential(
        RequestWith({
          'x-api-key': API_KEY,
          authorization: `Bearer ${SESSION}`,
        })
      )
    ).toEqual({ type: 'api_key', token: API_KEY });
  });

  it('reads nothing from a request with no credential', () => {
    expect(ReadCredential(RequestWith({}))).toBeNull();
    expect(ReadCredential(RequestWith({ authorization: '' }))).toBeNull();
  });
});
