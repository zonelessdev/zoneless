import { MetadataEntries, MetadataToArray, MetadataUpdate } from './metadata';

describe('MetadataUpdate', () => {
  it('sends a key that was removed with an empty value', () => {
    expect(
      MetadataUpdate({ order: '6735', tier: 'gold' }, { order: '6735' })
    ).toEqual({ order: '6735', tier: '' });
  });

  it('sends the keys that were added or changed as they are', () => {
    expect(
      MetadataUpdate({ order: '6735' }, { order: '7001', region: 'eu' })
    ).toEqual({ order: '7001', region: 'eu' });
  });

  it('sends what was entered when there was no metadata before', () => {
    expect(MetadataUpdate(null, { order: '6735' })).toEqual({ order: '6735' });
  });
});

describe('MetadataEntries', () => {
  it('gives each key with its value', () => {
    expect(MetadataEntries({ order: '6735', tier: 'gold' })).toEqual([
      { key: 'order', value: '6735' },
      { key: 'tier', value: 'gold' },
    ]);
  });

  it('gives none for an object that has no metadata', () => {
    expect(MetadataEntries({})).toEqual([]);
    expect(MetadataEntries(null)).toEqual([]);
    expect(MetadataEntries(undefined)).toEqual([]);
  });

  it('leaves out the keys it is told to', () => {
    expect(
      MetadataEntries({ network: 'solana', order: '6735' }, ['network'])
    ).toEqual([{ key: 'order', value: '6735' }]);
  });
});

describe('MetadataToArray', () => {
  it('gives the editor an empty row where there is no metadata', () => {
    expect(MetadataToArray(null)).toEqual([{ key: '', value: '' }]);
    expect(MetadataToArray({ order: '6735' })).toEqual([
      { key: 'order', value: '6735' },
    ]);
  });
});
