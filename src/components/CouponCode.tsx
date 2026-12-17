import { Check, Copy, EyeOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const HIDDEN_CODE = "••••••••";

/**
 * Cupom censurado (oito dígitos) com olho sempre desativado e botão de copiar.
 * Apenas visual: não existe código real, então nada vai para a área de transferência.
 */
export function CouponCode() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function handleCopy() {
    if (timer.current) clearTimeout(timer.current);
    setCopied(true);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative mt-6 border-t border-border pt-5">
      <p className="label-mono text-muted-foreground">Meu cupom</p>
      <div className="mt-3 flex flex-col gap-3 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="flex h-12 min-w-0 items-center justify-between gap-2 rounded-full border border-border bg-background/60 pr-1.5 pl-5">
          <span
            data-testid="coupon-code"
            aria-label="Cupom oculto"
            className="font-mono text-lg tracking-[0.3em] whitespace-nowrap text-foreground"
          >
            {HIDDEN_CODE}
          </span>
          <button
            type="button"
            disabled
            aria-label="Mostrar cupom"
            className="flex size-9 shrink-0 cursor-not-allowed items-center justify-center rounded-full text-muted-foreground opacity-60"
          >
            <EyeOff className="size-4.5" aria-hidden />
          </button>
        </div>

        <div className="relative sm:shrink-0">
          {copied && (
            <span
              data-testid="copied-popup"
              className="animate-pop-in bg-gradient-primary shadow-glow pointer-events-none absolute -top-11 right-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold tracking-[0.12em] whitespace-nowrap text-primary-foreground uppercase"
            >
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
              Copiado
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-accent px-5 font-mono text-xs font-bold tracking-[0.12em] text-primary uppercase transition hover:brightness-125 active:scale-[0.97] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Copy className="size-4" aria-hidden />
            Copiar cupom
          </button>
        </div>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Copiado" : ""}
      </span>
    </div>
  );
}
