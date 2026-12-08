import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { config } from 'dotenv';
import * as prettier from 'prettier';
import {
  ConformanceHash,
  MergeConformanceRequests,
  type ConformanceRecord,
  type ConformanceRequest,
} from '@zoneless/openapi';

const ROOT = join(__dirname, '../src/conformance');
const RECORD = join(ROOT, 'stripe-verified.json');
const REQUEST_LOG = join(__dirname, '../../../dist/conformance/requests.jsonl');

/** The requests each test made in the run, by the path of the test. */
function RequestsByTest(): Map<string, ConformanceRequest[]> {
  const byTest = new Map<string, ConformanceRequest[]>();
  const lines = existsSync(REQUEST_LOG)
    ? readFileSync(REQUEST_LOG, 'utf8').split('\n').filter(Boolean)
    : [];
  for (const line of lines) {
    const { test, ...request } = JSON.parse(line);
    byTest.set(test, [...(byTest.get(test) ?? []), request]);
  }
  return byTest;
}

interface JestRun {
  testResults: { name: string; status: 'passed' | 'failed' }[];
}

/**
 * Usage: record-stripe-run.ts <the JSON a run of Jest against Stripe wrote>
 * Writes down which conformance tests passed against Stripe, and the text
 * they had, so that a test changed since is known not to have been checked.
 */
async function Main(): Promise<void> {
  config({ path: join(__dirname, '../.env'), quiet: true });
  if (!process.env.STRIPE_TEST_KEY) {
    // Without a key every test fails, which says nothing about the tests.
    console.error(
      'No STRIPE_TEST_KEY: the record of the run is left as it was.'
    );
    process.exit(1);
  }

  const run: JestRun = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  const previous: ConformanceRecord = existsSync(RECORD)
    ? JSON.parse(readFileSync(RECORD, 'utf8'))
    : {};
  const checked = new Date().toISOString().slice(0, 10);
  const requests = RequestsByTest();
  const record: ConformanceRecord = {};

  for (const result of run.testResults) {
    const path = relative(ROOT, result.name);
    if (result.status === 'passed') {
      record[path] = {
        checked,
        hash: ConformanceHash(readFileSync(result.name, 'utf8')),
        requests: MergeConformanceRequests(requests.get(path) ?? []),
      };
    }
  }
  // A test that was not part of this run keeps what was known of it.
  for (const [path, entry] of Object.entries(previous)) {
    const ran = run.testResults.some(
      (result) => relative(ROOT, result.name) === path
    );
    if (!ran && existsSync(join(ROOT, path))) {
      record[path] = entry;
    }
  }

  const sorted = Object.fromEntries(
    Object.entries(record).sort(([a], [b]) => a.localeCompare(b))
  );
  writeFileSync(
    RECORD,
    await prettier.format(JSON.stringify(sorted), { parser: 'json' })
  );
  console.log(
    `${
      Object.keys(sorted).length
    } conformance tests are recorded as passing against Stripe.`
  );
}

Main();
