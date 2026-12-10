import { AssertQueryValue, IsScalar } from '../utils/QueryValue';

describe('IsScalar', () => {
  it('is true for what a field can be compared with', () => {
    for (const value of [
      'al_z_1',
      '',
      0,
      42,
      false,
      null,
      undefined,
      new Date(0),
    ]) {
      expect(IsScalar(value)).toBe(true);
    }
  });

  it('is false for an object or a list, which a filter would read as an instruction', () => {
    for (const value of [{ $regex: '^al_z_' }, { $ne: null }, {}, ['a']]) {
      expect(IsScalar(value)).toBe(false);
    }
  });
});

describe('AssertQueryValue', () => {
  it('takes a plain value, and a list of them for `in`', () => {
    expect(() => AssertQueryValue('status', '==', 'open')).not.toThrow();
    expect(() => AssertQueryValue('id', 'in', ['a', 'b'])).not.toThrow();
  });

  it('refuses an object in place of a value, whatever the comparison', () => {
    for (const operator of ['==', '!=', '>', '<=']) {
      expect(() =>
        AssertQueryValue('token', operator, { $regex: '^al_z_' })
      ).toThrow('Invalid value for token');
    }
  });

  it('refuses a list that holds an object, and a value that should be a list', () => {
    expect(() => AssertQueryValue('id', 'in', [{ $gt: '' }])).toThrow();
    expect(() => AssertQueryValue('id', 'in', 'a')).toThrow();
  });
});
