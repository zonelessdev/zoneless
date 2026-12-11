import nx from '@nx/eslint-plugin';

// A balance that is changed where no entry is written no longer adds up to
// its ledger.
const LEDGER_WRITES = [
  {
    selector:
      "CallExpression[callee.property.name=/^(Set|Update)$/][arguments.0.value='Balances']",
    message:
      'Change a balance with balanceModule.Post, which writes its ledger entry in the same step.',
  },
  {
    selector:
      "CallExpression[callee.property.name='Set'][arguments.0.value='BalanceTransactions']",
    message:
      'Write a ledger entry with balanceModule.Post, which changes the balance in the same step.',
  },
];

// What apps/api/src/__tests__/JestSetup.ts gives every unit test of the API.
const SHARED_TEST_SETUP =
  'JestSetup.ts already gives every spec a mocked database, IDs and a clock that do not change, and a test configuration. Mock one of these in a spec only to give it other values.';
const JEST_MOCK =
  "CallExpression[callee.object.name='jest'][callee.property.name='mock']";
const TEST_PREAMBLE = [
  {
    selector: `${JEST_MOCK}[arguments.length=1][arguments.0.value='../modules/Database']`,
    message: SHARED_TEST_SETUP,
  },
  {
    selector: `${JEST_MOCK}[arguments.0.value='../utils/IdGenerator']`,
    message: SHARED_TEST_SETUP,
  },
  {
    selector: `${JEST_MOCK}[arguments.0.value='../utils/Timestamp']:has(Identifier[name='GetFixedTimestamp'])`,
    message: SHARED_TEST_SETUP,
  },
];

// The spec, the docs and the SDKs are written from the shared types and
// schemas. A link to a page goes on the operation, which the spec gives its
// page in the docs, and a banner repeats the name of what is below it.
export const SHARED_SOURCE_COMMENTS = {
  files: ['src/**/*.ts'],
  rules: {
    'no-warning-comments': [
      'error',
      { terms: ['@see', '─────'], location: 'anywhere' },
    ],
  },
};

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: ['**/dist', '**/out-tsc'],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            {
              sourceTag: '*',
              onlyDependOnLibsWithTags: ['*'],
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    rules: {
      // The types of Express are extended in a namespace within `declare global`.
      '@typescript-eslint/no-namespace': ['error', { allowDeclarations: true }],
      // A name that starts with `_` is unused on purpose, and so is a field
      // taken out of an object to leave it out of the rest.
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
    },
  },
  {
    files: ['apps/api/src/**/*.ts'],
    ignores: [
      'apps/api/src/modules/Balance.ts',
      'apps/api/src/modules/BalanceTransaction.ts',
    ],
    rules: {
      'no-restricted-syntax': ['error', ...LEDGER_WRITES],
    },
  },
  {
    files: ['apps/api/src/__tests__/*.spec.ts'],
    rules: {
      'no-restricted-syntax': ['error', ...LEDGER_WRITES, ...TEST_PREAMBLE],
    },
  },
  {
    // A module a route builds for itself can lack what the others were given.
    files: ['apps/api/src/routes/**/*.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...LEDGER_WRITES,
        {
          selector:
            'NewExpression[callee.name=/(Module|EventService|ReferenceExpansions)$/]',
          message:
            'Take the module from Modules.ts, which builds each one once.',
        },
      ],
    },
  },
  {
    // A test that says a value is there fails when it is not, which is what
    // a test is for, and a mock does not fill the type it stands in for.
    files: ['**/*.spec.ts', '**/__tests__/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
];
