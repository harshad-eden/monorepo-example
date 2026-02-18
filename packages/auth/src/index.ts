import { demoUsers } from "@repo/domain";
import type { AuthSession, DemoUser, PortalId } from "@repo/domain";

const SESSION_KEY = "insurance-demo-session";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function createSession(user: DemoUser): AuthSession {
  return {
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    team: user.team,
    access: user.access,
    loggedInAt: new Date().toISOString(),
  };
}

function persistSession(session: AuthSession): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function findUserByEmail(email: string): DemoUser | undefined {
  return demoUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

function findUserById(userId: string): DemoUser | undefined {
  return demoUsers.find((user) => user.id === userId);
}

function isValidSession(value: unknown): value is AuthSession {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<AuthSession>;

  return (
    typeof candidate.userId === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    typeof candidate.role === "string" &&
    typeof candidate.team === "string" &&
    Array.isArray(candidate.access)
  );
}

export function login(email: string, password: string): AuthSession | null {
  const user = findUserByEmail(email.trim());
  if (!user || user.password !== password) {
    return null;
  }

  const session = createSession(user);
  persistSession(session);
  return session;
}

export function loginAsUser(userId: string): AuthSession | null {
  const user = findUserById(userId);
  if (!user) {
    return null;
  }

  const session = createSession(user);
  persistSession(session);
  return session;
}

export function getSession(): AuthSession | null {
  if (!canUseStorage()) {
    return null;
  }

  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (isValidSession(parsed)) {
      return parsed;
    }
  } catch {
    return null;
  }

  return null;
}

export function logout(): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
}

export function hasAccess(session: AuthSession, portalId: PortalId): boolean {
  return session.access.includes(portalId);
}

export function buildPortalUrl(portalUrl: string, session: AuthSession): string {
  const url = new URL(portalUrl);
  url.searchParams.set("uid", session.userId);
  return url.toString();
}

export function hydrateSessionFromUrl(search: string): AuthSession | null {
  const params = new URLSearchParams(search);
  const userId = params.get("uid");

  if (userId) {
    const session = loginAsUser(userId);
    if (session && typeof window !== "undefined") {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("uid");
      const query = cleanUrl.searchParams.toString();
      window.history.replaceState(
        {},
        "",
        `${cleanUrl.pathname}${query ? `?${query}` : ""}`,
      );
    }

    return session;
  }

  return getSession();
}

export function listDemoCredentials(): Array<{
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  accessCount: number;
}> {
  return demoUsers.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    password: user.password,
    role: user.role,
    accessCount: user.access.length,
  }));
}
