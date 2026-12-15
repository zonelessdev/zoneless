import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

/**
 * A port of its own for each checkout of the repository, worked out from
 * where it is, so that runs in two worktrees do not stop each other's API or
 * drop each other's database.
 */
const checkout = createHash('sha256')
  .update(resolve(__dirname, '../../../..'))
  .digest();
export const API_PORT = 20000 + (checkout.readUInt32BE(0) % 10000);
export const API_URL = `http://localhost:${API_PORT}`;

// Dedicated database. Global setup drops it before every run.
export const MONGODB_URI = `mongodb://localhost:27017/zoneless_e2e_${API_PORT}?replicaSet=rs0`;
