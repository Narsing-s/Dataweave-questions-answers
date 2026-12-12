import fs from 'node:fs';
const required=['intelligence.html','intelligence.css','intelligence.js'];
for(const file of required)if(!fs.existsSync(file))throw new Error('Missing Intelligence Studio file: '+file);
const html=fs.readFileSync('intelligence.html','utf8'),js=fs.readFileSync('intelligence.js','utf8'),sw=fs.readFileSync('service-worker.js','utf8');
for(const id of ['code-review','schema-drift','diff','dwSource','schemaBefore','schemaAfter','diffOld','diffNew'])if(!html.includes(id))throw new Error('Missing Intelligence UI contract: '+id);
for(const token of ['analyzeCode','compareSchema','runDiff','flatten','downloadDrift'])if(!js.includes(token))throw new Error('Missing Intelligence behavior: '+token);
if(!sw.includes('./intelligence.html')||!sw.includes('./intelligence.js')||!sw.includes('./intelligence.css'))throw new Error('Intelligence assets are not included in the offline cache');
console.log('PASS: Intelligence Studio UI, local analysis, schema drift, transformation diff and offline cache contracts.');
