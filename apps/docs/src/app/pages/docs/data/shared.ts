import type { CodeTab } from '../../../components/code-snippet/code-snippet';

export const NODE_INIT = `import { Zoneless } from '@zoneless/node';
const zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');`;

/** How to install each SDK. A guide shows it by the language of the reader. */
export const INSTALL_TABS: CodeTab[] = [
  {
    id: 'node',
    label: 'Node.js',
    language: 'bash',
    code: `npm install @zoneless/node

# Or with yarn
yarn add @zoneless/node`,
  },
  {
    id: 'python',
    label: 'Python',
    language: 'bash',
    code: 'pip install zoneless',
  },
  {
    id: 'php',
    label: 'PHP',
    language: 'bash',
    code: 'composer require zoneless/zoneless-php',
  },
];
