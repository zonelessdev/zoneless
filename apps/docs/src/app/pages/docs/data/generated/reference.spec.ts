import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Zoneless } from '@zoneless/node';
import {
  GenerateApiReference,
  GUIDE_EXAMPLES_FILE,
  SDK_ERRORS_FILE,
} from '../../../../../../scripts/generate-api-reference';
import { docPageGroups } from '../../docs-catalog';
import { GUIDE_EXAMPLES } from './guide-examples';
import type { CodeBlock, DocPage } from '../types';

const generated = GenerateApiReference();
const groups = [...generated.keys()]
  .filter((file) => ![GUIDE_EXAMPLES_FILE, SDK_ERRORS_FILE].includes(file))
  .map((file) => file.replace('.ts', ''));

/** The pages of an endpoint. The events resource also has a page that lists the types of event. */
function MethodPages(): [string, DocPage][] {
  return groups.flatMap((group) =>
    docPageGroups[group]
      .filter((page) => page.id !== 'object' && page.endpoints)
      .map((page): [string, DocPage] => [`${group}/${page.id}`, page])
  );
}

function Tabs(page: DocPage): Record<string, string> {
  const blocks = page.sections.flatMap((section) => section.right ?? []);
  const code = blocks.find(
    (block): block is CodeBlock => block.type === 'code'
  );
  return Object.fromEntries(
    (code?.tabs ?? []).map((tab) => [tab.id, tab.code])
  );
}

const PHP_SERVICES = join(
  __dirname,
  '../../../../../../../../sdks/php/lib/Service'
);

/**
 * The methods of the PHP SDK's services, as `accounts->createPerson`, read
 * from the classes its factories give out.
 */
function PhpMethods(
  factory = 'CoreServiceFactory.php',
  owner: string[] = []
): string[] {
  const source = readFileSync(join(PHP_SERVICES, factory), 'utf8');
  return [...source.matchAll(/'(\w+)' => ([\w\\]+)::class/g)].flatMap(
    ([, name, className]) => {
      const file = join(
        dirname(factory),
        `${className.replace(/\\/g, '/')}.php`
      );
      if (className.endsWith('ServiceFactory')) {
        return PhpMethods(file, [...owner, name]);
      }
      const service = readFileSync(join(PHP_SERVICES, file), 'utf8');
      return [...service.matchAll(/public function (\w+)\(/g)].map(
        ([, method]) => [...owner, name, method].join('->')
      );
    }
  );
}

describe('The generated API reference', () => {
  it('is current with the spec', () => {
    const onDisk = readdirSync(__dirname).filter(
      (file) => file.endsWith('.ts') && !file.endsWith('.spec.ts')
    );

    expect(onDisk.sort()).toEqual([...generated.keys()].sort());
    for (const [file, content] of generated) {
      // Run `npx nx run docs:generate-reference` if this fails.
      expect(readFileSync(join(__dirname, file), 'utf8')).toBe(content);
    }
  });

  it('is what the docs app serves for each generated resource', () => {
    for (const group of groups) {
      const [object, ...methods] = docPageGroups[group];

      expect(object.id).toBe('object');
      expect(methods.length).toBeGreaterThan(0);
    }
  });

  it.each(MethodPages())('%s has an example in every language', (_, page) => {
    expect(Object.keys(Tabs(page))).toEqual(['curl', 'node', 'python', 'php']);
  });

  it.each(Object.entries(GUIDE_EXAMPLES))(
    'the guide example %s is in every language, and a guide shows it',
    (id, tabs) => {
      const guides = readdirSync(join(__dirname, '..'))
        .filter((file) => file.endsWith('.ts'))
        .map((file) => readFileSync(join(__dirname, '..', file), 'utf8'));

      expect(tabs.map((tab) => tab.id)).toEqual([
        'curl',
        'node',
        'python',
        'php',
      ]);
      expect(
        guides.some((guide) => guide.includes(`GUIDE_EXAMPLES['${id}']`))
      ).toBe(true);
    }
  );

  it.each(MethodPages())('%s calls a method the PHP SDK has', (_, page) => {
    const [, call] = /= \$zoneless->([\w>-]+)\(/.exec(Tabs(page)['php']) ?? [];

    expect(PhpMethods()).toContain(call);
  });

  it.each(MethodPages())('%s calls a method the Node SDK has', (_, page) => {
    const [, call] =
      /await zoneless\.([\w.]+)\(/.exec(Tabs(page)['node']) ?? [];
    const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com');

    const method = call
      .split('.')
      .reduce<unknown>(
        (target, name) => (target as Record<string, unknown>)[name],
        zoneless
      );

    expect(typeof method).toBe('function');
  });
});
