#!/usr/bin/env node
import { spawnSync } from 'node:child_process';

const clientId = process.env.NEXT_PUBLIC_TINA_CLIENT_ID;
const token = process.env.TINA_TOKEN;

if (!clientId || !token) {
  console.log('[tina] No credentials (NEXT_PUBLIC_TINA_CLIENT_ID / TINA_TOKEN) — skipping admin build.');
  console.log('[tina] The site will still build and deploy normally; /admin will not be available.');
  process.exit(0);
}

console.log('[tina] Credentials found — building hosted admin.');
const result = spawnSync('tinacms', ['build'], { stdio: 'inherit', shell: true });
process.exit(result.status ?? 1);
