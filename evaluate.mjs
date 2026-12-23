#!/usr/bin/env node
import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync(new URL('./benchmark-20-formulas.json', import.meta.url), 'utf8'));
console.log(`${data.name} — ${data.formulaCount} formulas (${data.license})`);
const byDomain = {};
for (const f of data.formulas) byDomain[f.domain] = (byDomain[f.domain] || 0) + 1;
console.table(Object.entries(byDomain).map(([domain, count]) => ({ domain, count })));
