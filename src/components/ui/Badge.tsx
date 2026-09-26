import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border-strong bg-surface px-3 py-1 text-xs font-medium text-muted transition-colors",
        className
      )}
    >
      {children}
    </span>
  );
}
