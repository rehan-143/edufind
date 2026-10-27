const fs = require('fs');
const path = require('path');

const INPUT = path.join(__dirname, '..', 'data-raw', 'iit-2026.csv');
const OUTPUT = path.join(__dirname, '..', 'src', 'data', 'iitCutoffs.ts');
const YEAR = 2026;
const ROUND = 6;

const COLLEGE_IDS = [
  ['varanasi', 15],
  ['indian school of mines', 25],
  ['dhanbad', 25],
  ['bombay', 1],
  ['delhi', 2],
  ['madras', 3],
  ['kharagpur', 7],
  ['kanpur', 11],
  ['roorkee', 12],
  ['guwahati', 13],
  ['hyderabad', 14],
  ['indore', 16],
  ['ropar', 17],
  ['bhubaneswar', 18],
  ['gandhinagar', 19],
  ['patna', 20],
  ['mandi', 21],
  ['jodhpur', 22],
  ['tirupati', 23],
  ['palakkad', 24],
  ['bhilai', 26],
  ['goa', 27],
  ['jammu', 28],
  ['dharwad', 29],
];

const CATEGORIES = ['OPEN', 'EWS', 'OBC-NCL', 'SC', 'ST'];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      rows.push(row); row = [];
    } else {
      field += c;
    }
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function findCollegeId(institute) {
  const name = institute.toLowerCase();
  if (!name.startsWith('indian institute of technology')) return null;
  const hit = COLLEGE_IDS.find(([key]) => name.includes(key));
  return hit ? hit[1] : null;
}

const text = fs.readFileSync(INPUT, 'utf8').replace(/^\uFEFF/, '');
const rows = parseCsv(text).slice(1);

const out = [];
const unmatched = new Set();

for (const r of rows) {
  const [institute, program, quota, seat, gender, openStr, closeStr] = r.map((s) => (s || '').trim());
  if (!institute) continue;

  const collegeId = findCollegeId(institute);
  if (!collegeId) { unmatched.add(institute); continue; }

  if (quota !== 'AI') continue;
  if (!CATEGORIES.includes(seat)) continue;
  if (/P$/i.test(openStr) || /P$/i.test(closeStr)) continue;

  const openRank = parseInt(openStr, 10);
  const closeRank = parseInt(closeStr, 10);
  if (Number.isNaN(openRank) || Number.isNaN(closeRank)) continue;
  if (/abu dhabi|zanzibar/i.test(program)) continue;

  out.push({
    collegeId,
    branch: program.replace(/\s*\(4 Years, Bachelor of Technology\)/, ''),
    category: seat,
    gender: gender.startsWith('Female') ? 'Female-only' : 'Gender-Neutral',
    openRank,
    closeRank,
    year: YEAR,
    round: ROUND,
  });
}

const file =
  "import { Cutoff } from '../types/college';\n\n" +
  'export const iitCutoffs: Cutoff[] = [\n' +
  out.map((o) => '  ' + JSON.stringify(o) + ',').join('\n') +
  '\n];\n';

fs.writeFileSync(OUTPUT, file);

console.log('Wrote ' + out.length + ' cutoff rows to ' + OUTPUT);
if (unmatched.size) {
  console.log('Institutes not matched to a college id (skipped): ' + unmatched.size);
}