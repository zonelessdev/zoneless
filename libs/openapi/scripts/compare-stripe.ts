import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { BuildSpec } from '../src/lib/BuildSpec';
import { CompareSpecs, FormatReport } from '../src/lib/CompareSpecs';
import type { OpenApiDocument } from '../src/lib/OpenApi';

const STRIPE_SPEC_URL =
  'https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json';
const cacheDir = join(__dirname, '../../../dist/openapi');
const stripeSpecPath = join(cacheDir, 'stripe-spec3.json');
const reportPath = join(cacheDir, 'stripe-parity.md');

/**
 * Usage: nx run openapi:compare-stripe [--args="--prefix=/v1/customers --refresh"]
 * Compares the whole API by default. `--refresh` downloads Stripe's spec again.
 */
async function Main(): Promise<void> {
  const args = process.argv.slice(2);
  const prefix =
    args.find((arg) => arg.startsWith('--prefix='))?.split('=')[1] ?? '/v1';

  mkdirSync(dirname(stripeSpecPath), { recursive: true });
  if (args.includes('--refresh') || !existsSync(stripeSpecPath)) {
    const response = await fetch(STRIPE_SPEC_URL);
    if (!response.ok) {
      throw new Error(`Could not download Stripe's spec: ${response.status}`);
    }
    writeFileSync(stripeSpecPath, await response.text());
  }

  const stripe: OpenApiDocument = JSON.parse(
    readFileSync(stripeSpecPath, 'utf8')
  );
  const report = CompareSpecs(BuildSpec(), stripe, prefix);
  writeFileSync(reportPath, FormatReport(report));

  console.log(
    `${report.operations.length} endpoints matched, ${report.stripeOnly.length} missing on shared resources, ${report.missingResources.length} Stripe resources absent`
  );
  console.log(`Report written to ${reportPath}`);
}

Main();
