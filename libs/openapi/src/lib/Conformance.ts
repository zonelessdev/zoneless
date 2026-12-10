import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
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

/** A request a conformance test made: its endpoint and the parameters it gave. */
export interface ConformanceRequest {
  method: string;
  /** The path with `{}` for each ID, as in `/v1/invoices/{}`. */
  path: string;
  /** Each parameter and what it is inside of, as in `items[].price`. */
  parameters: string[];
}

/**
 * When a conformance test last passed against Stripe, the text it had, and
 * the requests it made. Each test has a record of its own beside it, so that
 * two changes to different tests do not change one file.
 */
export interface ConformanceRecord {
  checked: string;
  hash: string;
  requests?: ConformanceRequest[];
}

/** `trial.stripe.json` for `trial.spec.ts`: the record of a test, beside it. */
export function ConformanceRecordPath(test: string): string {
  return test.replace(/\.spec\.ts$/, '.stripe.json');
}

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

// A string, a comment, a run of space, or code up to the next of those.
const PIECE =
  /(['"`])(?:\\[\s\S]|(?!\1)[^\\])*\1|\/\/[^\n]*|\/\*[\s\S]*?\*\/|\s+|[^\s'"`/]+|\//g;

/**
 * What a test asks of Stripe, whatever its layout: its text without the
 * comments, the space and the closing commas that are outside a string, and
 * with `it` for `Gap`, which is an `it` when the test runs against Stripe.
 */
function AskedOfStripe(source: string): string {
  const Code = (code: string) =>
    code
      .replace(/ (?![\w$])|(?<![\w$]) /g, '')
      .replace(/\bGap\(/g, 'it(')
      .replace(/\bGap\b,?/g, '')
      .replace(/,(?=[)\]}])/g, '');

  let asked = '';
  let code = '';
  for (const [piece, quote] of source.matchAll(PIECE)) {
    if (quote) {
      asked += Code(code) + piece;
      code = '';
    } else if (/^\s|^\/[/*]/.test(piece)) {
      code = code.replace(/ ?$/, ' ');
    } else {
      code += piece;
    }
  }
  return asked + Code(code);
}

/**
 * Changes when what a test asks of Stripe does, so a pass against Stripe is
 * known to be of this test. Closing a gap, which changes `Gap` to `it`, leaves
 * it as it was, as does a change to the layout or to a comment.
 */
export function ConformanceHash(source: string): string {
  return createHash('sha256')
    .update(AskedOfStripe(source))
    .digest('hex')
    .slice(0, 16);
}

/** `checkout-sessions` for `Checkout Sessions`: the folder of a feature's tests. */
export function ConformanceFolder(feature: string): string {
  return feature
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// `cus_T7xQ` and `in_1Sa9`: a prefix, then letters with a digit or a capital.
const ID = /^[a-z]+(_[a-z]+)*_(?=[A-Za-z0-9]*[A-Z0-9])[A-Za-z0-9]+$/;

/**
 * A request as the record of a run keeps it: the endpoint without the IDs
 * in its path, and the names of the parameters without their values.
 * `items[0][price]`, as a form sends it, is `items`, `items[]` and
 * `items[].price`.
 */
export function ConformanceRequest(
  method: string,
  path: string,
  keys: string[]
): ConformanceRequest {
  const parameters = new Set<string>();
  for (const key of keys) {
    let name = '';
    for (const [, part] of key.matchAll(/\[?([^[\]]+)\]?/g)) {
      name = /^\d+$/.test(part) ? `${name}[]` : name ? `${name}.${part}` : part;
      parameters.add(name);
    }
  }
  return {
    method: method.toUpperCase(),
    path: path
      .split('/')
      .map((segment) => (ID.test(segment) ? '{}' : segment))
      .join('/'),
    parameters: [...parameters].sort(),
  };
}

/** The requests of several tests as one list, an entry for each endpoint. */
export function MergeConformanceRequests(
  requests: ConformanceRequest[]
): ConformanceRequest[] {
  const byEndpoint = new Map<string, Set<string>>();
  for (const { method, path, parameters } of requests) {
    const key = `${method} ${path}`;
    byEndpoint.set(
      key,
      new Set([...(byEndpoint.get(key) ?? []), ...parameters])
    );
  }
  return [...byEndpoint]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, parameters]) => {
      const [method, path] = key.split(' ');
      return { method, path, parameters: [...parameters].sort() };
    });
}

interface ConformanceTest {
  /** `invoices/invoice-items.spec.ts`: the folder of its feature and its file. */
  path: string;
  folder: string;
  source: string;
  /** Undefined for a test that has not passed against Stripe as it is now. */
  checked?: string;
  /** The requests it made when it passed. */
  requests: ConformanceRequest[];
}

/**
 * The conformance tests under `root`, each in the folder of its feature,
 * with the day it last passed against Stripe unless it has changed since.
 */
export function ReadConformanceTests(root: string): ConformanceTest[] {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((folder) =>
      readdirSync(join(root, folder.name))
        .filter((file) => file.endsWith('.spec.ts'))
        .sort()
        .map((file) => {
          const path = `${folder.name}/${file}`;
          const source = readFileSync(join(root, path), 'utf8');
          const record = join(root, ConformanceRecordPath(path));
          const entry: ConformanceRecord | undefined = existsSync(record)
            ? JSON.parse(readFileSync(record, 'utf8'))
            : undefined;
          return {
            path,
            folder: folder.name,
            source,
            ...(entry?.hash === ConformanceHash(source)
              ? { checked: entry.checked, requests: entry.requests ?? [] }
              : { requests: [] }),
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

/** Every request the tests that have passed against Stripe made, an entry for each endpoint. */
export function ConformanceRequestsOf(
  tests: ConformanceTest[]
): ConformanceRequest[] {
  return MergeConformanceRequests(tests.flatMap((test) => test.requests));
}
