#!/usr/bin/env node
/**
 * Context-aware knowledge retrieval CLI for pro-motion.
 * Usage:
 *   node scripts/query-knowledge.js --query "anime character walking in 3d city"
 *   node scripts/query-knowledge.js --disciplines character-animation,cinematography,sound-design
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const KNOWLEDGE_INDEX_TS = path.join(ROOT, 'runtime', 'creative', 'knowledgeIndex.ts');

function parseArgs(argv) {
  const args = { query: '', disciplines: [], max: 8, read: false };
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--query' || arg === '-q') {
      args.query = argv[++i] || '';
    } else if (arg === '--disciplines' || arg === '-d') {
      args.disciplines = (argv[++i] || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === '--max' || arg === '-n') {
      args.max = parseInt(argv[++i] || '8', 10) || 8;
    } else if (arg === '--read' || arg === '-r') {
      args.read = true;
    }
  }
  return args;
}

function loadCatalogFromTs() {
  const src = fs.readFileSync(KNOWLEDGE_INDEX_TS, 'utf8');
  const entries = [];
  const blockRegex = /\{\s*id:\s*'([^']+)',\s*discipline:\s*'([^']+)',\s*path:\s*'([^']+)',\s*title:\s*'([^']+)',\s*keywords:\s*\[([^\]]+)\],\s*summary:\s*'([^']+)'/g;
  let match;
  while ((match = blockRegex.exec(src)) !== null) {
    const keywords = match[5]
      .split(',')
      .map((k) => k.trim().replace(/^'|'$/g, ''))
      .filter(Boolean);
    entries.push({
      id: match[1],
      discipline: match[2],
      path: match[3],
      title: match[4],
      keywords,
      summary: match[6],
    });
  }
  return entries;
}

function main() {
  const args = parseArgs(process.argv);
  const catalog = loadCatalogFromTs();
  const tokens = args.query
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((t) => t.length > 1);
  const disciplineSet = args.disciplines.length > 0 ? new Set(args.disciplines) : null;

  const scored = [];
  for (const entry of catalog) {
    if (disciplineSet && !disciplineSet.has(entry.discipline)) continue;
    let score = disciplineSet ? 2 : 0;
    if (tokens.length > 0) {
      const haystack = `${entry.title} ${entry.summary} ${entry.keywords.join(' ')}`.toLowerCase();
      for (const token of tokens) {
        if (entry.keywords.some((k) => k === token || k.includes(token))) {
          score += 3;
        } else if (haystack.includes(token)) {
          score += 1;
        }
      }
    } else if (disciplineSet) {
      score += 1;
    }
    if (score > 0) scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  const results = scored.slice(0, args.max);

  if (results.length === 0) {
    console.log('No matching knowledge modules found. Try broader keywords or check knowledge/INDEX.md.');
    process.exit(0);
  }

  console.log(`Found ${results.length} relevant knowledge module(s):\n`);
  for (const { entry, score } of results) {
    console.log(`- [${entry.discipline}] ${entry.title} (score: ${score})`);
    console.log(`  Path: ${entry.path}`);
    console.log(`  Summary: ${entry.summary}\n`);
    if (args.read) {
      const absPath = path.join(ROOT, entry.path);
      if (fs.existsSync(absPath)) {
        console.log('--- CONTENT ---');
        console.log(fs.readFileSync(absPath, 'utf8'));
        console.log('---------------\n');
      }
    }
  }
}

main();
