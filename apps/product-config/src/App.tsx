import { useState } from "react";

import { hasAccess, hydrateSessionFromUrl, logout } from "@repo/auth";
import { APP_URLS, getPortalById, getPortalDataset } from "@repo/domain";
import type { AuthSession, PortalId } from "@repo/domain";
import { AccessDenied, Badge, Button, PageShell, PortalDashboard } from "@repo/ui";

const PORTAL_ID: PortalId = "product-config";

function getInitialSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  return hydrateSessionFromUrl(window.location.search);
}

function App(): React.JSX.Element {
  const [session, setSession] = useState<AuthSession | null>(getInitialSession);
  const portal = getPortalById(PORTAL_ID);
  const data = getPortalDataset(PORTAL_ID);

  if (!session) {
    return (
      <AccessDenied
        title="Session required"
        description="Launch this portal from the Insurance Console to continue."
        actionLabel="Go to Console"
        actionHref={APP_URLS.console}
      />
    );
  }

  if (!hasAccess(session, PORTAL_ID)) {
    return (
      <AccessDenied
        title="Access denied"
        description={`Your user role does not include ${portal.title}.`}
        actionLabel="Request Access in Console"
        actionHref={APP_URLS.console}
      />
    );
  }

  return (
    <PageShell
      productName="Insurance Cloud"
      title={portal.title}
      subtitle={portal.summary}
      userLabel={`${session.name} · ${session.role}`}
      navItems={[
        {
          label: "Overview",
          caption: `${data.metrics.length} KPI cards`,
          active: true,
        },
        {
          label: "Task Queue",
          caption: `${data.tasks.length} active items`,
        },
        {
          label: "Operational Notes",
          caption: `${data.highlights.length} highlights`,
        },
      ]}
      onSignOut={() => {
        logout();
        setSession(null);
      }}
      headerAction={
        <a href={APP_URLS.console}>
          <Button size="sm" variant="secondary">
            Back to Console
          </Button>
        </a>
      }
    >
      <Badge variant="outline">Environment: Demo / Mock Data Only</Badge>
      <PortalDashboard
        metrics={data.metrics}
        highlights={data.highlights}
        tasks={data.tasks}
      />
    </PageShell>
  );
}

export default App;
