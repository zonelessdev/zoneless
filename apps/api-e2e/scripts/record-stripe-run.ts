import {
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join, relative } from 'node:path';
import { config } from 'dotenv';
import * as prettier from 'prettier';
import {
  ConformanceHash,
  ConformanceRecordPath,
  MergeConformanceRequests,
  type ConformanceRecord,
  type ConformanceRequest,
} from '@zoneless/openapi';

const ROOT = join(__dirname, '../src/conformance');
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

/** Every file under `folder`, by its path. */
function Files(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? Files(join(folder, entry.name))
      : [join(folder, entry.name)]
  );
}

/**
 * Usage: record-stripe-run.ts <the JSON a run of Jest against Stripe wrote>
 * Writes beside each conformance test that passed against Stripe the day it
 * did, the text it had and the requests it made, so that a test changed
 * since is known not to have been checked. A test that failed loses its
 * record, and one that was not part of the run keeps it.
 */
async function Main(): Promise<void> {
  config({ path: join(__dirname, '../.env'), quiet: true });
  if (!process.env.STRIPE_TEST_KEY) {
    // Without a key every test fails, which says nothing about the tests.
    console.error(
      'No STRIPE_TEST_KEY: the records of the tests are left as they were.'
    );
    process.exit(1);
  }

  const run: JestRun = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  const checked = new Date().toISOString().slice(0, 10);
  const requests = RequestsByTest();

  for (const result of run.testResults) {
    const path = ConformanceRecordPath(result.name);
    if (result.status !== 'passed') {
      rmSync(path, { force: true });
      continue;
    }
    const record: ConformanceRecord = {
      checked,
      hash: ConformanceHash(readFileSync(result.name, 'utf8')),
      requests: MergeConformanceRequests(
        requests.get(relative(ROOT, result.name)) ?? []
      ),
    };
    writeFileSync(
      path,
      await prettier.format(JSON.stringify(record), { parser: 'json' })
    );
  }

  // A record whose test is gone says nothing of any test.
  const records = Files(ROOT).filter((file) => file.endsWith('.stripe.json'));
  for (const record of records) {
    if (!existsSync(record.replace(/\.stripe\.json$/, '.spec.ts'))) {
      rmSync(record);
    }
  }

  const left = Files(ROOT).filter((file) => file.endsWith('.stripe.json'));
  console.log(
    `${left.length} conformance tests are recorded as passing against Stripe.`
  );
}

Main();
