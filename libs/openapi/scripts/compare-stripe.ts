import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSpec } from '../src/lib/BuildSpec';
import { CompareSpecs, FormatReport } from '../src/lib/CompareSpecs';
import { CACHE_DIR, LoadStripeSpec } from './stripe-spec';

const reportPath = join(CACHE_DIR, 'stripe-parity.md');

/**
 * Usage: nx run openapi:compare-stripe [--args="--prefix=/v1/customers --refresh"]
 * Compares the whole API by default, with the commit of Stripe's spec that
 * `stripe-spec.ts` names. `--refresh` compares it with Stripe's spec as it is now.
 */
async function Main(): Promise<void> {
  const args = process.argv.slice(2);
  const prefix =
    args.find((arg) => arg.startsWith('--prefix='))?.split('=')[1] ?? '/v1';

  const stripe = await LoadStripeSpec(args.includes('--refresh'));
  const report = CompareSpecs(BuildSpec(), stripe, prefix);
  writeFileSync(reportPath, FormatReport(report));

  console.log(
    `${report.operations.length} endpoints matched, ${report.stripeOnly.length} missing on shared resources, ${report.missingResources.length} Stripe resources absent`
  );
  console.log(`Report written to ${reportPath}`);
}

Main();
