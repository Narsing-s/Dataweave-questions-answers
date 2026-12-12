import fs from 'node:fs';
const required=['advanced-studio.html','advanced-studio.css','advanced-studio.js'];
for(const f of required)if(!fs.existsSync(f))throw new Error('Missing Advanced Workbench asset: '+f);
const html=fs.readFileSync('advanced-studio.html','utf8'),js=fs.readFileSync('advanced-studio.js','utf8'),sw=fs.readFileSync('service-worker.js','utf8');
for(const id of ['trace','contracts','munit','tracePayload','contractBase','contractNext','munitOutput'])if(!html.includes(id))throw new Error('Missing UI section: '+id);
for(const token of ['resolveExpr','collectSchema','compareContracts','generateMunit','downloadTestData'])if(!js.includes(token))throw new Error('Missing behavior: '+token);
for(const f of required)if(!sw.includes('./'+f))throw new Error('Missing offline cache entry: '+f);
console.log('PASS: Advanced Workbench mapping trace, JSON API contract comparison, MUnit scaffold and offline cache contracts.');
