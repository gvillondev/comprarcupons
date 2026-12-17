import { Check } from "lucide-react";

import { useCardDetails } from "@/lib/card";

import { VisaMark } from "./VisaMark";

export function SavedCard({ selected }: { selected: boolean }) {
  const card = useCardDetails();
  return (
    <>
      <VisaMark />
      <div className="min-w-0">
        <p className="font-mono text-sm font-medium tracking-wider text-foreground sm:text-base">
          <span className="hidden sm:inline">•••• •••• </span>•••• {card.last4}
        </p>
        <p className="mt-0.5 truncate text-sm text-muted-foreground">{card.holder}</p>
        <p className={`mt-1 text-xs font-medium ${selected ? "text-primary" : "text-muted-foreground"}`}>
          {selected ? "Cartão selecionado" : "Cartão de crédito"}
        </p>
      </div>
      <span className={`flex size-7 shrink-0 items-center justify-center rounded-full ${selected ? "bg-primary text-primary-foreground" : "border border-border-strong"}`}>
        {selected && <Check className="size-4" strokeWidth={3} aria-hidden />}
      </span>
    </>
  );
}
