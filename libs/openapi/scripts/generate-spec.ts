import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSpec } from '../src/lib/BuildSpec';

const outputPath = join(__dirname, '../openapi.json');
const spec = BuildSpec();

writeFileSync(outputPath, `${JSON.stringify(spec, null, 2)}\n`);

const operationCount = Object.values(spec.paths).reduce(
  (count, methods) => count + Object.keys(methods).length,
  0
);
console.log(
  `Wrote ${operationCount} operations, ${
    Object.keys(spec.webhooks ?? {}).length
  } webhooks and ${
    Object.keys(spec.components.schemas).length
  } schemas to ${outputPath}`
);
