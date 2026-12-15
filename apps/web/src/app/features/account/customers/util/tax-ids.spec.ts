import { TaxIdsError, TaxIdTypeLabel } from './tax-ids';

const EIN = { type: 'us_ein', value: '47-3916825' } as const;

describe('TaxIdsError', () => {
  it.each([
    ['an empty row', [{ type: '', value: '' } as const]],
    ['a value written another way', [{ ...EIN, value: '47 3916825' }]],
    ['one kept as typed at checkout', [{ ...EIN, id: 'txi_1', value: 'x' }]],
  ])('takes %s', (_, rows) => {
    expect(TaxIdsError(rows)).toBe('');
  });

  it('asks for both a type and a value', () => {
    expect(TaxIdsError([{ ...EIN, value: ' ' }])).toContain('both');
    expect(TaxIdsError([{ ...EIN, type: '' }])).toContain('both');
  });

  it('shows what a value of the type looks like', () => {
    expect(TaxIdsError([{ ...EIN, value: '47' }])).toBe(
      'A tax ID of the type US EIN looks like 47-3916825'
    );
  });

  it('refuses one entered twice, or that the customer has', () => {
    const again = { ...EIN, value: '473916825' };

    expect(TaxIdsError([EIN, again])).toContain('once');
    expect(TaxIdsError([{ ...EIN, id: 'txi_1' }, again])).toContain('once');
  });
});

it('writes a type as people do', () => {
  expect(TaxIdTypeLabel('ca_pst_bc')).toBe('CA PST BC');
});
