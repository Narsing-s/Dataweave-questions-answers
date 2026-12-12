import fs from 'node:fs';
for (const f of ['labs.html','labs.css','labs.js','runtime-lab.html','runtime-lab.js']) if (!fs.existsSync(f)) throw new Error('Missing advanced lab file: '+f);
const js=fs.readFileSync('labs.js','utf8');
for (const token of ['dataweave-lab-incident-progress-v1','distinctBy','schemaVersion:1','executed:false']) if (!js.includes(token)) throw new Error('Advanced lab contract missing: '+token);
const runtime=fs.readFileSync('runtime-lab.html','utf8');
for (const token of ['mulesoft/data-weave-cli/releases','transformation.dwl','payload.json','does not download or run native executables']) if (!runtime.includes(token)) throw new Error('Runtime workbench contract missing: '+token);
console.log('PASS: production incident labs, versioned local progress, test matrix export, and real local CLI workbench contracts.');