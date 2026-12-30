import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import {
  ROOT_DIR,
  DATA_DIR,
  PAGE_DIR,
  REVIEW_DIR,
  READER_CACHE_DIR,
  DB_PATHS,
  MRTADF_PDF_FALLBACK,
  PYTHON_BIN,
  PORT
} from '../../src/config.js';
import { getDb, queryAll, queryOne } from '../../src/db.js';
import {
  normalizeDoi,
  canonicalArticlePath,
  rewriteLegacyLinks,
  getDirectory,
  getPaperRelations,
  getPaperMolecules,
  getMolecularOverrides,
  getViews,
  getIndexBlocks,
  getPageMarkdown,
  getPageAudit
} from '../../src/data-loader.js';

test('config resolves local paths, default port, and read-only PDF fallback', () => {
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'package.json')));
  assert.ok(fs.existsSync(DATA_DIR), 'DATA_DIR should exist');
  assert.ok(fs.existsSync(PAGE_DIR), 'PAGE_DIR should exist');
  assert.ok(fs.existsSync(REVIEW_DIR), 'REVIEW_DIR should exist');
  assert.ok(Number.isInteger(PORT) && PORT >= 1 && PORT <= 65535);
  assert.match(MRTADF_PDF_FALLBACK, /MRTADF/i);
  for (const [name, dbPath] of Object.entries(DB_PATHS)) {
    if (name === 'literature') continue;
    assert.ok(fs.existsSync(dbPath), `DB ${name} must exist at ${dbPath}`);
  }
});

test('db opens molecules and desk8 read-only, catalog has expected size', () => {
  for (const name of ['molecules', 'desk8']) {
    const db = getDb(name);
    const ro = db.prepare('PRAGMA query_only').get();
    assert.equal(ro.query_only, 1, `${name} must enforce PRAGMA query_only=1`);
    assert.throws(
      () => db.exec('CREATE TEMP TABLE _should_fail(x INT); INSERT INTO _should_fail VALUES (1);') &&
        db.exec('CREATE TABLE _should_fail_perm(x INT);'),
      /read-?only|attempt to write/i
    );
    assert.throws(() => db.exec('CREATE TABLE _should_fail_perm(x INT);'), /read-?only|attempt to write/i);
  }

  const pageCount = queryOne('desk8', 'SELECT COUNT(*) AS c FROM page').c;
  const recordCount = queryOne('desk8', 'SELECT COUNT(*) AS c FROM record').c;
  const curveCount = queryOne('desk8', 'SELECT COUNT(*) AS c FROM curve').c;
  const molCount = queryOne('molecules', 'SELECT COUNT(*) AS c FROM molecules').c;
  const litFileCount = JSON.parse(fs.readFileSync(path.join(DATA_DIR,'literature.json'),'utf8')).files.length;

  assert.equal(pageCount, 1369);
  assert.equal(recordCount, 49989);
  assert.equal(curveCount, 609);
  assert.equal(molCount, 338035);
  assert.equal(litFileCount, 1139);
});

test('rewriteLegacyLinks eliminates all /moegirl-demo and relative asset paths', () => {
  const { categoryMap } = getDirectory();
  const samples = [
    [
      '[Hatakeyama 2016](/moegirl-demo/article/hatakeyama-2016)',
      '[Hatakeyama 2016](/papers/hatakeyama-2016)'
    ],
    [
      '[ν-DABNA脉络](/moegirl-demo/article/vdabna-research-map#sec)',
      '[ν-DABNA脉络](/topics/vdabna-research-map#sec)'
    ],
    [
      '[Table 1](/moegirl-demo/raw-assets/papers/an-2025-5cz-bn.pdf#page=5)',
      '[Table 1](/assets/papers/an-2025-5cz-bn.pdf#page=5)'
    ],
    [
      '[Topic PDF](/moegirl-demo/resources/raw/imports/topics/mr-topic.pdf#page=2)',
      '[Topic PDF](/assets/topics/mr-topic.pdf#page=2)'
    ],
    [
      '[CIF](/moegirl-demo/raw-assets/molecular-sources/sample.cif)',
      '[CIF](/assets/molecular-sources/sample.cif)'
    ],
    [
      '[Reader](/moegirl-demo/research/reader?file=an-2025-5cz-bn.pdf&page=5)',
      '[Reader](/reader?file=an-2025-5cz-bn.pdf&page=5)'
    ],
    [
      '[Desk](/moegirl-demo/research?lab=desk&q=5Cz-BN)',
      '[Desk](/desk?lab=desk&q=5Cz-BN)'
    ],
    [
      '[Lit](/moegirl-demo/literature.html)',
      '[Lit](/topics/literature)'
    ],
    [
      '[Rel](../raw/imports/papers/hatakeyama-2016.pdf#page=3)',
      '[Rel](/assets/papers/hatakeyama-2016.pdf#page=3)'
    ],
    [
      '![img](../images/connectivity-comparison.png)',
      '![img](/assets/images/connectivity-comparison.png)'
    ]
  ];

  for (const [input, expected] of samples) {
    const out = rewriteLegacyLinks(input, categoryMap);
    assert.equal(out, expected);
    assert.ok(!out.includes('/moegirl-demo'), `Legacy link remained in: ${out}`);
  }

  assert.equal(canonicalArticlePath('hatakeyama-2016', categoryMap), '/papers/hatakeyama-2016');
  assert.equal(canonicalArticlePath('vdabna-research-map', categoryMap), '/topics/vdabna-research-map');
});

test('getViews rewrites every cell across all 23 views with zero /moegirl-demo', () => {
  const views = getViews();
  const keys = Object.keys(views);
  assert.equal(keys.length, 23);

  let rewrittenCount = 0;
  for (const [group, table] of Object.entries(views)) {
    const serialized = JSON.stringify(table);
    assert.ok(!serialized.includes('/moegirl-demo'), `Group ${group} still contains /moegirl-demo`);
    if (serialized.includes('/assets/papers/') || serialized.includes('/reader?')) {
      rewrittenCount += 1;
    }
  }
  assert.ok(rewrittenCount > 0, 'Expected rewritten paper asset/reader links in views.json');
});

test('normalizeDoi handles URL prefixes, doi: prefix, case, and trailing punctuation', () => {
  assert.equal(normalizeDoi('https://doi.org/10.1002/ANIE.202420489.'), '10.1002/anie.202420489');
  assert.equal(normalizeDoi('http://dx.doi.org/10.1039/d4cp02664k;'), '10.1039/d4cp02664k');
  assert.equal(normalizeDoi('doi：10.1002/adma.201505491)'), '10.1002/adma.201505491');
});

test('getPaperRelations loads all 3,491 typed edges across 7 relation kinds', () => {
  const relations = getPaperRelations();
  assert.equal(relations.length, 3491);

  const counts = {};
  for (const rel of relations) {
    assert.ok(rel.from && rel.to && rel.kind);
    counts[rel.kind] = (counts[rel.kind] || 0) + 1;
  }
  assert.deepEqual(counts, {
    citation: 2573,
    device: 314,
    method: 298,
    review: 187,
    scaffold: 64,
    data: 40,
    'same-study': 15
  });
});

test('directory, paper-molecules, molecular overrides, index blocks, and page audits load cleanly', () => {
  const dir = getDirectory();
  assert.equal(dir.entries.length, 1369);
  assert.ok(dir.byDoi.get('10.1002/anie.202420489')?.some((e) => e.slug === 'an-2025-5cz-bn'));

  const pm = getPaperMolecules();
  assert.equal(Object.keys(pm).length, 742);
  const hatMols = pm['hatakeyama-2016'];
  assert.ok(Array.isArray(hatMols) && hatMols.length >= 2);
  const ids = hatMols.map((m) => m.id || m.molecule_id);
  assert.ok(ids.includes('LIB-A501B12F12E27B46'));
  assert.ok(ids.includes('LIB-926C264D70B606CB'));

  const overrides = getMolecularOverrides();
  assert.equal(overrides.molecule_relations.length, 78);
  assert.equal(overrides.figure_mentions.length, 2);

  const blocks = getIndexBlocks();
  assert.equal(blocks.blocks.length, 3);
  assert.ok(blocks.byId.has('mr-measures'));

  const md = getPageMarkdown('hatakeyama-2016');
  assert.ok(md && md.markdown.includes('DABNA-1'));
  assert.equal(getPageMarkdown('../secret'), null);

  const audit = getPageAudit('hatakeyama-2016');
  assert.ok(audit && audit.revisionCount >= 1 && /^[0-9a-f]{64}$/i.test(audit.latestSha256 || ''));
});

test('desk8 holds exact P1 datasets: An 2025 48 records and EQE>=30 4-tier counts (18/796/28/49)', () => {
  const anCount = queryOne(
    'desk8',
    "SELECT COUNT(*) AS c FROM record r JOIN link l ON r.rid=l.rid WHERE l.slug='an-2025-5cz-bn'"
  ).c;
  assert.equal(anCount, 48);

  const rows = queryAll(
    'desk8',
    "SELECT state, COUNT(*) AS c FROM record WHERE family='最大 EQE' AND unit='%' AND num>=30 GROUP BY state"
  );
  const byState = Object.fromEntries(rows.map((r) => [r.state, r.c]));
  assert.deepEqual(byState, {
    checked: 18,
    clue: 796,
    unlocated: 28,
    reference: 49
  });
});

test('py/chem_worker.py computes formula, MW, formal charge, and 2D SVG for DABNA-1 neutral vs conflict anion', () => {
  const neutralRow = queryOne(
    'molecules',
    "SELECT id, smiles, identity_status FROM molecules WHERE id='LIB-A501B12F12E27B46'"
  );
  const conflictRow = queryOne(
    'molecules',
    "SELECT id, smiles, identity_status FROM molecules WHERE id='LIB-926C264D70B606CB'"
  );
  assert.equal(neutralRow.identity_status, 'source_figure_checked');
  assert.equal(conflictRow.identity_status, 'conflict');

  const neutralOut = JSON.parse(
    execFileSync(PYTHON_BIN, ['py/chem_worker.py', '--smiles', neutralRow.smiles], {
      cwd: ROOT_DIR,
      encoding: 'utf8'
    })
  );
  assert.equal(neutralOut.valid, true);
  assert.equal(neutralOut.formal_charge, 0);
  assert.equal(neutralOut.formula, 'C30H21BN2');
  assert.ok(neutralOut.molecular_weight > 419 && neutralOut.molecular_weight < 422);
  assert.ok(neutralOut.svg.includes('<svg') && neutralOut.svg.includes('viewBox'));

  const conflictOut = JSON.parse(
    execFileSync(PYTHON_BIN, ['py/chem_worker.py', '--smiles', conflictRow.smiles, '--no-svg'], {
      cwd: ROOT_DIR,
      encoding: 'utf8'
    })
  );
  assert.equal(conflictOut.valid, true);
  assert.equal(conflictOut.formal_charge, -1);
  assert.equal(conflictOut.formula, 'C30H20BN2-');
});

test('py/page_render.py renders page 5 of an-2025-5cz-bn.pdf strictly inside cache/reader', {skip: !fs.existsSync(path.join(ROOT_DIR, 'content/raw/imports/papers/an-2025-5cz-bn.pdf'))}, () => {
  const pdfPath = path.join(ROOT_DIR, 'content', 'raw', 'imports', 'papers', 'an-2025-5cz-bn.pdf');
  const outPath = path.join(READER_CACHE_DIR, '_unit_test', 'an-2025-5cz-bn-p5.jpg');
  fs.rmSync(path.dirname(outPath), { recursive: true, force: true });

  const rendered = JSON.parse(
    execFileSync(
      PYTHON_BIN,
      ['py/page_render.py', '--pdf', pdfPath, '--page', '5', '--out', outPath, '--dpi', '150'],
      { cwd: ROOT_DIR, encoding: 'utf8' }
    )
  );
  assert.equal(rendered.page, 5);
  assert.ok(rendered.total >= 5);
  assert.ok(fs.existsSync(outPath), 'Rendered JPEG must exist inside cache/reader');
  assert.ok(fs.statSync(outPath).size > 10000);
  assert.match(rendered.text, /5Cz-BN/i);
  assert.match(rendered.text, /735/);

  // Must refuse writing outside cache/reader
  assert.throws(() => {
    execFileSync(
      PYTHON_BIN,
      [
        'py/page_render.py',
        '--pdf',
        pdfPath,
        '--page',
        '5',
        '--out',
        path.join(ROOT_DIR, 'content', 'bad.jpg')
      ],
      { cwd: ROOT_DIR, encoding: 'utf8', stdio: 'pipe' }
    );
  });

  fs.rmSync(path.dirname(outPath), { recursive: true, force: true });
});
