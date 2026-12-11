import nx from '@nx/eslint-plugin';
import baseConfig from '../../eslint.config.mjs';

const ONE_FORMAT =
  'utils/money.ts is the one place an amount is formatted, so that every screen shows it the same way.';

export default [
  ...baseConfig,
  ...nx.configs['flat/angular'],
  ...nx.configs['flat/angular-template'],
  {
    files: ['**/*.ts'],
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'BoundText[value.source=/\\$\\s*\\{\\{/]',
          message: `Write an amount with the money pipe, as in {{ cents | money }}. ${ONE_FORMAT}`,
        },
        {
          selector:
            "BoundText[value.source=/\\|\\s*number\\s*:\\s*'[^']*\\.2/]",
          message: `Write an amount with the money pipe, as in {{ cents | money }}. ${ONE_FORMAT}`,
        },
      ],
    },
  },
  {
    files: ['**/*.ts'],
    ignores: ['**/utils/money.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "BinaryExpression[operator='/'][right.value=100]",
          message: `Keep an amount in cents, and write it with FormatMoney or the money pipe. For a field of a form, use CentsToDollars. ${ONE_FORMAT}`,
        },
        {
          selector: 'TemplateElement[tail=false][value.raw=/\\$$/]',
          message: `Write an amount with FormatMoney. ${ONE_FORMAT}`,
        },
      ],
    },
  },
];
