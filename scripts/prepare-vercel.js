import { mkdirSync, cpSync, writeFileSync, join } from 'fs';
import { join as pathJoin } from 'path';

const outputDir = '.vercel/output';

mkdirSync(pathJoin(outputDir, 'functions/index.func'), { recursive: true });
mkdirSync(pathJoin(outputDir, 'static'), { recursive: true });

cpSync('dist/ssr/www', pathJoin(outputDir, 'static'), { recursive: true });
cpSync('dist/ssr', pathJoin(outputDir, 'functions/index.func/dist/ssr'), { recursive: true });

writeFileSync(
  pathJoin(outputDir, 'functions/index.func/index.js'),
  `const { handler } = require('./dist/ssr/index.js');\nmodule.exports = handler;\n`,
);

writeFileSync(
  pathJoin(outputDir, 'functions/index.func/.vc-config.json'),
  JSON.stringify({
    runtime: 'nodejs20.x',
    handler: 'index.js',
    launcherType: 'Nodejs',
  }),
);

writeFileSync(
  pathJoin(outputDir, 'config.json'),
  JSON.stringify({
    version: 3,
    routes: [{ handle: 'filesystem' }, { src: '/(.*)', dest: '/index' }],
  }),
);

console.log('Vercel Build Output API structure created.');
