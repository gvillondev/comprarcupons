import { Check, QrCode } from "lucide-react";
import { useState } from "react";

import { SavedCard } from "./SavedCard";

const optionClass =
  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-border p-4 transition peer-checked:border-border-strong peer-checked:bg-accent/50 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-80";

export function PaymentMethods({ disabled }: { disabled: boolean }) {
  const [method, setMethod] = useState<"card" | "pix">("card");

  return (
    <div role="radiogroup" aria-label="Formas de pagamento" className="space-y-3">
      <label className="relative block cursor-pointer">
        <input
          type="radio"
          name="payment-method"
          value="card"
          aria-label="Cartão de crédito"
          checked={method === "card"}
          onChange={() => setMethod("card")}
          disabled={disabled}
          className="peer sr-only"
        />
        <span className={optionClass}>
          <SavedCard selected={method === "card"} />
        </span>
      </label>
      <label className="relative block cursor-pointer">
        <input
          type="radio"
          name="payment-method"
          value="pix"
          aria-label="PIX"
          checked={method === "pix"}
          onChange={() => setMethod("pix")}
          disabled={disabled}
          className="peer sr-only"
        />
        <span className={optionClass}>
          <span className="flex h-9 w-14 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
            <QrCode className="size-6" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold sm:text-base">PIX</span>
            <span className={`mt-1 block text-xs font-medium ${method === "pix" ? "text-primary" : "text-muted-foreground"}`}>
              {method === "pix" ? "PIX selecionado" : "Pagamento via PIX"}
            </span>
          </span>
          <span className={`flex size-7 shrink-0 items-center justify-center rounded-full ${method === "pix" ? "bg-primary text-primary-foreground" : "border border-border-strong"}`}>
            {method === "pix" && <Check className="size-4" strokeWidth={3} aria-hidden />}
          </span>
        </span>
      </label>
    </div>
  );
}