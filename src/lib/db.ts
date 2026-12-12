type LocalDatabase = {
  exec: (sql: string) => void;
  prepare: (sql: string) => {
    all: (...params: unknown[]) => unknown[];
    run: (...params: unknown[]) => { changes: number | bigint };
  };
};
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

// Turso Cloud SQLite Configuration (set in Vercel environment variables)
const TURSO_URL = process.env.TURSO_DATABASE_URL;
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN;

// Local fallback SQLite
const DB_DIR = process.env.VERCEL ? os.tmpdir() : path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'pensa.db');

let _localDb: LocalDatabase | null = null;
let _schemaInitialized = false;
let _initPromise: Promise<void> | null = null;

function getLocalDb(): LocalDatabase {
  if (_localDb) return _localDb;

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  try {
    const nodeSqlite = eval('require')('node:sqlite');
    _localDb = new nodeSqlite.DatabaseSync(DB_PATH) as LocalDatabase;
  } catch {
    const BetterSqlite3 = eval('require')('better-sqlite3');
    _localDb = new BetterSqlite3(DB_PATH) as LocalDatabase;
  }

  _localDb.exec('PRAGMA foreign_keys = ON;');
  return _localDb;
}

// Convert arbitrary JS values into Turso HTTP pipeline format
function toTursoArg(val: any): { type: string; value?: string } {
  if (val === null || val === undefined) {
    return { type: 'null' };
  }
  if (typeof val === 'number') {
    if (Number.isInteger(val)) {
      return { type: 'integer', value: String(val) };
    }
    return { type: 'float', value: String(val) };
  }
  if (typeof val === 'bigint') {
    return { type: 'integer', value: String(val) };
  }
  if (typeof val === 'boolean') {
    return { type: 'integer', value: val ? '1' : '0' };
  }
  return { type: 'text', value: String(val) };
}

// Parse Turso row response into JS object
function parseTursoRow(cols: { name: string }[], row: any[]): Record<string, any> {
  const obj: Record<string, any> = {};
  for (let i = 0; i < cols.length; i++) {
    const colName = cols[i].name;
    const cell = row[i];
    if (!cell || cell.type === 'null') {
      obj[colName] = null;
    } else if (cell.type === 'integer') {
      obj[colName] = Number(cell.value);
    } else if (cell.type === 'float') {
      obj[colName] = Number(cell.value);
    } else {
      obj[colName] = cell.value;
    }
  }
  return obj;
}

// Execute query against Turso Cloud via HTTP Pipeline
async function executeTurso(sql: string, params: any[] = []): Promise<{ rows: any[]; changes: number }> {
  if (!TURSO_URL || !TURSO_TOKEN) {
    throw new Error('Turso credentials missing');
  }

  const host = TURSO_URL.replace(/^libsql:\/\//, 'https://').replace(/^http:\/\//, 'https://').replace(/\/$/, '');
  const endpoint = host.endsWith('/v2/pipeline') ? host : `${host}/v2/pipeline`;

  const body = {
    requests: [
      {
        type: 'execute',
        stmt: {
          sql,
          args: params.map(toTursoArg),
        },
      },
      { type: 'close' },
    ],
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TURSO_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Turso HTTP Error (${res.status}): ${errText}`);
  }

  const json = await res.json();
  const firstResult = json.results?.[0];

  if (!firstResult || firstResult.type === 'error') {
    throw new Error(`Turso query error: ${firstResult?.error?.message || 'Unknown error'}`);
  }

  const resultData = firstResult.response?.result;
  if (!resultData) {
    return { rows: [], changes: 0 };
  }

  const cols = resultData.cols || [];
  const rows = (resultData.rows || []).map((row: any[]) => parseTursoRow(cols, row));
  const changes = resultData.affected_row_count || 0;

  return { rows, changes };
}

// Canonical identity normalizers for strict one-submission-per-person enforcement
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  return digits.length >= 9 ? digits.slice(-9) : digits;
}

export function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

// Check if we are using Turso
export function isUsingTurso(): boolean {
  return Boolean(TURSO_URL && TURSO_TOKEN);
}

// Unified Database API
export async function query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  await ensureInitialized();

  if (isUsingTurso()) {
    const res = await executeTurso(sql, params);
    return res.rows as T[];
  }

  const db = getLocalDb();
  const stmt = db.prepare(sql);
  return stmt.all(...params) as T[];
}

export async function get<T = any>(sql: string, params: any[] = []): Promise<T | undefined> {
  const rows = await query<T>(sql, params);
  return rows[0];
}

export async function run(sql: string, params: any[] = []): Promise<{ changes: number }> {
  await ensureInitialized();

  if (isUsingTurso()) {
    const res = await executeTurso(sql, params);
    return { changes: res.changes };
  }

  const db = getLocalDb();
  const stmt = db.prepare(sql);
  const info = stmt.run(...params);
  return { changes: Number(info.changes) };
}

export async function exec(sql: string): Promise<void> {
  if (isUsingTurso()) {
    await executeTurso(sql);
    return;
  }
  const db = getLocalDb();
  db.exec(sql);
}

// Ensure database tables exist
export async function ensureInitialized(): Promise<void> {
  if (_schemaInitialized) return;
  if (_initPromise) return _initPromise;

  _initPromise = _runInit().catch((err) => {
    _schemaInitialized = false;
    _initPromise = null;
    throw err;
  });
  return _initPromise;
}

async function _runInit(): Promise<void> {

  const createTablesSql = `
    CREATE TABLE IF NOT EXISTS family_units (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      leader_name TEXT NOT NULL,
      leader_phone TEXT NOT NULL,
      meeting_info TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      dob TEXT NOT NULL,
      programme TEXT NOT NULL,
      year_level TEXT NOT NULL,
      hostel TEXT NOT NULL,
      room_number TEXT NOT NULL DEFAULT '',
      is_cop_minister_child TEXT NOT NULL DEFAULT 'No',
      membership_status TEXT NOT NULL,
      officership_status TEXT NOT NULL DEFAULT 'None',
      home_location TEXT NOT NULL DEFAULT '',
      department TEXT NOT NULL,
      phone_normalized TEXT NOT NULL DEFAULT '',
      name_normalized TEXT NOT NULL DEFAULT '',
      family_unit_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (family_unit_id) REFERENCES family_units(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS executives (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `;

  if (isUsingTurso()) {
    // Split statements for Turso
    const statements = [
      `CREATE TABLE IF NOT EXISTS family_units (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        leader_name TEXT NOT NULL,
        leader_phone TEXT NOT NULL,
        meeting_info TEXT,
        created_at TEXT NOT NULL
      );`,
      `CREATE TABLE IF NOT EXISTS members (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL DEFAULT '',
        dob TEXT NOT NULL,
        programme TEXT NOT NULL,
        year_level TEXT NOT NULL,
        hostel TEXT NOT NULL,
        room_number TEXT NOT NULL DEFAULT '',
        is_cop_minister_child TEXT NOT NULL DEFAULT 'No',
        membership_status TEXT NOT NULL,
        officership_status TEXT NOT NULL DEFAULT 'None',
        home_location TEXT NOT NULL DEFAULT '',
        department TEXT NOT NULL,
        phone_normalized TEXT NOT NULL DEFAULT '',
        name_normalized TEXT NOT NULL DEFAULT '',
        family_unit_id TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (family_unit_id) REFERENCES family_units(id) ON DELETE SET NULL
      );`,
      `CREATE TABLE IF NOT EXISTS executives (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL,
        created_at TEXT NOT NULL
      );`,
    ];

    for (const stmt of statements) {
      await executeTurso(stmt);
    }
  } else {
    const db = getLocalDb();
    db.exec(createTablesSql);
  }

  // Idempotent schema migrations for existing Turso/SQLite databases
  const columnMigrations = [
    "ALTER TABLE members ADD COLUMN room_number TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE members ADD COLUMN is_cop_minister_child TEXT NOT NULL DEFAULT 'No'",
    "ALTER TABLE members ADD COLUMN officership_status TEXT NOT NULL DEFAULT 'None'",
    "ALTER TABLE members ADD COLUMN phone_normalized TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE members ADD COLUMN name_normalized TEXT NOT NULL DEFAULT ''",
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_members_phone_unique ON members(phone_normalized) WHERE phone_normalized != ''",
    "CREATE INDEX IF NOT EXISTS idx_members_name_norm ON members(name_normalized)",
  ];
  for (const migrationSql of columnMigrations) {
    try {
      if (isUsingTurso()) {
        await executeTurso(migrationSql);
      } else {
        getLocalDb().exec(migrationSql);
      }
    } catch {
      // Column or index already exists
    }
  }

  _schemaInitialized = true;
  await seedInitialData();
}

// Seed initial admin and default family units if not already present
async function seedInitialData(): Promise<void> {
  // Remove legacy public demo executive account if still present
  await run("DELETE FROM executives WHERE id = 'exec_admin' OR password LIKE 'e9a34bc81f729d30:%'");

  const execEmail = (process.env.EXEC_ADMIN_EMAIL || 'secretariat@pensa-umat.org').trim().toLowerCase();
  const execPasswordHash =
    process.env.EXEC_ADMIN_PASSWORD_HASH ||
    '273ed6040e9a91508ff9f770ac82b702:9d432eb8268fc2dd93871329bb8cfa35fdee22fa9dee9c18edc3a39942b6a47746417f6fa551e8d781bcdc7b144f4b5cbea30f90c9273eb2848d16612cf4ce01';

  await run(
    `INSERT OR IGNORE INTO executives (id, name, email, password, role, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    ['exec_secretariat', 'PENSA Secretariat', execEmail, execPasswordHash, 'Administrator', new Date().toISOString()]
  );

  const fu1 = 'fu_kt_hall';
  const fu2 = 'fu_chamber_gold';
  const fu3 = 'fu_off_campus';

  await run(
    `INSERT OR IGNORE INTO family_units (id, name, leader_name, leader_phone, meeting_info, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    [fu1, 'KT Hall Family Unit', 'PENSA Secretariat', '', 'Sundays 4:30 PM @ KT Hall Common Room', new Date().toISOString()]
  );
  await run(
    `INSERT OR IGNORE INTO family_units (id, name, leader_name, leader_phone, meeting_info, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    [fu2, 'Chamber & Gold Refinery Cell', 'PENSA Secretariat', '', 'Sundays 5:00 PM @ Chamber Forecourt', new Date().toISOString()]
  );
  await run(
    `INSERT OR IGNORE INTO family_units (id, name, leader_name, leader_phone, meeting_info, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
    [fu3, 'Tarkwa Banso & Off-Campus Cell', 'PENSA Secretariat', '', 'Sundays 4:00 PM @ Grace Hostel Lounge', new Date().toISOString()]
  );
}
