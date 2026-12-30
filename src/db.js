import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { DB_PATHS } from './config.js';

/** @type {Map<string, DatabaseSync>} */
const connections = new Map();

/**
 * Resolve a logical database name ('molecules' | 'literature' | 'desk8') to a read-only DatabaseSync singleton.
 * @param {'molecules' | 'literature' | 'desk8'} name
 * @returns {DatabaseSync}
 */
export function getDb(name) {
  if (!Object.hasOwn(DB_PATHS, name)) {
    throw new Error(`Unknown database key: ${name}`);
  }
  const existing = connections.get(name);
  if (existing) {
    return existing;
  }
  const dbPath = DB_PATHS[name];
  if (!fs.existsSync(dbPath)) {
    throw new Error(`SQLite database not found: ${dbPath}`);
  }
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    db.exec('PRAGMA query_only = ON;');
  } catch {
    // SQLITE_OPEN_READONLY already enforces read-only mode.
  }
  connections.set(name, db);
  return db;
}

/**
 * Execute a SELECT query returning all rows.
 * @param {'molecules' | 'literature' | 'desk8'} dbName
 * @param {string} sql
 * @param {...any} params
 * @returns {Array<Record<string, any>>}
 */
export function queryAll(dbName, sql, ...params) {
  const db = getDb(dbName);
  return db.prepare(sql).all(...params);
}

/**
 * Execute a SELECT query returning the first row or null.
 * @param {'molecules' | 'literature' | 'desk8'} dbName
 * @param {string} sql
 * @param {...any} params
 * @returns {Record<string, any> | null}
 */
export function queryOne(dbName, sql, ...params) {
  const db = getDb(dbName);
  const row = db.prepare(sql).get(...params);
  return row ?? null;
}

/**
 * Run a callback with the read-only DatabaseSync instance.
 * @template T
 * @param {'molecules' | 'literature' | 'desk8'} dbName
 * @param {(db: DatabaseSync) => T} fn
 * @returns {T}
 */
export function withDb(dbName, fn) {
  return fn(getDb(dbName));
}

/**
 * Close all cached read-only database connections.
 */
export function closeAllDbs() {
  for (const [name, db] of connections.entries()) {
    try {
      db.close();
    } catch {
      // Ignore errors during shutdown.
    }
    connections.delete(name);
  }
}

let shutdownHooksAttached = false;
export function attachShutdownHooks() {
  if (shutdownHooksAttached) return;
  shutdownHooksAttached = true;
  process.once('exit', closeAllDbs);
}

attachShutdownHooks();
