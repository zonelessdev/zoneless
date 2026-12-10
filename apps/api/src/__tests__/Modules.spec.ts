import * as modules from '../Modules';

describe('The modules of the API', () => {
  it.each(Object.entries(modules))(
    'build %s with everything it needs',
    (_name, built) => {
      const missing = Object.entries(built)
        .filter(([, value]) => value === null || value === undefined)
        .map(([field]) => field);

      expect(missing).toEqual([]);
    }
  );
});
