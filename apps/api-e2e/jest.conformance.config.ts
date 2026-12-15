import { config } from 'dotenv';
import { join } from 'node:path';

// Runs the conformance tests against Stripe's test mode, so there is no
// global setup to start the API. STRIPE_TEST_KEY is read from the shell, or
// from apps/api-e2e/.env, which git ignores.
config({ path: join(__dirname, '.env'), quiet: true });

const ROOT = '<rootDir>/src/conformance';

// The folders or files to run, with a space between them, or all. They are
// looked for among the tests, so that the folder of the checkout, which can
// have the name of a feature, does not count.
const named = process.env.CONFORMANCE_TESTS?.split(/\s+/).filter(Boolean);

export default {
  displayName: 'api-conformance',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  testMatch: named?.length
    ? named.flatMap((name) => [`${ROOT}/**/${name}/**`, `${ROOT}/**/${name}*`])
    : [`${ROOT}/**/*.spec.ts`],
  // Stripe refuses requests of a test account that come too fast.
  maxWorkers: 2,
  setupFilesAfterEnv: ['<rootDir>/src/support/conformance-setup.ts'],
  // A test's setup can be a dozen requests to Stripe, each a round trip.
  testTimeout: 30000,
  transform: {
    '^.+\\.[tj]s$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
      },
    ],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
};
