import { execFile, spawnSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { promisify } from 'util';
import { CreatePlatform, NewWalletAddress } from '../support/Api';
import { API_URL } from '../support/Config';

const workspaceRoot = path.resolve(__dirname, '../../../..');
const phpunit = path.join(workspaceRoot, 'sdks/php/vendor/bin/phpunit');

// Skipped on a machine that has no PHP, or has not set the PHP SDK up. CI always runs it.
const hasPhp = fs.existsSync(phpunit) && !spawnSync('php', ['--version']).error;
const itWithPhp = hasPhp || process.env.CI ? it : it.skip;

describe('PHP SDK', () => {
  itWithPhp(
    'passes its tests against the running API',
    async () => {
      const platform = await CreatePlatform('PHP SDK E2E');

      const run = promisify(execFile)(
        phpunit,
        ['--configuration', 'sdks/php/phpunit.xml', '--testsuite', 'e2e'],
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

      // PHPUnit reports its failures on stdout, which a rejected run hides.
      await run.catch((error) => {
        throw new Error(`${error.message}\n${error.stdout}`);
      });
    },
    60_000
  );
});
