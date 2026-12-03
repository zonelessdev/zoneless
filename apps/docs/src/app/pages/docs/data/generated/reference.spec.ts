import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Zoneless } from '@zoneless/node';
import { GenerateApiReference } from '../../../../../../scripts/generate-api-reference';
import { docPageGroups } from '../../docs-catalog';
import type { CodeBlock, DocPage } from '../types';

const generated = GenerateApiReference();
const groups = [...generated.keys()].map((file) => file.replace('.ts', ''));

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
    expect(Object.keys(Tabs(page))).toEqual(['curl', 'node', 'python']);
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
