import { db } from "./db";

export type Role = "OWNER" | "ADMIN" | "EDITOR" | "VIEWER";

export type User = {
  id: string;
  email: string;
  name: string;
  passwordSalt?: string;
  passwordHash?: string;
  mfaSecret?: string;
  mfaEnabled?: boolean;
};

export type Organisation = {
  id: string;
  name: string;
  slug: string;
};

export type Membership = {
  userId: string;
  organisationId: string;
  role: Role;
};

export type BrandSettings = {
  accentColor: string;
  font: string;
  tone: "professional" | "friendly" | "bold";
  includeContactForm?: boolean;
};

export type ProjectVersion = {
  id: string;
  projectId: string;
  number: number;
  files: Record<string, string>;
  prompt: string;
  summary: string;
  createdAt: string;
};

export type Project = {
  id: string;
  organisationId: string;
  name: string;
  description: string;
  tags: string[];
  folder?: string;
  isFavourite: boolean;
  isArchived: boolean;
  updatedAt: string;
  brandSettings?: BrandSettings;
  currentVersionId?: string;
  status?: "draft" | "generating" | "ready" | "published";
};

export type AuditEvent = {
  id: string;
  organisationId: string;
  actorEmail: string;
  action: string;
  target: string;
  createdAt: string;
  ip?: string;
};

export type Session = {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  mfaVerified: boolean;
};

// Helper functions
function nowIso() {
  return new Date().toISOString();
}

function createId(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
}

// Row mappers (convert SQLite rows to TypeScript types)
function mapUser(row: Record<string, unknown>): User {
  return {
    id: row.id as string,
    email: row.email as string,
    name: row.name as string,
    passwordSalt: row.password_salt as string | undefined,
    passwordHash: row.password_hash as string | undefined,
    mfaSecret: row.mfa_secret as string | undefined,
    mfaEnabled: row.mfa_enabled === 1,
  };
}

function mapSession(row: Record<string, unknown>): Session {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    createdAt: row.created_at as string,
    expiresAt: row.expires_at as string,
    mfaVerified: row.mfa_verified === 1,
  };
}

function mapOrganisation(row: Record<string, unknown>): Organisation {
  return {
    id: row.id as string,
    name: row.name as string,
    slug: row.slug as string,
  };
}

function mapMembership(row: Record<string, unknown>): Membership {
  return {
    userId: row.user_id as string,
    organisationId: row.organisation_id as string,
    role: row.role as Role,
  };
}

function mapProject(row: Record<string, unknown>): Project {
  return {
    id: row.id as string,
    organisationId: row.organisation_id as string,
    name: row.name as string,
    description: row.description as string,
    tags: JSON.parse((row.tags as string) || "[]"),
    folder: row.folder as string | undefined,
    isFavourite: row.is_favourite === 1,
    isArchived: row.is_archived === 1,
    updatedAt: row.updated_at as string,
    brandSettings: row.brand_settings
      ? JSON.parse(row.brand_settings as string)
      : undefined,
    currentVersionId: row.current_version_id as string | undefined,
    status: row.status as Project["status"],
  };
}

function mapProjectVersion(row: Record<string, unknown>): ProjectVersion {
  return {
    id: row.id as string,
    projectId: row.project_id as string,
    number: row.number as number,
    files: JSON.parse(row.files as string),
    prompt: row.prompt as string,
    summary: row.summary as string,
    createdAt: row.created_at as string,
  };
}

function mapAuditEvent(row: Record<string, unknown>): AuditEvent {
  return {
    id: row.id as string,
    organisationId: row.organisation_id as string,
    actorEmail: row.actor_email as string,
    action: row.action as string,
    target: row.target as string,
    createdAt: row.created_at as string,
    ip: row.ip as string | undefined,
  };
}

// User functions
export function getUserById(userId: string): User | null {
  const row = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as Record<string, unknown> | undefined;
  return row ? mapUser(row) : null;
}

export function getUserByEmail(email: string): User | null {
  const e = email.trim().toLowerCase();
  if (!e) return null;
  const row = db.prepare("SELECT * FROM users WHERE LOWER(email) = ?").get(e) as Record<string, unknown> | undefined;
  return row ? mapUser(row) : null;
}

export function createUser(input: {
  id?: string;
  email: string;
  name: string;
  passwordSalt?: string;
  passwordHash?: string;
}): User {
  const id = input.id || createId("user");
  db.prepare(`
    INSERT INTO users (id, email, name, password_salt, password_hash)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, input.email.trim().toLowerCase(), input.name.trim(), input.passwordSalt || null, input.passwordHash || null);

  return getUserById(id)!;
}

export function setUserMfa(input: { userId: string; enabled: boolean; secret?: string | null }): User | null {
  const user = getUserById(input.userId);
  if (!user) return null;

  db.prepare(`
    UPDATE users SET mfa_enabled = ?, mfa_secret = ? WHERE id = ?
  `).run(input.enabled ? 1 : 0, input.secret ?? null, input.userId);

  return getUserById(input.userId);
}

// Session functions
export function createSession(input: { userId: string; ttlMs: number; mfaVerified: boolean }): Session {
  const id = createId("sess");
  const createdAt = nowIso();
  const expiresAt = new Date(Date.now() + input.ttlMs).toISOString();

  db.prepare(`
    INSERT INTO sessions (id, user_id, created_at, expires_at, mfa_verified)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, input.userId, createdAt, expiresAt, input.mfaVerified ? 1 : 0);

  return { id, userId: input.userId, createdAt, expiresAt, mfaVerified: input.mfaVerified };
}

export function getSession(sessionId: string): Session | null {
  const row = db.prepare("SELECT * FROM sessions WHERE id = ?").get(sessionId) as Record<string, unknown> | undefined;
  return row ? mapSession(row) : null;
}

export function deleteSession(sessionId: string): boolean {
  const result = db.prepare("DELETE FROM sessions WHERE id = ?").run(sessionId);
  return result.changes > 0;
}

// Organisation functions
export function getOrganisation(organisationId: string): Organisation | null {
  const row = db.prepare("SELECT * FROM organisations WHERE id = ?").get(organisationId) as Record<string, unknown> | undefined;
  return row ? mapOrganisation(row) : null;
}

export function createOrganisation(input: { id?: string; name: string; slug: string }): Organisation {
  const id = input.id || createId("org");
  db.prepare(`
    INSERT INTO organisations (id, name, slug)
    VALUES (?, ?, ?)
  `).run(id, input.name, input.slug);

  return getOrganisation(id)!;
}

export function listOrgsForUser(userId: string): Organisation[] {
  const rows = db.prepare(`
    SELECT o.* FROM organisations o
    INNER JOIN memberships m ON o.id = m.organisation_id
    WHERE m.user_id = ?
  `).all(userId) as Record<string, unknown>[];

  return rows.map(mapOrganisation);
}

// Membership functions
export function getMembership(userId: string, organisationId: string): Membership | undefined {
  const row = db.prepare(`
    SELECT * FROM memberships WHERE user_id = ? AND organisation_id = ?
  `).get(userId, organisationId) as Record<string, unknown> | undefined;

  return row ? mapMembership(row) : undefined;
}

export function createMembership(input: { userId: string; organisationId: string; role: Role }): Membership {
  db.prepare(`
    INSERT INTO memberships (user_id, organisation_id, role)
    VALUES (?, ?, ?)
  `).run(input.userId, input.organisationId, input.role);

  return getMembership(input.userId, input.organisationId)!;
}

export function listMembersForOrg(organisationId: string): { user: User; role: Role }[] {
  const rows = db.prepare(`
    SELECT u.*, m.role FROM users u
    INNER JOIN memberships m ON u.id = m.user_id
    WHERE m.organisation_id = ?
    ORDER BY u.email
  `).all(organisationId) as Record<string, unknown>[];

  return rows.map((row) => ({
    user: mapUser(row),
    role: row.role as Role,
  }));
}

export function setMemberRole(input: {
  organisationId: string;
  userId: string;
  role: Role;
  actorEmail: string;
}): Membership | null {
  const membership = getMembership(input.userId, input.organisationId);
  if (!membership) return null;

  db.prepare(`
    UPDATE memberships SET role = ? WHERE user_id = ? AND organisation_id = ?
  `).run(input.role, input.userId, input.organisationId);

  // Create audit event
  db.prepare(`
    INSERT INTO audit_events (id, organisation_id, actor_email, action, target, created_at, ip)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(createId("evt"), input.organisationId, input.actorEmail, "membership.role_updated", `${input.userId}:${input.role}`, nowIso(), "127.0.0.1");

  return getMembership(input.userId, input.organisationId)!;
}

export function inviteMember(input: {
  organisationId: string;
  email: string;
  role: Role;
  actorEmail: string;
}): User | null {
  const email = input.email.trim().toLowerCase();
  if (!email) return null;

  let user = getUserByEmail(email);
  if (!user) {
    user = createUser({
      email,
      name: email.split("@")[0] ?? "New user",
    });
  }

  const existing = getMembership(user.id, input.organisationId);
  if (!existing) {
    createMembership({
      userId: user.id,
      organisationId: input.organisationId,
      role: input.role,
    });
  }

  // Create audit event
  db.prepare(`
    INSERT INTO audit_events (id, organisation_id, actor_email, action, target, created_at, ip)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(createId("evt"), input.organisationId, input.actorEmail, "membership.invited", `${email}:${input.role}`, nowIso(), "127.0.0.1");

  return user;
}

// Project functions
export function listProjects(organisationId: string): Project[] {
  const rows = db.prepare(`
    SELECT * FROM projects WHERE organisation_id = ?
    ORDER BY updated_at DESC
  `).all(organisationId) as Record<string, unknown>[];

  return rows.map(mapProject);
}

export function getProject(projectId: string): Project | undefined {
  const row = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as Record<string, unknown> | undefined;
  return row ? mapProject(row) : undefined;
}

export function getProjectForOrg(projectId: string, organisationId: string): Project | undefined {
  const row = db.prepare(`
    SELECT * FROM projects WHERE id = ? AND organisation_id = ?
  `).get(projectId, organisationId) as Record<string, unknown> | undefined;

  return row ? mapProject(row) : undefined;
}

export function createProject(input: {
  organisationId: string;
  name: string;
  description?: string;
  tags?: string[];
  actorEmail: string;
}): Project {
  const id = createId("prj");
  const now = nowIso();

  db.prepare(`
    INSERT INTO projects (id, organisation_id, name, description, tags, is_favourite, is_archived, updated_at, status)
    VALUES (?, ?, ?, ?, ?, 0, 0, ?, 'draft')
  `).run(id, input.organisationId, input.name, input.description || "", JSON.stringify(input.tags || []), now);

  // Create audit event
  db.prepare(`
    INSERT INTO audit_events (id, organisation_id, actor_email, action, target, created_at, ip)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(createId("evt"), input.organisationId, input.actorEmail, "project.created", input.name, now, "127.0.0.1");

  return getProject(id)!;
}

export function updateProjectStatus(
  projectId: string,
  status: "draft" | "generating" | "ready" | "published"
): Project | null {
  const project = getProject(projectId);
  if (!project) return null;

  db.prepare(`
    UPDATE projects SET status = ?, updated_at = ? WHERE id = ?
  `).run(status, nowIso(), projectId);

  return getProject(projectId)!;
}

export function updateProjectBrandSettings(projectId: string, brandSettings: BrandSettings): Project | null {
  const project = getProject(projectId);
  if (!project) return null;

  db.prepare(`
    UPDATE projects SET brand_settings = ?, updated_at = ? WHERE id = ?
  `).run(JSON.stringify(brandSettings), nowIso(), projectId);

  return getProject(projectId)!;
}

// Project Version functions
export function createProjectVersion(input: {
  projectId: string;
  files: Record<string, string>;
  prompt: string;
  summary: string;
}): ProjectVersion | null {
  const project = getProject(input.projectId);
  if (!project) return null;

  // Get the next version number
  const countRow = db.prepare(`
    SELECT COUNT(*) as count FROM project_versions WHERE project_id = ?
  `).get(input.projectId) as { count: number };
  const nextNumber = countRow.count + 1;

  const id = createId("ver");
  const now = nowIso();

  db.prepare(`
    INSERT INTO project_versions (id, project_id, number, files, prompt, summary, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(id, input.projectId, nextNumber, JSON.stringify(input.files), input.prompt, input.summary, now);

  // Update the project's current version and status
  db.prepare(`
    UPDATE projects SET current_version_id = ?, status = 'ready', updated_at = ? WHERE id = ?
  `).run(id, now, input.projectId);

  return getProjectVersion(id);
}

export function getProjectVersions(projectId: string): ProjectVersion[] {
  const rows = db.prepare(`
    SELECT * FROM project_versions WHERE project_id = ?
    ORDER BY number DESC
  `).all(projectId) as Record<string, unknown>[];

  return rows.map(mapProjectVersion);
}

export function getProjectVersion(versionId: string): ProjectVersion | null {
  const row = db.prepare("SELECT * FROM project_versions WHERE id = ?").get(versionId) as Record<string, unknown> | undefined;
  return row ? mapProjectVersion(row) : null;
}

export function getLatestProjectVersion(projectId: string): ProjectVersion | null {
  const row = db.prepare(`
    SELECT * FROM project_versions WHERE project_id = ?
    ORDER BY number DESC LIMIT 1
  `).get(projectId) as Record<string, unknown> | undefined;

  return row ? mapProjectVersion(row) : null;
}

// Audit Event functions
export function listAuditEvents(organisationId: string, query?: string): AuditEvent[] {
  const q = (query ?? "").trim().toLowerCase();

  if (!q) {
    const rows = db.prepare(`
      SELECT * FROM audit_events WHERE organisation_id = ?
      ORDER BY created_at DESC
    `).all(organisationId) as Record<string, unknown>[];
    return rows.map(mapAuditEvent);
  }

  const rows = db.prepare(`
    SELECT * FROM audit_events WHERE organisation_id = ?
    AND (LOWER(action) LIKE ? OR LOWER(target) LIKE ? OR LOWER(actor_email) LIKE ?)
    ORDER BY created_at DESC
  `).all(organisationId, `%${q}%`, `%${q}%`, `%${q}%`) as Record<string, unknown>[];

  return rows.map(mapAuditEvent);
}

export function createAuditEvent(input: {
  organisationId: string;
  actorEmail: string;
  action: string;
  target: string;
  ip?: string;
}): AuditEvent {
  const id = createId("evt");
  const now = nowIso();

  db.prepare(`
    INSERT INTO audit_events (id, organisation_id, actor_email, action, target, created_at, ip)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(id, input.organisationId, input.actorEmail, input.action, input.target, now, input.ip || null);

  const row = db.prepare("SELECT * FROM audit_events WHERE id = ?").get(id) as Record<string, unknown>;
  return mapAuditEvent(row);
}

// Legacy compatibility - getStoreSnapshot is no longer needed but we export helpers for registration
export { createId, nowIso };
