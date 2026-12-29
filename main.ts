import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
  const path = readdirSync('/input')[0];
writeFileSync('/output/' + path.slice(0, -2) + 'out', readFileSync('/input/' + path, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'))