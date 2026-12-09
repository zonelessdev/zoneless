import { Present } from '../utils/Present';

describe('Present', () => {
  it('gives back a value that is there, zero and an empty text too', () => {
    expect(Present('pi_z_1', 'The payment intent')).toBe('pi_z_1');
    expect(Present(0, 'The amount')).toBe(0);
    expect(Present('', 'The description')).toBe('');
  });

  it('says what is missing', () => {
    expect(() => Present(null, 'The total of the session')).toThrow(
      'The total of the session is missing'
    );
    expect(() => Present(undefined, 'The customer')).toThrow(
      'The customer is missing'
    );
  });
});
