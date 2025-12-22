import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

// Ensure data directory exists
const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Database file path
const dbPath = path.join(dataDir, "promptsite.db");

// Create database connection (singleton pattern for Next.js)
function getDatabase(): Database.Database {
  const globalAny = globalThis as unknown as {
    __SQLITE_DB__?: Database.Database;
  };

  if (!globalAny.__SQLITE_DB__) {
    globalAny.__SQLITE_DB__ = new Database(dbPath);
    globalAny.__SQLITE_DB__.pragma("journal_mode = WAL");
    globalAny.__SQLITE_DB__.pragma("foreign_keys = ON");
    initializeSchema(globalAny.__SQLITE_DB__);
  }

  return globalAny.__SQLITE_DB__;
}

// Initialize database schema
function initializeSchema(db: Database.Database) {
  db.exec(`
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_salt TEXT,
      password_hash TEXT,
      mfa_secret TEXT,
      mfa_enabled INTEGER DEFAULT 0
    );

    -- Sessions table
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      mfa_verified INTEGER DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- Organisations table
    CREATE TABLE IF NOT EXISTS organisations (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL
    );

    -- Memberships table
    CREATE TABLE IF NOT EXISTS memberships (
      user_id TEXT NOT NULL,
      organisation_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('OWNER', 'ADMIN', 'EDITOR', 'VIEWER')),
      PRIMARY KEY (user_id, organisation_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (organisation_id) REFERENCES organisations(id) ON DELETE CASCADE
    );

    -- Projects table
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      organisation_id TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      tags TEXT DEFAULT '[]',
      folder TEXT,
      is_favourite INTEGER DEFAULT 0,
      is_archived INTEGER DEFAULT 0,
      updated_at TEXT NOT NULL,
      brand_settings TEXT,
      current_version_id TEXT,
      status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'generating', 'ready', 'published')),
      FOREIGN KEY (organisation_id) REFERENCES organisations(id) ON DELETE CASCADE
    );

    -- Project Versions table
    CREATE TABLE IF NOT EXISTS project_versions (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      number INTEGER NOT NULL,
      files TEXT NOT NULL,
      prompt TEXT NOT NULL,
      summary TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );

    -- Audit Events table
    CREATE TABLE IF NOT EXISTS audit_events (
      id TEXT PRIMARY KEY,
      organisation_id TEXT NOT NULL,
      actor_email TEXT NOT NULL,
      action TEXT NOT NULL,
      target TEXT NOT NULL,
      created_at TEXT NOT NULL,
      ip TEXT,
      FOREIGN KEY (organisation_id) REFERENCES organisations(id) ON DELETE CASCADE
    );

    -- Create indexes for better performance
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_memberships_user_id ON memberships(user_id);
    CREATE INDEX IF NOT EXISTS idx_memberships_org_id ON memberships(organisation_id);
    CREATE INDEX IF NOT EXISTS idx_projects_org_id ON projects(organisation_id);
    CREATE INDEX IF NOT EXISTS idx_project_versions_project_id ON project_versions(project_id);
    CREATE INDEX IF NOT EXISTS idx_audit_events_org_id ON audit_events(organisation_id);
  `);
}

export const db = getDatabase();
export { dbPath };
