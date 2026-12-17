import { FlaskConical } from "lucide-react";

import { cn } from "@/lib/utils";

export function SimulationBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-accent px-3 py-1 text-accent-foreground",
        className,
      )}
    >
      <FlaskConical className="size-3" aria-hidden />
      Compra simulada
    </span>
  );
}
