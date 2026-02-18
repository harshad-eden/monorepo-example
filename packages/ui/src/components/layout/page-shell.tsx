import type { ReactNode } from "react";

import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

export interface ShellNavItem {
  label: string;
  caption?: string;
  active?: boolean;
}

interface PageShellProps {
  productName: string;
  title: string;
  subtitle: string;
  userLabel: string;
  navItems: ShellNavItem[];
  onSignOut?: () => void;
  children: ReactNode;
  headerAction?: ReactNode;
}

export function PageShell({
  productName,
  title,
  subtitle,
  userLabel,
  navItems,
  onSignOut,
  children,
  headerAction,
}: PageShellProps): React.JSX.Element {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[hsl(var(--muted-foreground))]">
              {productName}
            </p>
            <h1 className="mt-1 text-xl font-semibold">{title}</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.35)] px-3 py-2 text-xs font-medium text-[hsl(var(--muted-foreground))]">
              {userLabel}
            </div>
            {headerAction}
            {onSignOut ? (
              <Button variant="outline" size="sm" onClick={onSignOut}>
                Sign Out
              </Button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-6 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.92)] p-3">
          <p className="px-2 pb-2 text-xs uppercase tracking-[0.16em] text-[hsl(var(--muted-foreground))]">
            Modules
          </p>
          <div className="space-y-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "rounded-md border px-3 py-2",
                  item.active
                    ? "border-[hsl(var(--primary)/0.25)] bg-[hsl(var(--secondary)/0.45)]"
                    : "border-transparent",
                )}
              >
                <p className="text-sm font-medium">{item.label}</p>
                {item.caption ? (
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">{item.caption}</p>
                ) : null}
              </div>
            ))}
          </div>
        </aside>

        <main className="space-y-6">{children}</main>
      </div>
    </div>
  );
}
