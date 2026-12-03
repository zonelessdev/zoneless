import { execFile } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { promisify } from 'util';
import { CreatePlatform, NewWalletAddress } from '../support/Api';
import { API_URL } from '../support/Config';

const workspaceRoot = path.resolve(__dirname, '../../../..');
const python = path.join(workspaceRoot, 'sdks/python/.venv/bin/python');

// Skipped on a machine that has not set the Python SDK up. CI always runs it.
const itWithPython = fs.existsSync(python) || process.env.CI ? it : it.skip;

describe('Python SDK', () => {
  itWithPython(
    'passes its tests against the running API',
    async () => {
      const platform = await CreatePlatform('Python SDK E2E');

      const run = promisify(execFile)(
        python,
        ['-m', 'pytest', 'sdks/python/e2e', '-q', '-p', 'no:cacheprovider'],
        {
          cwd: workspaceRoot,
          env: {
            PATH: process.env.PATH,
            ZONELESS_API_URL: API_URL,
            ZONELESS_API_KEY: platform.apiKey,
            ZONELESS_E2E_WALLET_ADDRESS: NewWalletAddress(),
          },
        }
      );

      // pytest reports its failures on stdout, which a rejected run hides.
      await run.catch((error) => {
        throw new Error(`${error.message}\n${error.stdout}`);
      });
    },
    60_000
  );
});
