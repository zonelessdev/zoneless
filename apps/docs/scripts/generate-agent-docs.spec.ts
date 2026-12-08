import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import {
  docSections,
  GetDocRoutes,
  type DocRoute,
} from '../src/app/pages/docs/docs-catalog';
import type { DocPage } from '../src/app/pages/docs/data';
import { INSTALL_TABS } from '../src/app/pages/docs/data/shared';
import {
  GeneratePageMarkdown,
  HtmlToText,
} from '../src/app/pages/docs/docs-markdown';
import { BuildLlmsTxt, GenerateAgentDocs } from './generate-agent-docs';

const testPage: DocPage = {
  id: 'create',
  title: 'Create a product',
  description:
    'Create a <strong>product</strong>. <a href="/products">Read more</a>.',
  sections: [
    {
      left: [
        {
          type: 'attributes',
          attributes: [
            {
              name: 'metadata',
              type: 'object',
              description: 'Attached metadata.',
              children: [
                {
                  name: 'owner',
                  type: 'string',
                  description: 'The owner name.',
                  required: true,
                },
              ],
            },
          ],
        },
      ],
      right: [
        {
          type: 'code',
          title: 'Request',
          tabs: [
            { id: 'curl', label: 'cURL', code: 'curl /v1/products' },
            {
              id: 'node',
              label: 'Node.js',
              code: 'zoneless.products.create({});',
            },
          ],
        },
      ],
    },
  ],
};

const testRoute: DocRoute = {
  route: '/products/create',
  title: testPage.title,
  description: testPage.description,
  category: 'Products',
  pages: [testPage],
};

const tempDirs: string[] = [];

async function TempDir(prefix: string): Promise<string> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(async () => {
  await Promise.all(
    tempDirs
      .splice(0)
      .map((dir) => fs.rm(dir, { recursive: true, force: true }))
  );
});

it('GeneratePageMarkdown serializes nested attributes, links, and code', () => {
  const markdown = GeneratePageMarkdown(testPage, {
    includeAllCodeTabs: true,
  });

  expect(markdown).toMatch(/\*\*product\*\*/);
  expect(markdown).toMatch(/\[Read more\]\(\/products\)/);
  expect(markdown).toMatch(/`metadata\.owner` \(string, required\)/);
  expect(markdown).toMatch(/### Request — cURL/);
  expect(markdown).toMatch(/### Request — Node\.js/);
  expect(markdown).toMatch(/curl \/v1\/products/);
  expect(markdown).toMatch(/zoneless\.products\.create/);
});

it('BuildLlmsTxt uses canonical Markdown URLs and plain descriptions', () => {
  const contents = BuildLlmsTxt([testRoute]);

  expect(contents).toMatch(/## Products/);
  expect(contents).toMatch(/when integrating with Zoneless\.\n\n## Products/);
  expect(contents).toMatch(
    /\[Create a product\]\(https:\/\/docs\.zoneless\.com\/products\/create\.md\)/
  );
  expect(contents).not.toMatch(/<strong>|<a /);
  expect(HtmlToText(testPage.description)).toContain('**product**');
});

it('llms.txt includes both agent quickstarts', () => {
  const contents = BuildLlmsTxt(GetDocRoutes());

  expect(contents).toMatch(
    /\[Agent Payments Quickstart\]\(https:\/\/docs\.zoneless\.com\/agent-payments-quickstart\.md\)/
  );
  expect(contents).toMatch(
    /\[Agent Marketplace Quickstart\]\(https:\/\/docs\.zoneless\.com\/agent-marketplace-quickstart\.md\)/
  );
});

it('agent guides use a dedicated final sidebar section', () => {
  const getStarted = docSections.find(
    (section) => section.id === 'get-started'
  );
  const agentDocs = docSections.at(-1);

  expect(getStarted?.children?.map((child) => child.id)).toEqual([
    'payment-link-quickstart',
    'checkout-api-quickstart',
    'authentication',
    'migrate-from-stripe',
    'stripe-parity',
    'platform-dashboard',
  ]);
  expect(agentDocs?.id).toBe('agent-docs');
  expect(agentDocs?.children?.map((child) => child.id)).toEqual([
    'agent-payments-quickstart',
    'agent-marketplace-quickstart',
  ]);
});

it('GenerateAgentDocs emits the marketplace agent bootstrap document', async () => {
  const outputDir = await TempDir('zoneless-marketplace-agent-docs-');

  const marketplaceRoute = GetDocRoutes().find(
    (route) => route.route === '/agent-marketplace-quickstart'
  );
  expect(marketplaceRoute).toBeDefined();

  await GenerateAgentDocs({
    outputDir,
    routes: marketplaceRoute ? [marketplaceRoute] : [],
  });

  const markdown = await fs.readFile(
    path.join(outputDir, 'agent-marketplace-quickstart.md'),
    'utf8'
  );
  const llmsTxt = await fs.readFile(path.join(outputDir, 'llms.txt'), 'utf8');

  expect(markdown).toMatch(/^# Agent Marketplace Quickstart/);
  expect(markdown).toMatch(/agent setup \\\n {2}--platform-name/);
  expect(markdown).toMatch(/--skill marketplace \\\n {2}--json/);
  expect(markdown).toMatch(/`--new-platform`/);
  expect(markdown).toMatch(/`skill_path`/);
  expect(markdown).toMatch(/\[API Quickstart\]\(\/api-quickstart\)/);
  expect(markdown).toMatch(/https:\/\/api-test\.zoneless\.com/);
  expect(markdown).toMatch(/https:\/\/api\.zoneless\.com/);
  expect(markdown).toMatch(/Assume no crypto knowledge/);
  expect(markdown).toMatch(/USDC is a digital dollar/);
  expect(markdown).toMatch(/fake USDC/);
  expect(markdown).toMatch(/`\.zoneless\/project\.json`/);
  expect(markdown).toMatch(/`zoneless auth reconnect --json`/);
  expect(markdown).toMatch(/`zoneless env sync --include-wallet --json`/);
  expect(markdown).toMatch(/`payouts\.processAll\(\)`/);
  expect(markdown).toMatch(/broadcast response is lost/);
  expect(markdown).toMatch(/do not add Solana packages/);
  expect(markdown).toMatch(/separate charges and transfers/);
  expect(markdown).toMatch(/destination charges/);
  expect(markdown).toMatch(/Add test USDC/);
  expect(markdown).toMatch(/test_helpers\/treasury\/topups/);
  expect(markdown).toMatch(/\[Local Development\]\(\/local-development\)/);
  expect(markdown).toMatch(/does not need a wallet, faucet, or Devnet/);
  expect(markdown).toMatch(/Do not assume create returns/);
  expect(markdown).toMatch(
    /\[Fund your platform wallet\]\(\/fund-platform-wallet\)/
  );
  expect(markdown).toMatch(
    /enough USDC for seller payouts and a small amount of SOL/
  );
  expect(llmsTxt).toMatch(
    /https:\/\/docs\.zoneless\.com\/agent-marketplace-quickstart\.md/
  );
});

it('GenerateAgentDocs maps documentation routes to files', async () => {
  const outputDir = await TempDir('zoneless-agent-docs-');

  await GenerateAgentDocs({ outputDir, routes: [testRoute] });

  const markdown = await fs.readFile(
    path.join(outputDir, 'products/create.md'),
    'utf8'
  );
  const llmsTxt = await fs.readFile(path.join(outputDir, 'llms.txt'), 'utf8');

  expect(markdown).toMatch(/^# Create a product/);
  expect(llmsTxt).toMatch(/\/products\/create\.md/);
});

function AttributesPage(parameters: boolean): DocPage {
  return {
    id: 'create',
    title: 'Create a price',
    description: 'Creates a price.',
    sections: [
      {
        left: [
          {
            type: 'attributes',
            parameters,
            attributes: [
              { name: 'currency', type: 'string', description: 'Currency.' },
              {
                name: 'product',
                type: 'string',
                description: 'The product.',
                required: true,
                requiredText: 'Required unless product_data is provided',
              },
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Tip: ',
            text: 'Use a lookup key.',
          },
        ],
      },
    ],
  };
}

it('calls a parameter optional unless it is required', () => {
  const markdown = GeneratePageMarkdown(AttributesPage(true));

  expect(markdown).toContain('`currency` (string, optional)');
});

it('does not call a field of an object optional', () => {
  const markdown = GeneratePageMarkdown(AttributesPage(false));

  expect(markdown).toContain('`currency` (string)');
});

it('says when a parameter is required', () => {
  const markdown = GeneratePageMarkdown(AttributesPage(true));

  expect(markdown).toContain(
    '`product` (string, required unless product_data is provided)'
  );
});

it('writes the title of a note in bold', () => {
  const markdown = GeneratePageMarkdown(AttributesPage(true));

  expect(markdown).toContain('> **Tip:** Use a lookup key.');
});

it('writes the step that installs an SDK as a shell command', () => {
  const markdown = GeneratePageMarkdown(
    {
      ...testPage,
      sections: [
        {
          left: [],
          right: [{ type: 'code', title: 'Install', tabs: INSTALL_TABS }],
        },
      ],
    },
    { includeAllCodeTabs: true }
  );

  expect(markdown).toContain('### Install — Python');
  expect(markdown).toContain('```bash\npip install zoneless\n```');
  expect(markdown).toContain(
    '```bash\ncomposer require zoneless/zoneless-php\n```'
  );
});
