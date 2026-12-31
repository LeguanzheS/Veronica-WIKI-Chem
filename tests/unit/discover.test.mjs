import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

import { ROOT_DIR } from '../../src/config.js';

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
      // retry until server is ready
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for server at ${baseUrl}`);
}

function loadExcludedMoleculeIds() {
  const dbPath = path.join(ROOT_DIR, 'data', 'molecules.sqlite3');
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    const rows = db
      .prepare("SELECT id FROM molecules WHERE identity_status IN ('conflict', 'invalid_structure')")
      .all();
    return new Set(rows.map((r) => r.id).filter(Boolean));
  } finally {
    db.close();
  }
}

let serverProc = null;
let baseUrl = '';
let excludedIds = new Set();

test.before(async () => {
  excludedIds = loadExcludedMoleculeIds();
  assert.ok(excludedIds.size > 0, 'Expected non-empty conflict/invalid_structure ID set from molecules.sqlite3');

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
  const text = await res.text();
  assert.ok(!text.includes('/moegirl-demo'), `Legacy /moegirl-demo leaked in ${urlPath}`);
  return JSON.parse(text);
}

async function getText(urlPath) {
  const res = await fetch(`${baseUrl}${urlPath}`);
  assert.equal(res.status, 200, `Expected HTTP 200 for ${urlPath}, got ${res.status}`);
  const text = await res.text();
  assert.ok(!text.includes('/moegirl-demo'), `Legacy /moegirl-demo leaked in ${urlPath}`);
  return text;
}

test('Discover API: /api/discover/overview returns valid stats, H1-H3 hypotheses, and conflicts', async () => {
  const data = await getJson('/api/discover/overview');
  assert.ok(data && typeof data === 'object');
  assert.ok(data.stats && data.stats.total_recipes > 0, 'overview.stats.total_recipes must be > 0');
  assert.ok(data.stats.pareto_deep_blue > 0, 'overview.stats.pareto_deep_blue must be > 0');
  assert.ok(data.stats.pareto_pure_green > 0, 'overview.stats.pareto_pure_green must be > 0');
  assert.ok(data.stats.mmp_rules >= 10, 'overview.stats.mmp_rules must be >= 10');
  assert.ok(data.stats.white_space_cells >= 5, 'overview.stats.white_space_cells must be >= 5');

  assert.ok(Array.isArray(data.hypotheses) && data.hypotheses.length === 3, 'Expected 3 hypotheses (H1-H3)');
  const ids = data.hypotheses.map((h) => h.id);
  assert.deepEqual(ids, ['H1', 'H2', 'H3']);
  for (const h of data.hypotheses) {
    assert.ok(h.title && h.target_gap && h.hypothesis, `Hypothesis ${h.id} missing core text`);
    assert.ok(Array.isArray(h.positive_evidence) && h.positive_evidence.length >= 2, `${h.id} needs positive evidence`);
    assert.ok(Array.isArray(h.negative_risks) && h.negative_risks.length >= 1, `${h.id} needs negative risks`);
    assert.ok(Array.isArray(h.next_steps) && h.next_steps.length >= 1, `${h.id} needs next steps`);
  }

  assert.ok(data.conflicts && Array.isArray(data.conflicts.spreads) && data.conflicts.spreads.length > 0);
});

test('Discover API: /api/discover/pareto returns normalized frontiers with 0 conflict/invalid_structure IDs', async () => {
  const data = await getJson('/api/discover/pareto');
  assert.ok(Array.isArray(data.points) && data.points.length >= 20, 'pareto.points must be non-empty');
  assert.ok(data.frontier && typeof data.frontier === 'object');

  const positiveGroups = [
    data.points,
    data.frontier.deep_blue || [],
    data.frontier.pure_green || [],
    data.frontier.low_rolloff || [],
    data.frontier.fast_krisc_light || [],
    data.frontier.fast_krisc_heavy || [],
    data.frontier.lifetime_jumps || []
  ];

  for (const group of positiveGroups) {
    assert.ok(group.length > 0, 'Each Pareto frontier group must be non-empty');
    for (const item of group) {
      if (item.molecule_id) {
        assert.ok(
          !excludedIds.has(item.molecule_id),
          `Excluded conflict/invalid_structure ID leaked into Pareto: ${item.molecule_id} (${item.emitter_name})`
        );
      }
      assert.ok(item.emitter_name, 'Pareto item missing emitter_name');
    }
  }

  for (const band of ['deep_blue', 'pure_green', 'low_rolloff', 'fast_krisc_light', 'lifetime_jumps']) {
    const filtered = await getJson(`/api/discover/pareto?band=${band}`);
    assert.equal(filtered.band, band);
    assert.ok(Array.isArray(filtered.points) && filtered.points.length > 0, `Empty pareto points for band=${band}`);
  }
});

test('Discover API: /api/discover/mmp returns rules & exceptions with 0 conflict/invalid_structure IDs', async () => {
  const data = await getJson('/api/discover/mmp');
  assert.ok(Array.isArray(data.rules) && data.rules.length >= 10, 'mmp.rules must contain >= 10 transformations');
  assert.ok(Array.isArray(data.exceptions) && data.exceptions.length >= 5, 'mmp.exceptions must be non-empty');

  for (const rule of data.rules) {
    assert.ok(rule.transform && rule.n_pairs >= 3, `Invalid MMP rule: ${rule.transform}`);
    for (const pair of rule.top_pairs || []) {
      for (const side of [pair.mol_a, pair.mol_b]) {
        if (side?.molecule_id) {
          assert.ok(
            !excludedIds.has(side.molecule_id),
            `Excluded conflict/invalid_structure ID leaked into MMP rule pair: ${side.molecule_id}`
          );
        }
      }
    }
  }

  for (const ex of data.exceptions) {
    assert.ok(ex.mol_a?.name && ex.mol_b?.name, 'MMP exception missing mol_a/mol_b names');
    for (const side of [ex.mol_a, ex.mol_b]) {
      if (side?.molecule_id) {
        assert.ok(
          !excludedIds.has(side.molecule_id),
          `Excluded conflict/invalid_structure ID leaked into MMP exception: ${side.molecule_id}`
        );
      }
    }
  }
});

test('Discover API: /api/discover/whitespace returns 7x4 matrix and populated gap cells', async () => {
  const data = await getJson('/api/discover/whitespace');
  assert.equal(data.families?.length, 7, 'Expected 7 core families');
  assert.equal(data.bands?.length, 4, 'Expected 4 emission bands');
  assert.equal(data.matrix?.length, 28, 'Expected 7x4 = 28 whitespace matrix cells');
  assert.ok(Array.isArray(data.top_gaps) && data.top_gaps.length >= 5, 'Expected >= 5 top_gaps');

  const populatedGap = data.top_gaps.find((g) => Array.isArray(g.sample_molecules) && g.sample_molecules.length > 0);
  assert.ok(populatedGap, 'At least one top gap cell must include sample_molecules');

  for (const cell of data.matrix) {
    for (const mol of cell.sample_molecules || []) {
      if (mol.molecule_id) {
        assert.ok(
          !excludedIds.has(mol.molecule_id),
          `Excluded conflict/invalid_structure ID leaked into whitespace matrix: ${mol.molecule_id}`
        );
      }
    }
  }
});

test('Discover SSR Page: /discover and homepage nav entry render cleanly without legacy paths', async () => {
  const homeHtml = await getText('/');
  assert.ok(homeHtml.includes('/discover'), 'Homepage must link to /discover');
  assert.ok(homeHtml.includes('科研发现台'), 'Homepage must display 科研发现台 nav/card');

  const discoverHtml = await getText('/discover');
  assert.ok(discoverHtml.includes('科研发现台'), '/discover must include 科研发现台 heading');
  assert.ok(discoverHtml.includes('data-discover-tab="pareto"'), '/discover missing pareto tab');
  assert.ok(discoverHtml.includes('data-discover-tab="mmp"'), '/discover missing mmp tab');
  assert.ok(discoverHtml.includes('data-discover-tab="whitespace"'), '/discover missing whitespace tab');
  assert.ok(discoverHtml.includes('data-discover-tab="hypotheses"'), '/discover missing hypotheses tab');
  assert.ok(discoverHtml.includes('data-reader-file='), '/discover missing Split Reader #page=N hooks');
  assert.ok(!discoverHtml.includes('[object Object]'), '/discover emitted [object Object]');
});
