import { useMemo, useState } from "react";

import { buildPortalUrl, getSession, listDemoCredentials, login, logout } from "@repo/auth";
import { portalCatalog } from "@repo/domain";
import type { AuthSession, PortalDefinition } from "@repo/domain";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  PageShell,
} from "@repo/ui";

const demoCredentials = listDemoCredentials();

function statusVariant(status: PortalDefinition["status"]):
  | "default"
  | "warning"
  | "danger" {
  if (status === "Maintenance") {
    return "warning";
  }

  if (status === "Degraded") {
    return "danger";
  }

  return "default";
}

function LoginView({
  onLogin,
}: {
  onLogin: (session: AuthSession) => void;
}): React.JSX.Element {
  const [email, setEmail] = useState(demoCredentials[0]?.email ?? "");
  const [password, setPassword] = useState(demoCredentials[0]?.password ?? "");
  const [error, setError] = useState("");

  const handleLogin = (): void => {
    const session = login(email, password);
    if (!session) {
      setError("Invalid credentials. Use one of the demo users listed below.");
      return;
    }

    setError("");
    onLogin(session);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-10">
      <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="animate-fade-in-up">
          <CardHeader>
            <Badge variant="secondary" className="w-fit">
              Insurance Control Plane
            </Badge>
            <CardTitle className="pt-1 text-3xl">Sign in to the platform console</CardTitle>
            <CardDescription>
              This is a frontend-only mock authentication flow for Turborepo and RBAC
              demonstration.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="space-y-2 text-sm font-medium">
              <span>Email</span>
              <Input
                placeholder="name@insureco.dev"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label className="space-y-2 text-sm font-medium">
              <span>Password</span>
              <Input
                type="password"
                placeholder="demo123"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>

            {error ? (
              <p className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            ) : null}

            <Button className="w-full" onClick={handleLogin}>
              Access Console
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demo Accounts</CardTitle>
            <CardDescription>
              Quick-fill a user profile to preview role-based module access.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoCredentials.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => {
                  setEmail(user.email);
                  setPassword(user.password);
                }}
                className="w-full rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.35)] px-3 py-3 text-left transition hover:bg-[hsl(var(--muted))]"
              >
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">{user.role}</p>
                <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                  {user.email} · password: {user.password} · access: {user.accessCount}
                  {" "}
                  modules
                </p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DashboardView({
  session,
  onLogout,
}: {
  session: AuthSession;
  onLogout: () => void;
}): React.JSX.Element {
  const [search, setSearch] = useState("");

  const modules = useMemo(() => {
    const query = search.trim().toLowerCase();

    return portalCatalog.filter((portal) => {
      if (!query) {
        return true;
      }

      return (
        portal.title.toLowerCase().includes(query) ||
        portal.summary.toLowerCase().includes(query) ||
        portal.category.toLowerCase().includes(query)
      );
    });
  }, [search]);

  const accessibleCount = session.access.length;

  return (
    <PageShell
      productName="Insurance Cloud"
      title="Console"
      subtitle="Edencare-style access console for insurance domain modules"
      userLabel={`${session.name} · ${session.role}`}
      onSignOut={onLogout}
      navItems={[
        {
          label: "Service Catalog",
          caption: "All available domain portals",
          active: true,
        },
        {
          label: "Access Matrix",
          caption: `${accessibleCount} granted modules`,
        },
        {
          label: "Cloud Audit",
          caption: "Mock frontend activity stream",
        },
      ]}
      headerAction={<Badge variant="outline">{session.team}</Badge>}
    >
      <Card>
        <CardHeader>
          <CardTitle>Module Discovery</CardTitle>
          <CardDescription>
            Search available portals. Open actions are enabled only for modules this user
            can access.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by module, category, or summary"
          />
          <div className="grid gap-4 xl:grid-cols-2">
            {modules.map((portal) => {
              const allowed = session.access.includes(portal.id);

              return (
                <Card key={portal.id} className="border-[hsl(var(--border))] bg-[hsl(var(--card)/0.95)]">
                  <CardHeader className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base">{portal.title}</CardTitle>
                      <Badge variant={statusVariant(portal.status)}>{portal.status}</Badge>
                    </div>
                    <CardDescription>{portal.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{portal.category}</Badge>
                      <Badge variant="outline">Owner: {portal.owner}</Badge>
                      <Badge variant={allowed ? "default" : "warning"}>
                        {allowed ? "Access Granted" : "Access Missing"}
                      </Badge>
                    </div>
                    <div>
                      {allowed ? (
                        <a
                          href={buildPortalUrl(portal.url, session)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Button size="sm">Open Portal</Button>
                        </a>
                      ) : (
                        <Button size="sm" variant="outline" disabled>
                          Request Access
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}

function App(): React.JSX.Element {
  const [session, setSession] = useState<AuthSession | null>(() => getSession());

  if (!session) {
    return <LoginView onLogin={setSession} />;
  }

  return (
    <DashboardView
      session={session}
      onLogout={() => {
        logout();
        setSession(null);
      }}
    />
  );
}

export default App;
