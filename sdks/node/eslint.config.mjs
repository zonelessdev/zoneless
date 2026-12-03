import baseConfig from '../../eslint.config.mjs';

export default [
  {
    ignores: ['**/generated/**'],
  },
  ...baseConfig,
  {
    // The generator and the tests are not part of the package, and read the
    // OpenAPI library, which is not built.
    files: ['**/generator/**/*.ts', '**/*.spec.ts'],
    rules: { '@nx/enforce-module-boundaries': 'off' },
  },
];
