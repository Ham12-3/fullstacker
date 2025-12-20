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

type Store = {
  users: User[];
  sessions: Session[];
  organisations: Organisation[];
  memberships: Membership[];
  projects: Project[];
  projectVersions: ProjectVersion[];
  auditEvents: AuditEvent[];
};

function nowIso() {
  return new Date().toISOString();
}

function createId(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
}

const initialStore: Store = {
  users: [
    {
      id: "user_demo",
      email: "demo@fullstacker.dev",
      name: "Demo User",
      passwordSalt: "G9V/6jbiRZyBv1HV8wQw8A==",
      passwordHash: "60lq8p8w4G9d75Z0e+MbpO5OC6UEIN3bIM8sSggUBTt59nrdvS3sP8KYpoD6GvTS6twCbfuf0USLeQOaIYUp5g==",
    },
    {
      id: "user_editor",
      email: "editor@client.dev",
      name: "Client Editor",
      passwordSalt: "fTfV0f5L2lXFFr8cSg9xqQ==",
      passwordHash: "wSvh+SvVIdVVp1/7C3aU2xg7JkuqgJXcQsUKbKG0TjSDZ39m+emP7U6rBmb5TqvucI0FsRGrlN2FNYapm8ApbQ==",
    },
    {
      id: "user_admin",
      email: "admin@acme.dev",
      name: "Acme Admin",
      passwordSalt: "b8KpP4wh6xjv8yepQKcLPg==",
      passwordHash: "SGbN2B4Cis0xH3F6V7dR2lIKHFPCGqQFZ0VYRAkqk5PRjQCDPF0sl1YQup8RQfC0Z7qMziH7zE3I4Z0xj7vIrw==",
    },
  ],
  sessions: [],
  organisations: [
    { id: "org_acme", name: "Acme Corp", slug: "acme" },
    { id: "org_studio", name: "Studio Partners", slug: "studio-partners" },
  ],
  memberships: [
    { userId: "user_demo", organisationId: "org_acme", role: "OWNER" },
    { userId: "user_demo", organisationId: "org_studio", role: "EDITOR" },
    { userId: "user_editor", organisationId: "org_acme", role: "EDITOR" },
    { userId: "user_admin", organisationId: "org_acme", role: "ADMIN" },
  ],
  projects: [
    {
      id: "prj_storefront",
      organisationId: "org_acme",
      name: "Storefront Revamp",
      description: "A new marketing site + checkout flow",
      tags: ["nextjs", "tailwind"],
      folder: "Client Work",
      isFavourite: true,
      isArchived: false,
      updatedAt: nowIso(),
    },
    {
      id: "prj_internal",
      organisationId: "org_acme",
      name: "Internal Dashboard",
      description: "Ops and reporting for customer success",
      tags: ["react", "charts"],
      folder: "Internal",
      isFavourite: false,
      isArchived: false,
      updatedAt: nowIso(),
    },
    {
      id: "prj_portfolio",
      organisationId: "org_studio",
      name: "Portfolio Generator",
      description: "Generate a portfolio from a prompt",
      tags: ["ai", "templates"],
      isFavourite: false,
      isArchived: false,
      updatedAt: nowIso(),
    },
  ],
  projectVersions: [],
  auditEvents: [
    {
      id: "evt_1",
      organisationId: "org_acme",
      actorEmail: "demo@fullstacker.dev",
      action: "project.created",
      target: "Storefront Revamp",
      createdAt: nowIso(),
      ip: "127.0.0.1",
    },
  ],
};

function getGlobalStore(): Store {
  const globalAny = globalThis as unknown as {
    __FULLSTACKER_STORE__?: Store;
  };
  if (!globalAny.__FULLSTACKER_STORE__) {
    globalAny.__FULLSTACKER_STORE__ = structuredClone(initialStore);
  }
  return globalAny.__FULLSTACKER_STORE__;
}

export function getStoreSnapshot(): Store {
  return getGlobalStore();
}

export function getUserById(userId: string) {
  const store = getGlobalStore();
  return store.users.find((u) => u.id === userId) ?? null;
}

export function getUserByEmail(email: string) {
  const store = getGlobalStore();
  const e = email.trim().toLowerCase();
  if (!e) return null;
  return store.users.find((u) => u.email.toLowerCase() === e) ?? null;
}

export function setUserMfa(input: { userId: string; enabled: boolean; secret?: string | null }) {
  const store = getGlobalStore();
  const user = store.users.find((u) => u.id === input.userId);
  if (!user) return null;
  user.mfaEnabled = input.enabled;
  if (input.secret !== undefined) {
    user.mfaSecret = input.secret ?? undefined;
  }
  return user;
}

export function createSession(input: { userId: string; ttlMs: number; mfaVerified: boolean }) {
  const store = getGlobalStore();
  const createdAt = nowIso();
  const expiresAt = new Date(Date.now() + input.ttlMs).toISOString();
  const session: Session = {
    id: createId("sess"),
    userId: input.userId,
    createdAt,
    expiresAt,
    mfaVerified: input.mfaVerified,
  };
  store.sessions.unshift(session);
  return session;
}

export function getSession(sessionId: string) {
  const store = getGlobalStore();
  return store.sessions.find((s) => s.id === sessionId) ?? null;
}

export function deleteSession(sessionId: string) {
  const store = getGlobalStore();
  const before = store.sessions.length;
  store.sessions = store.sessions.filter((s) => s.id !== sessionId);
  return store.sessions.length !== before;
}

export function listOrgsForUser(userId: string) {
  const store = getGlobalStore();
  const orgIds = new Set(
    store.memberships
      .filter((m) => m.userId === userId)
      .map((m) => m.organisationId),
  );
  return store.organisations.filter((o) => orgIds.has(o.id));
}

export function getMembership(userId: string, organisationId: string) {
  const store = getGlobalStore();
  return store.memberships.find(
    (m) => m.userId === userId && m.organisationId === organisationId,
  );
}

export function listProjects(organisationId: string) {
  const store = getGlobalStore();
  return store.projects
    .filter((p) => p.organisationId === organisationId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getProject(projectId: string) {
  const store = getGlobalStore();
  return store.projects.find((p) => p.id === projectId);
}

export function getProjectForOrg(projectId: string, organisationId: string) {
  const store = getGlobalStore();
  return store.projects.find((p) => p.id === projectId && p.organisationId === organisationId);
}

export function createProject(input: {
  organisationId: string;
  name: string;
  description?: string;
  tags?: string[];
  actorEmail: string;
}) {
  const store = getGlobalStore();
  const project: Project = {
    id: createId("prj"),
    organisationId: input.organisationId,
    name: input.name,
    description: input.description ?? "",
    tags: input.tags ?? [],
    isFavourite: false,
    isArchived: false,
    updatedAt: nowIso(),
  };
  store.projects.unshift(project);
  store.auditEvents.unshift({
    id: createId("evt"),
    organisationId: input.organisationId,
    actorEmail: input.actorEmail,
    action: "project.created",
    target: project.name,
    createdAt: nowIso(),
    ip: "127.0.0.1",
  });
  return project;
}

export function getOrganisation(organisationId: string) {
  const store = getGlobalStore();
  return store.organisations.find((o) => o.id === organisationId) ?? null;
}

export function listAuditEvents(organisationId: string, query?: string) {
  const store = getGlobalStore();
  const q = (query ?? "").trim().toLowerCase();
  const events = store.auditEvents.filter((e) => e.organisationId === organisationId);
  if (!q) return events;
  return events.filter(
    (e) =>
      e.action.toLowerCase().includes(q) ||
      e.target.toLowerCase().includes(q) ||
      e.actorEmail.toLowerCase().includes(q),
  );
}

export function listMembersForOrg(organisationId: string) {
  const store = getGlobalStore();
  const memberships = store.memberships.filter((m) => m.organisationId === organisationId);
  return memberships
    .map((m) => {
      const user = store.users.find((u) => u.id === m.userId);
      if (!user) return null;
      return { user, role: m.role };
    })
    .filter((m): m is { user: User; role: Role } => Boolean(m))
    .sort((a, b) => a.user.email.localeCompare(b.user.email));
}

export function setMemberRole(input: {
  organisationId: string;
  userId: string;
  role: Role;
  actorEmail: string;
}) {
  const store = getGlobalStore();
  const membership = store.memberships.find(
    (m) => m.organisationId === input.organisationId && m.userId === input.userId,
  );
  if (!membership) return null;
  membership.role = input.role;
  store.auditEvents.unshift({
    id: createId("evt"),
    organisationId: input.organisationId,
    actorEmail: input.actorEmail,
    action: "membership.role_updated",
    target: `${input.userId}:${input.role}`,
    createdAt: nowIso(),
    ip: "127.0.0.1",
  });
  return membership;
}

export function inviteMember(input: {
  organisationId: string;
  email: string;
  role: Role;
  actorEmail: string;
}) {
  const store = getGlobalStore();
  const email = input.email.trim().toLowerCase();
  if (!email) return null;

  let user = store.users.find((u) => u.email.toLowerCase() === email) ?? null;
  if (!user) {
    user = { id: createId("user"), email, name: email.split("@")[0] ?? "New user" };
    store.users.unshift(user);
  }

  const existing = store.memberships.find(
    (m) => m.organisationId === input.organisationId && m.userId === user.id,
  );
  if (!existing) {
    store.memberships.push({
      organisationId: input.organisationId,
      userId: user.id,
      role: input.role,
    });
  }

  store.auditEvents.unshift({
    id: createId("evt"),
    organisationId: input.organisationId,
    actorEmail: input.actorEmail,
    action: "membership.invited",
    target: `${email}:${input.role}`,
    createdAt: nowIso(),
    ip: "127.0.0.1",
  });

  return user;
}

export function createProjectVersion(input: {
  projectId: string;
  files: Record<string, string>;
  prompt: string;
  summary: string;
}) {
  const store = getGlobalStore();
  const project = store.projects.find((p) => p.id === input.projectId);
  if (!project) return null;

  // Get the latest version number for this project
  const existingVersions = store.projectVersions.filter(
    (v) => v.projectId === input.projectId
  );
  const nextNumber = existingVersions.length + 1;

  const version: ProjectVersion = {
    id: createId("ver"),
    projectId: input.projectId,
    number: nextNumber,
    files: input.files,
    prompt: input.prompt,
    summary: input.summary,
    createdAt: nowIso(),
  };

  store.projectVersions.unshift(version);

  // Update the project's current version and status
  project.currentVersionId = version.id;
  project.status = "ready";
  project.updatedAt = nowIso();

  return version;
}

export function getProjectVersions(projectId: string) {
  const store = getGlobalStore();
  return store.projectVersions
    .filter((v) => v.projectId === projectId)
    .sort((a, b) => b.number - a.number);
}

export function getProjectVersion(versionId: string) {
  const store = getGlobalStore();
  return store.projectVersions.find((v) => v.id === versionId) ?? null;
}

export function getLatestProjectVersion(projectId: string) {
  const store = getGlobalStore();
  const versions = store.projectVersions
    .filter((v) => v.projectId === projectId)
    .sort((a, b) => b.number - a.number);
  return versions[0] ?? null;
}

export function updateProjectStatus(
  projectId: string,
  status: "draft" | "generating" | "ready" | "published"
) {
  const store = getGlobalStore();
  const project = store.projects.find((p) => p.id === projectId);
  if (!project) return null;
  project.status = status;
  project.updatedAt = nowIso();
  return project;
}

export function updateProjectBrandSettings(
  projectId: string,
  brandSettings: BrandSettings
) {
  const store = getGlobalStore();
  const project = store.projects.find((p) => p.id === projectId);
  if (!project) return null;
  project.brandSettings = brandSettings;
  project.updatedAt = nowIso();
  return project;
}
