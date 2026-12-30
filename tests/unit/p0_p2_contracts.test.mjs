import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';

import { ROOT_DIR } from '../../src/config.js';
import { canonicalArticlePath, getDirectory, getPaperRelations } from '../../src/data-loader.js';

const M2_FILES = [
  'src/search-service.js',
  'src/molecule-service.js',
  'src/desk-service.js',
  'src/relations-service.js',
  'src/reader-service.js',
  'src/markdown-renderer.js',
  'src/server.js'
];

const missingM2 = M2_FILES.filter((rel) => !fs.existsSync(path.join(ROOT_DIR, rel)));
const REQUIRE_M2 = process.env.CHEMWIKI_REQUIRE_M2 === '1';
const SKIP_REASON =
  missingM2.length > 0 && !REQUIRE_M2
    ? `M2 backend not yet complete (missing: ${missingM2.join(', ')})`
    : false;

const DOI_CSV_PATH = path.join(ROOT_DIR,'tests/unit/doi.csv');

function parseSimpleCsv(filePath) {
  const lines = fs.readFileSync(filePath, 'utf8').trim().split(/\r?\n/u);
  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = line.split(',');
    const row = {};
    headers.forEach((h, i) => {
      row[h] = (cols[i] ?? '').trim();
    });
    return row;
  });
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function waitForServer(baseUrl, child, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (child.exitCode !== null) {
      throw new Error(`Server exited prematurely with code ${child.exitCode}`);
    }
    try {
      const res = await fetch(`${baseUrl}/`);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for server at ${baseUrl}`);
}

let serverProc = null;
let baseUrl = '';

test.before(async () => {
  if (SKIP_REASON) return;
  if (missingM2.length > 0) {
    throw new Error(`CHEMWIKI_REQUIRE_M2=1 but missing files: ${missingM2.join(', ')}`);
  }
  const port = await getFreePort();
  baseUrl = `http://127.0.0.1:${port}`;
  serverProc = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', 'src/server.js'], {
    cwd: ROOT_DIR,
    env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let logs = '';
  serverProc.stdout.on('data', (d) => {
    logs += d.toString();
  });
  serverProc.stderr.on('data', (d) => {
    logs += d.toString();
  });
  try {
    await waitForServer(baseUrl, serverProc);
  } catch (err) {
    throw new Error(`${err.message}\nServer logs:\n${logs}`);
  }
});

test.after(async () => {
  if (serverProc && serverProc.exitCode === null) {
    serverProc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 300));
    if (serverProc.exitCode === null) {
      serverProc.kill('SIGKILL');
    }
  }
});

async function getJson(urlPath) {
  const res = await fetch(`${baseUrl}${urlPath}`);
  assert.equal(res.status, 200, `Expected HTTP 200 for ${urlPath}, got ${res.status}`);
  return res.json();
}

async function getText(urlPath) {
  const res = await fetch(`${baseUrl}${urlPath}`);
  assert.equal(res.status, 200, `Expected HTTP 200 for ${urlPath}, got ${res.status}`);
  const body = await res.text();
  assert.ok(!body.includes('/moegirl-demo'), `Legacy /moegirl-demo leaked in ${urlPath}`);
  return body;
}

function allSearchMolecules(res) {
  if (Array.isArray(res?.molecules)) return res.molecules;
  const normal = Array.isArray(res?.molecules?.normal) ? res.molecules.normal : [];
  const conflicts = Array.isArray(res?.molecules?.conflicts) ? res.molecules.conflicts : [];
  return [...normal, ...conflicts];
}

test('P0 Search: 24/24 DOIs from 07_DOI分层抽查.csv resolve as rank-1 hit (raw + URL/prefix forms)', { skip: SKIP_REASON }, async () => {
  const rows = parseSimpleCsv(DOI_CSV_PATH);
  assert.equal(rows.length, 24);

  for (const row of rows) {
    const slug = row['论文ID'];
    const doi = row['DOI'];
    const variants = [doi, `https://doi.org/${doi.toUpperCase()}.`];
    for (const q of variants) {
      const data = await getJson(`/api/search?q=${encodeURIComponent(q)}`);
      assert.ok(Array.isArray(data.pages) && data.pages.length >= 1, `No page hits for DOI ${q}`);
      assert.equal(
        data.pages[0].slug,
        slug,
        `Expected rank-1 slug ${slug} for DOI ${q}, got ${data.pages[0]?.slug}`
      );
    }
  }
});

test('P0 Search: multi-term 5Cz-BN LT70, Greek/ASCII/subscript variants, and zero-hit fallback', { skip: SKIP_REASON }, async () => {
  // 5Cz-BN LT70
  const lt70 = await getJson(`/api/search?q=${encodeURIComponent('5Cz-BN LT70')}`);
  const lt70Slugs = new Set((lt70.pages || []).map((p) => p.slug));
  assert.ok(lt70Slugs.has('an-2025-5cz-bn'), '5Cz-BN LT70 must hit an-2025-5cz-bn');
  assert.ok(lt70Slugs.has('oled-stability'), '5Cz-BN LT70 must hit oled-stability');
  assert.ok((lt70.desk_records || []).length > 0, '5Cz-BN LT70 must include desk records');

  // Greek/ASCII variants
  for (const q of ['ν-DABNA', 'v-DABNA', 'nu-DABNA']) {
    const res = await getJson(`/api/search?q=${encodeURIComponent(q)}`);
    const mols = allSearchMolecules(res);
    const hasMol = mols.some((m) => /DABNA/i.test(m.name || '') || m.id === 'LIB-825A000A545C13BC');
    assert.ok(hasMol || (res.pages || []).length > 0, `${q} should return DABNA molecules or pages`);
  }

  // nu-DABNA zero wiki hit fallback must still surface molecules/PDFs
  const nu = await getJson(`/api/search?q=${encodeURIComponent('nu-DABNA')}`);
  const nuMols = allSearchMolecules(nu);
  if ((nu.pages || []).length === 0) {
    assert.equal(nu.fallback_triggered, true, 'Zero wiki hit query must trigger fallback_triggered=true');
    assert.ok(
      nuMols.length > 0 || (nu.desk_records || []).length > 0 || (nu.pdf_hits || []).length > 0,
      'Zero wiki hit fallback must surface molecules, desk records, or PDF hits'
    );
  }

  // k_RISC / kRISC
  for (const q of ['k_RISC', 'kRISC']) {
    const res = await getJson(`/api/search?q=${encodeURIComponent(q)}`);
    assert.ok((res.pages || []).length > 0 || (res.desk_records || []).length > 0, `${q} must return hits`);
  }

  // DABNA-1 search isolates conflict entry into molecules.conflicts
  const dabnaSearch = await getJson(`/api/search?q=${encodeURIComponent('DABNA-1')}`);
  assert.ok(
    (dabnaSearch.molecules?.conflicts || []).some((m) => m.id === 'LIB-926C264D70B606CB'),
    'DABNA-1 search must isolate LIB-926C264D70B606CB into molecules.conflicts'
  );
  assert.ok(
    !(dabnaSearch.molecules?.normal || []).some((m) => m.id === 'LIB-926C264D70B606CB'),
    'DABNA-1 search must exclude LIB-926C264D70B606CB from molecules.normal'
  );

  // Search HTML page with zero wiki hits renders fallback results cleanly
  const searchHtml = await getText(`/search?q=${encodeURIComponent('10.1039/d6tc02103d')}`);
  assert.ok(searchHtml.includes('d6tc02103d') || searchHtml.includes('MBCz-DMB'));
});

test('P0 Search & Molecule Browser Precision: nu-DABNA normalization and 5Cz-BNO / 5Cz-BN / 5CzBN separation', { skip: SKIP_REASON }, async () => {
  // /molecules?q=nu-DABNA Greek/ASCII normalization returns ν-DABNA
  const nuMolApi = await getJson(`/api/molecules?q=${encodeURIComponent('nu-DABNA')}`);
  const nuIds = new Set((nuMolApi.items || []).map((m) => m.id));
  assert.ok(
    nuIds.has('LIB-825A000A545C13BC') || (nuMolApi.items || []).some((m) => /ν-DABNA/i.test(m.name || '')),
    '/api/molecules?q=nu-DABNA must normalize to ν-DABNA (LIB-825A000A545C13BC)'
  );
  const nuMolHtml = await getText(`/molecules?q=${encodeURIComponent('nu-DABNA')}`);
  assert.ok(nuMolHtml.includes('LIB-825A000A545C13BC') || nuMolHtml.includes('ν-DABNA'));

  // 5Cz-BNO vs 5Cz-BN vs 5CzBN precision in /api/desk/recipes and /api/molecules
  const recipes5CzBn = await getJson(`/api/desk/recipes?q=${encodeURIComponent('5Cz-BN')}`);
  const recipes5CzBno = await getJson(`/api/desk/recipes?q=${encodeURIComponent('5Cz-BNO')}`);
  const bnOnlyNames = (recipes5CzBn.items || []).map((r) => String(r.moleculeName || r.name || ''));
  assert.ok(bnOnlyNames.some((n) => n === '5Cz-BN'), '5Cz-BN recipes must include exact 5Cz-BN');
  assert.ok(
    !bnOnlyNames.every((n) => n === '5Cz-BNO') && !bnOnlyNames.some((n) => /^5Cz-BNO$/i.test(n)),
    '/api/desk/recipes?q=5Cz-BN must not conflate exact 5Cz-BN with 5Cz-BNO'
  );
  assert.ok(
    (recipes5CzBno.items || []).some((r) => /5Cz-BNO/i.test(r.moleculeName || r.name || '')),
    '/api/desk/recipes?q=5Cz-BNO must return 5Cz-BNO recipes'
  );

  const mol5CzBn = await getJson(`/api/molecules?q=${encodeURIComponent('5Cz-BN')}`);
  const mol5CzBnPlain = await getJson(`/api/molecules?q=${encodeURIComponent('5CzBN')}`);
  const mol5CzBno = await getJson(`/api/molecules?q=${encodeURIComponent('5Cz-BNO')}`);
  const bnItems = mol5CzBn.items || [];
  const idxExact5CzBn = bnItems.findIndex((m) => /^5Cz-BN$/i.test(m.name || ''));
  const idxSubstr5CzBno = bnItems.findIndex((m) => /^5Cz-BNO$/i.test(m.name || ''));
  assert.ok(idxExact5CzBn >= 0, '5Cz-BN query must find exact 5Cz-BN');
  assert.ok(
    idxSubstr5CzBno === -1 || idxExact5CzBn < idxSubstr5CzBno,
    '5Cz-BN query must rank exact 5Cz-BN ahead of 5Cz-BNO and keep them distinct'
  );
  assert.ok((mol5CzBno.items || []).some((m) => /^5Cz-BNO$/i.test(m.name || '')), '5Cz-BNO query must find 5Cz-BNO');
  assert.ok(
    !(mol5CzBno.items || []).some((m) => /^5Cz-BN$/i.test(m.name || '')),
    '5Cz-BNO query must not merge or pull in 5Cz-BN'
  );
  assert.ok((mol5CzBnPlain.items || []).length > 0, '5CzBN query must return 5CzBN entries');
});

test('P0 Conflict Isolation & Regression: DABNA-1 neutral checked before conflict anion + papers/relations + 7 conflict papers + shizu-2022', { skip: SKIP_REASON }, async () => {
  const hatHtml = await getText('/papers/hatakeyama-2016');
  const idxChecked = hatHtml.indexOf('LIB-A501B12F12E27B46');
  const idxConflict = hatHtml.indexOf('LIB-926C264D70B606CB');
  assert.ok(idxChecked > 0, 'hatakeyama-2016 must render neutral DABNA-1 LIB-A501B12F12E27B46');
  assert.ok(idxConflict > 0, 'hatakeyama-2016 must render conflict DABNA-1 LIB-926C264D70B606CB');
  assert.ok(idxChecked < idxConflict, 'Checked neutral DABNA-1 must appear BEFORE isolated conflict entry');
  assert.match(hatHtml, /已核原图/);
  assert.match(hatHtml, /冲突|已隔离/);

  const conflictPapers = [
    'hatakeyama-2016',
    'chen-2024-dtczbn-cnbt',
    'dos-santos-2023-didikta-carbonyl-fusion',
    'tang-2023-mrtadf-lec',
    'wang-2025-phbczbn-red',
    'weerasinghe-2024-czcrs-boron',
    'wu-2023-dobdikta'
  ];
  for (const slug of conflictPapers) {
    const html = await getText(`/papers/${slug}`);
    assert.match(html, /冲突|已隔离/, `Conflict paper ${slug} must expose conflict isolation notice`);
  }

  const shizuHtml = await getText('/papers/shizu-2022');
  assert.match(shizuHtml, /Hatakeyama\s*2016|hatakeyama-2016/i);

  const conflictMol = await getJson('/api/molecules/LIB-926C264D70B606CB');
  assert.equal(conflictMol.id, 'LIB-926C264D70B606CB');
  assert.equal(conflictMol.identity_status, 'conflict');
  assert.match(conflictMol.identity_review || '', /-1|冲突/);

  // Regression: DABNA-1 (LIB-A501B12F12E27B46) papers & structural_relations fields
  const checkedMol = await getJson('/api/molecules/LIB-A501B12F12E27B46');
  assert.equal(checkedMol.identity_status, 'source_figure_checked');
  const hatPaper = (checkedMol.papers || []).find((p) => p.slug === 'hatakeyama-2016');
  assert.ok(hatPaper, 'DABNA-1 LIB-A501B12F12E27B46 papers must include hatakeyama-2016');
  assert.equal(hatPaper.checked_here, true, 'hatakeyama-2016 paper entry must set checked_here=true');
  assert.equal(hatPaper.figure, 'Scheme 1', 'hatakeyama-2016 paper entry must set figure="Scheme 1"');
  assert.equal(hatPaper.page, 3, 'hatakeyama-2016 paper entry must set page=3');

  assert.ok(
    Array.isArray(checkedMol.structural_relations) && checkedMol.structural_relations.length > 0,
    'DABNA-1 LIB-A501B12F12E27B46 must have structural_relations'
  );
  for (const rel of checkedMol.structural_relations) {
    assert.ok(rel.target_id, 'structural_relations item must include target_id');
    assert.ok(rel.target_name, 'structural_relations item must include target_name');
  }
});

test('P1 Bidirectional Candidates: 5Cz-BN and BpIC-DPA / BpIC-Cz', { skip: SKIP_REASON }, async () => {
  const lib5cz = await getJson('/api/molecules/LIB-A878D9965E6B30F5');
  assert.ok(
    JSON.stringify(lib5cz).includes('WIKI-706FC3480D34A8684311'),
    'LIB-A878D9965E6B30F5 must reference candidate WIKI-706FC3480D34A8684311'
  );

  const wiki5cz = await getJson('/api/molecules/WIKI-706FC3480D34A8684311');
  assert.ok(
    JSON.stringify(wiki5cz).includes('LIB-A878D9965E6B30F5'),
    'WIKI-706FC3480D34A8684311 must reference candidate LIB-A878D9965E6B30F5'
  );

  const bpicHtml = await getText('/papers/bpic-2024-green-sensitized-architectures');
  assert.ok(bpicHtml.includes('LIB-F4E4A98FFE6A5706'), 'BpIC paper must surface BpIC-DPA candidate');
  assert.ok(bpicHtml.includes('LIB-AE5BB56597FC4035'), 'BpIC paper must surface BpIC-Cz candidate');

  for (const mid of ['LIB-F4E4A98FFE6A5706', 'LIB-AE5BB56597FC4035']) {
    const detail = await getJson(`/api/molecules/${mid}`);
    assert.ok(
      JSON.stringify(detail).includes('bpic-2024-green-sensitized-architectures'),
      `Molecule ${mid} must link back to bpic-2024-green-sensitized-architectures`
    );
  }
});

test('P1 Desk: An 2025 8 complete recipes (735 h vs 1,150 h), hatakeyama-2016 luminance recipes, EQE>=30 4-tier counts, and /desk?tab=curves', { skip: SKIP_REASON }, async () => {
  const anRecipes = await getJson('/api/desk/recipes?page=an-2025-5cz-bn');
  assert.equal(anRecipes.items.length, 8, `Expected 8 complete recipes for An 2025, got ${anRecipes.items.length}`);

  const serializedAn = JSON.stringify(anRecipes.items);
  assert.ok(serializedAn.includes('735'), 'An 2025 recipes must include 735 h');
  assert.ok(serializedAn.includes('1150') || serializedAn.includes('1,150'), 'An 2025 recipes must include 1,150 h');
  const row735 = anRecipes.items.find((r) => JSON.stringify(r).includes('735'));
  const row1150 = anRecipes.items.find((r) => JSON.stringify(r).includes('1150') || JSON.stringify(r).includes('1,150'));
  assert.ok(row735 && row1150 && row735 !== row1150, '735 h and 1,150 h must belong to separate recipes');

  const hatRecipes = await getJson('/api/desk/recipes?page=hatakeyama-2016');
  const dabna2Recipes = (hatRecipes.items || []).filter((r) => /DABNA-2/i.test(r.name || r.material || JSON.stringify(r)));
  assert.ok(dabna2Recipes.length >= 2 && dabna2Recipes.length <= 4, 'DABNA-2 1wt% and 5wt% should group cleanly without luminance fragmentation');
  const oneWtRow = dabna2Recipes.find((r) => JSON.stringify(r).includes('20.2'));
  assert.ok(oneWtRow && JSON.stringify(oneWtRow).includes('13.4'), 'DABNA-2 1wt% recipe should keep 20.2% (@3.2 cd/m2) and 13.4% (@100 cd/m2) in same recipe');

  const eqe30 = await getJson(`/api/desk/records?metric=${encodeURIComponent('最大 EQE')}&unit=${encodeURIComponent('%')}&min=30`);
  assert.equal(eqe30.tier_counts.checked, 18);
  assert.equal(eqe30.tier_counts.clue, 796);
  assert.equal(eqe30.tier_counts.unlocated, 28);
  assert.equal(eqe30.tier_counts.reference, 49);
  assert.equal(eqe30.tier_counts.all, 891);

  // Regression: /desk?tab=curves displays non-zero point counts
  const curvesHtml = await getText('/desk?tab=curves');
  const panelMatch = curvesHtml.match(/id="desk-panel-curves"[\s\S]*$/);
  assert.ok(panelMatch, '/desk?tab=curves must render #desk-panel-curves');
  const pointCells = [...panelMatch[0].matchAll(/<td class="tabular-nums">([\d,]+)<\/td>/g)].map((m) =>
    Number(m[1].replace(/,/g, ''))
  );
  assert.ok(pointCells.length > 0 && pointCells.every((n) => n > 0), '/desk?tab=curves must display non-zero point counts');
});

test('P1 Spectral Curves: 3 duplicate pairs, split conditions, unlinkedDois strings, and dual CSV export', { skip: SKIP_REASON }, async () => {
  const cases = [
    ['LIB-5BCFBFADA7F968B5', 15, 'CV-9D1E7E6159FAD08CA412', 'CV-E77C7C78FFB41A16E7B2'],
    ['LIB-A9488A5756F61F7D', 14, 'CV-FA94B5652A8C5612391F', 'CV-0F6A55E34D996EFE0642'],
    ['LIB-9A118178D37F4C34', 14, 'CV-671128867230A6F01762', 'CV-4768922625F616FC723B']
  ];

  for (const [mid, expectedCount, cidA, cidB] of cases) {
    const res = await getJson(`/api/molecules/${mid}/curves?summary=1`);
    const series = res.curves || res.series || res.items || [];
    assert.equal(series.length, expectedCount, `Expected ${expectedCount} curves for ${mid}`);
    const cA = series.find((c) => (c.cid || c.id) === cidA);
    const cB = series.find((c) => (c.cid || c.id) === cidB);
    assert.ok(cA && cB, `Missing duplicate pair ${cidA} / ${cidB} in ${mid}`);
    assert.ok(JSON.stringify(cA).includes(cidB), `${cidA} must annotate duplicate peer ${cidB}`);
    assert.ok(JSON.stringify(cB).includes(cidA), `${cidB} must annotate duplicate peer ${cidA}`);
  }

  // Split condition fields check
  const condMol = await getJson('/api/molecules/LIB-437AA4606F83332F/curves?summary=1');
  const condSeries = (condMol.curves || condMol.series || condMol.items || []).find(
    (c) => (c.cid || c.id) === 'CV-10A68303747A604A341D'
  );
  assert.ok(condSeries, 'Expected CV-10A68303747A604A341D');
  const splitJson = JSON.stringify(condSeries.split_conditions || condSeries.conditions_split || condSeries);
  assert.match(splitJson, /toluene/i);
  assert.match(splitJson, /330/);

  // Regression: unlinkedDois in /api/molecules/LIB-6A13C8718B89A4F2/curves has valid DOI strings (no [object Object])
  const unlinkedCurves = await getJson('/api/molecules/LIB-6A13C8718B89A4F2/curves?summary=1');
  assert.ok(Array.isArray(unlinkedCurves.unlinkedDois) && unlinkedCurves.unlinkedDois.length > 0, 'Expected unlinkedDois on LIB-6A13C8718B89A4F2');
  for (const item of unlinkedCurves.unlinkedDois) {
    const doiStr = typeof item === 'string' ? item : item?.doi;
    assert.equal(typeof doiStr, 'string', 'unlinkedDois entry must expose a string DOI');
    assert.match(doiStr, /^10\.\d{4,9}\/\S+/i, `Invalid DOI string in unlinkedDois: ${doiStr}`);
    assert.ok(!doiStr.includes('[object Object]'));
  }
  const unlinkedHtml = await getText('/molecules/LIB-6A13C8718B89A4F2');
  assert.ok(!unlinkedHtml.includes('[object Object]'), 'Rendered molecule page must not emit [object Object]');

  // Dual CSV export on tCzphB-Ph
  const csvBySource = await getText('/api/molecules/LIB-5BCFBFADA7F968B5/curves/export?mode=by_source');
  const csvDedup = await getText('/api/molecules/LIB-5BCFBFADA7F968B5/curves/export?mode=deduplicated');
  const rowsBySource = csvBySource.trim().split(/\r?\n/u).length;
  const rowsDedup = csvDedup.trim().split(/\r?\n/u).length;
  assert.ok(rowsBySource - rowsDedup === 211, `Expected deduplicated CSV to drop 211 duplicate rows (got ${rowsBySource} vs ${rowsDedup})`);
  assert.ok(csvDedup.includes('Fig.2a') && csvDedup.includes('Fig.2b'), 'Deduplicated CSV must preserve both Fig.2a and Fig.2b provenance');
});

test('P2 Relations Footer: all 7 relation types rendered symmetrically on both endpoints', { skip: SKIP_REASON }, async () => {
  const { categoryMap } = getDirectory();
  const rels = getPaperRelations();
  const picked = new Map();
  for (const r of rels) {
    if (!picked.has(r.kind) && categoryMap.has(r.from) && categoryMap.has(r.to)) {
      picked.set(r.kind, r);
    }
    if (picked.size === 7) break;
  }
  assert.equal(picked.size, 7);

  for (const [kind, r] of picked.entries()) {
    const fromHtml = await getText(canonicalArticlePath(r.from, categoryMap));
    const toHtml = await getText(canonicalArticlePath(r.to, categoryMap));
    assert.ok(fromHtml.includes(r.to), `Origin page ${r.from} missing relation (${kind}) to ${r.to}`);
    assert.ok(toHtml.includes(r.from), `Target page ${r.to} missing bidirectional relation (${kind}) to ${r.from}`);
  }
});

test('R2/R4 APIs & Pages: preview, structure SVG, PDF byte-range, reader, topics macros, and audit', { skip: SKIP_REASON }, async () => {
  const previewPaper = await getJson('/api/preview/hatakeyama-2016');
  assert.equal(previewPaper.slug, 'hatakeyama-2016');

  const previewMol = await getJson('/api/preview/molecule/LIB-A501B12F12E27B46');
  assert.equal(previewMol.id, 'LIB-A501B12F12E27B46');

  const svg = await getText('/api/molecules/LIB-A501B12F12E27B46/structure.svg');
  assert.ok(svg.includes('<svg'));

  if (fs.existsSync(path.join(ROOT_DIR,'content/raw/imports/papers/an-2025-5cz-bn.pdf'))) {
  const readerPage = await getJson('/api/reader/page?file=an-2025-5cz-bn.pdf&page=5');
  assert.equal(readerPage.page, 5);
  assert.ok(readerPage.total >= 5);

  const imgRes = await fetch(`${baseUrl}/api/reader/image?file=an-2025-5cz-bn.pdf&page=5`);
  assert.equal(imgRes.status, 200);
  assert.match(imgRes.headers.get('content-type') || '', /image\/jpeg/i);

  const rangeRes = await fetch(`${baseUrl}/assets/papers/an-2025-5cz-bn.pdf`, {
    headers: { Range: 'bytes=0-1023' }
  });
  assert.equal(rangeRes.status, 206);

  } else if (!process.env.MRTADF_PDF_FALLBACK) {
    const missing = await fetch(baseUrl+'/api/reader/page?file=an-2025-5cz-bn.pdf&page=5');
    assert.equal(missing.status,404);
  }

  const audit = await getJson('/api/article/hatakeyama-2016/audit');
  assert.ok(audit.revisionCount >= 1);

  await getText('/topics/vdabna-research-map');
  await getText('/topics/literature');
});
