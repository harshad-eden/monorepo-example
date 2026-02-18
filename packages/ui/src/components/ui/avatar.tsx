import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

interface AvatarProps {
  initials: string;
  className?: string;
  extra?: ReactNode;
}

export function Avatar({ initials, className, extra }: AvatarProps): React.JSX.Element {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[hsl(var(--secondary))] text-xs font-semibold text-[hsl(var(--secondary-foreground))]">
        {initials}
      </div>
      {extra}
    </div>
  );
}
