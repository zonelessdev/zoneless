import nx from '@nx/eslint-plugin';
import baseConfig from '../../eslint.config.mjs';

const ONE_FORMAT =
  'utils/money.ts is the one place an amount is formatted, so that every screen shows it the same way.';

const ACTION_HELPERS =
  'Hold a dialog in a DialogAction, the metadata dialog in a MetadataEdit, and a panel that creates and edits in a FormPanel, from util/actions.ts. Each keeps whether it is open, loading, and what the API said when it failed.';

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

const SECONDS_AS_DATE = {
  selector:
    'BoundText[value.source=/\\b(created|updated|\\w+_at)\\s*\\|\\s*date\\b/]',
  message:
    'The API gives a time in seconds and the date pipe reads milliseconds: write {{ object.created * 1000 | date }}.',
};

const MONEY_IN_CODE = [
  {
    selector: "BinaryExpression[operator='/'][right.value=100]",
    message: `Keep an amount in cents, and write it with FormatMoney or the money pipe. For a field of a form, use CentsToDollars. ${ONE_FORMAT}`,
  },
  {
    selector: 'TemplateElement[tail=false][value.raw=/\\$$/]',
    message: `Write an amount with FormatMoney. ${ONE_FORMAT}`,
  },
];

const ACTION_STATE = [
  {
    selector:
      'PropertyDefinition[key.name=/(DialogOpen|^panelOpen|^metadataDraft)$/]',
    message: ACTION_HELPERS,
  },
  {
    selector: "CallExpression[callee.name='RunAction']",
    message: ACTION_HELPERS,
  },
];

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
        SECONDS_AS_DATE,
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
      'no-restricted-syntax': ['error', ...MONEY_IN_TEMPLATES, SECONDS_AS_DATE],
    },
  },
  {
    files: ['**/*.ts'],
    ignores: ['**/utils/money.ts'],
    rules: {
      'no-restricted-syntax': ['error', ...MONEY_IN_CODE],
    },
  },
  {
    files: ['**/*-actions.service.ts'],
    rules: {
      'no-restricted-syntax': ['error', ...MONEY_IN_CODE, ...ACTION_STATE],
    },
  },
];
