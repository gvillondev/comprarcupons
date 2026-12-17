import { Check } from "lucide-react";

import { useCardDetails } from "@/lib/card";

import { VisaMark } from "./VisaMark";

export function SavedCard() {
  const card = useCardDetails();
  return (
    <div
      role="radio"
      aria-checked="true"
      tabIndex={0}
      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-border-strong bg-accent/50 p-4 outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <VisaMark />
      <div className="min-w-0">
        <p className="font-mono text-sm font-medium tracking-wider text-foreground sm:text-base">
          <span className="hidden sm:inline">•••• •••• </span>•••• {card.last4}
        </p>
        <p className="mt-0.5 truncate text-sm text-muted-foreground">{card.holder}</p>
        <p className="mt-1 text-xs font-medium text-primary">Cartão selecionado</p>
      </div>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="size-4" strokeWidth={3} aria-hidden />
      </span>
    </div>
  );
}
