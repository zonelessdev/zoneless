import {
  CentsToDecimal,
  CentsToDollars,
  DollarsToCents,
  FormatBuyerMoney,
  FormatCompactMoney,
  FormatMoney,
  ParseMoney,
} from './money';

describe('FormatMoney', () => {
  it.each([
    [123456, '$1,234.56'],
    [5, '$0.05'],
    [0, '$0.00'],
    [-0, '$0.00'],
    [-1234, '-$12.34'],
    [100000000, '$1,000,000.00'],
    [null, '$0.00'],
    [undefined, '$0.00'],
  ])('writes %s cents as %s', (cents, written) => {
    expect(FormatMoney(cents)).toBe(written);
  });
});

describe('FormatBuyerMoney', () => {
  it('names the dollar as a buyer outside the United States reads it', () => {
    expect(FormatBuyerMoney(123456)).toBe('US$1,234.56');
    expect(FormatBuyerMoney(-500)).toBe('-US$5.00');
  });
});

describe('FormatCompactMoney', () => {
  it.each([
    [1234567, '$12K'],
    [123456, '$1.2K'],
    [4567, '$46'],
    [450, '$4.50'],
    [0, '$0.00'],
  ])('writes %s cents as %s', (cents, written) => {
    expect(FormatCompactMoney(cents)).toBe(written);
  });
});

describe('CentsToDecimal', () => {
  it('writes cents as a number with two decimals and no separator', () => {
    expect(CentsToDecimal(123456)).toBe('1234.56');
    expect(CentsToDecimal(null)).toBe('0.00');
  });
});

describe('ParseMoney', () => {
  it.each([
    ['12', 1200],
    ['12.50', 1250],
    ['12.', 1200],
    ['.5', 50],
    [' 12.50 ', 1250],
    ['1,250', 125000],
    ['$1,234.5', 123450],
    ['1,000,000.00', 100000000],
  ])('reads %s as %s cents', (typed, cents) => {
    expect(ParseMoney(typed)).toBe(cents);
  });

  it.each([
    '12,50',
    '0,99',
    '1.234,56',
    '1,2345',
    '1.2.3',
    '-5',
    'abc',
    '.',
    '',
  ])('does not take "%s" for an amount', (typed) => {
    expect(ParseMoney(typed)).toBe(0);
  });
});

describe('CentsToDollars and DollarsToCents', () => {
  it('turn cents into dollars and back', () => {
    expect(CentsToDollars(1050)).toBe(10.5);
    expect(CentsToDollars(null)).toBe(0);
    expect(DollarsToCents(10.5)).toBe(1050);
  });

  it('give whole cents for dollars a float cannot hold exactly', () => {
    expect(DollarsToCents(19.99)).toBe(1999);
    expect(DollarsToCents(0.07)).toBe(7);
  });
});
