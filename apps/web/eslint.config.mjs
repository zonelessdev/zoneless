import nx from '@nx/eslint-plugin';
import baseConfig from '../../eslint.config.mjs';

const ONE_FORMAT =
  'utils/money.ts is the one place an amount is formatted, so that every screen shows it the same way.';

const MONEY_IN_TEMPLATES = [
  {
    selector: 'BoundText[value.source=/\\$\\s*\\{\\{/]',
    message: `Write an amount with the money pipe, as in {{ cents | money }}. ${ONE_FORMAT}`,
  },
  {
    selector: "BoundText[value.source=/\\|\\s*number\\s*:\\s*'[^']*\\.2/]",
    message: `Write an amount with the money pipe, as in {{ cents | money }}. ${ONE_FORMAT}`,
  },
];

const METADATA_HEADING = {
  selector: 'Element[name=/^h[1-6]$/] > Text[value=/^\\s*Metadata\\s*$/]',
  message:
    'Show the metadata of an object with <app-metadata-section> on a page and <app-panel-metadata> in a side panel, so that every object shows it the same way.',
};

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
        ...MONEY_IN_TEMPLATES,
        METADATA_HEADING,
      ],
    },
  },
  {
    // The two components that show metadata, and the page of a price, whose
    // sections have a layout of their own.
    files: [
      '**/metadata-section.component.html',
      '**/panel-metadata.component.html',
      '**/price-detail.component.html',
    ],
    rules: {
      'no-restricted-syntax': ['error', ...MONEY_IN_TEMPLATES],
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
