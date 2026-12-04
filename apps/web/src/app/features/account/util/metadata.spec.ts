import { MetadataUpdate } from './metadata';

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
