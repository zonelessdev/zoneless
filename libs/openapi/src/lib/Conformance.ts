import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ParityBehaviour } from './Parity';

/**
 * One thing a conformance test checks. Its two parts read as a sentence: `An
 * invoice item created for a draft invoice` and `adds its amount to what the
 * invoice is due`.
 */
export interface ConformanceBehaviour {
  /** The situation, from the title of the `describe`. */
  subject: string;
  /** What should be true of it, from the title of the test. */
  name: string;
  /** True for what Stripe does and the API does not do yet. */
  gap: boolean;
}

/** When each conformance test last passed against Stripe, by its path. */
export type ConformanceRecord = Record<
  string,
  { checked: string; hash: string }
>;

const CALL = /\b(describe|it|Gap)\(\s*(['"`])((?:\\.|(?!\2).)*)\2/g;

/**
 * The behaviours a conformance test checks, read from its source: the title
 * of each `it` and `Gap` after the title of its `describe`. A test file has
 * one level of `describe`.
 */
export function ConformanceBehaviours(source: string): ConformanceBehaviour[] {
  const behaviours: ConformanceBehaviour[] = [];
  let subject = '';
  for (const [, call, , title] of source.matchAll(CALL)) {
    const text = title.replace(/\\(.)/g, '$1');
    if (call === 'describe') {
      subject = text;
    } else {
      behaviours.push({ subject, name: text, gap: call === 'Gap' });
    }
  }
  return behaviours;
}

/** Changes when a test does, so a pass against Stripe is known to be of this text. */
export function ConformanceHash(source: string): string {
  return createHash('sha256').update(source).digest('hex').slice(0, 16);
}

/** `checkout-sessions` for `Checkout Sessions`: the folder of a feature's tests. */
export function ConformanceFolder(feature: string): string {
  return feature
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** The file, beside the tests, that says when each last passed against Stripe. */
export const CONFORMANCE_RECORD = 'stripe-verified.json';

interface ConformanceTest {
  /** `invoices/invoice-items.spec.ts`: the folder of its feature and its file. */
  path: string;
  folder: string;
  source: string;
  /** Undefined for a test that has not passed against Stripe as it is now. */
  checked?: string;
}

/**
 * The conformance tests under `root`, each in the folder of its feature,
 * with the day it last passed against Stripe unless it has changed since.
 */
export function ReadConformanceTests(root: string): ConformanceTest[] {
  const record: ConformanceRecord = JSON.parse(
    readFileSync(join(root, CONFORMANCE_RECORD), 'utf8')
  );
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((folder) =>
      readdirSync(join(root, folder.name))
        .filter((file) => file.endsWith('.spec.ts'))
        .sort()
        .map((file) => {
          const path = `${folder.name}/${file}`;
          const source = readFileSync(join(root, path), 'utf8');
          const entry = record[path];
          return {
            path,
            folder: folder.name,
            source,
            ...(entry?.hash === ConformanceHash(source) && {
              checked: entry.checked,
            }),
          };
        })
    );
}

/**
 * What the tests that have passed against Stripe check, by the folder of
 * their feature. A test changed since it passed says nothing until it is
 * run against Stripe again.
 */
export function ConformanceBehavioursByFolder(
  tests: ConformanceTest[]
): Map<string, ParityBehaviour[]> {
  const byFolder = new Map<string, ParityBehaviour[]>();
  for (const { folder, source, checked } of tests) {
    if (!checked) {
      continue;
    }
    byFolder.set(folder, [
      ...(byFolder.get(folder) ?? []),
      ...ConformanceBehaviours(source).map(
        ({ subject, name, gap }): ParityBehaviour => ({
          subject,
          name,
          state: gap ? 'gap' : 'verified',
          checked,
        })
      ),
    ]);
  }
  return byFolder;
}
