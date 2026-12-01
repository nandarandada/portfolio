// node scripts/i18n/collect.mjs > scripts/i18n/strings.json
import { build } from 'esbuild';
const res = await build({ entryPoints: [new URL('./collect-entry.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'error' });
const code = res.outputFiles[0].text;
await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
