import { Minus, Plus, Sparkles } from "lucide-react";

import {
  DISCOUNT_TIERS,
  MAX_QUANTITY,
  MIN_QUANTITY,
  couponLabel,
  discountPercentFor,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

interface Props {
  quantity: number;
  onChange: (quantity: number) => void;
  disabled?: boolean;
}

const stepButton =
  "flex size-11 items-center justify-center rounded-full border border-input bg-secondary text-foreground transition hover:border-border-strong hover:text-primary active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35";

export function QuantitySelector({ quantity, onChange, disabled = false }: Props) {
  const percent = discountPercentFor(quantity);
  const next = DISCOUNT_TIERS.find((t) => t.quantity === quantity + 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-mono text-muted-foreground">Quantidade</p>
          <p className="mt-1 text-sm text-muted-foreground">De 1 a 10 cupons</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className={stepButton}
            aria-label="Diminuir quantidade"
            disabled={disabled || quantity <= MIN_QUANTITY}
            onClick={() => onChange(quantity - 1)}
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <output
            key={quantity}
            aria-live="polite"
            aria-label="Quantidade selecionada"
            data-testid="quantity"
            className="animate-pop-in w-12 text-center text-3xl font-bold tabular-nums"
          >
            {quantity}
          </output>
          <button
            type="button"
            className={stepButton}
            aria-label="Aumentar quantidade"
            disabled={disabled || quantity >= MAX_QUANTITY}
            onClick={() => onChange(quantity + 1)}
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div
        key={percent}
        className={cn(
          "animate-pop-in grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border p-3.5 text-sm",
          percent > 0
            ? "border-border-strong bg-accent text-accent-foreground"
            : "border-border bg-muted text-muted-foreground",
        )}
      >
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-lg",
            percent > 0 ? "bg-primary text-primary-foreground" : "bg-secondary",
          )}
        >
          <Sparkles className="size-4" aria-hidden />
        </span>
        <p className="min-w-0" data-testid="discount-message">
          {percent > 0 ? (
            <>
              <strong className="font-semibold text-foreground">
                {percent}% de desconto aplicado
              </strong>{" "}
              em {couponLabel(quantity)}.
            </>
          ) : (
            <>Leve 2 cupons ou mais e ganhe desconto progressivo.</>
          )}
          {next ? (
            <span className="block text-muted-foreground">
              Adicione mais 1 e ganhe {next.percent}% de desconto.
            </span>
          ) : (
            <span className="block text-muted-foreground">
              Você atingiu o desconto máximo.
            </span>
          )}
        </p>
      </div>

      <div>
        <p className="label-mono mb-2.5 text-muted-foreground">Descontos progressivos</p>
        <div className="grid grid-cols-5 gap-2" role="group" aria-label="Faixas de desconto">
          {DISCOUNT_TIERS.map((tier) => {
            const active = tier.quantity === quantity;
            const reached = tier.quantity < quantity;
            return (
              <button
                key={tier.quantity}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                aria-label={`${couponLabel(tier.quantity)}: ${tier.percent}% de desconto`}
                onClick={() => onChange(tier.quantity)}
                className={cn(
                  "flex flex-col items-center rounded-lg border px-1 py-2 transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none",
                  active
                    ? "bg-gradient-primary shadow-glow border-transparent text-primary-foreground"
                    : reached
                      ? "border-border-strong bg-accent/60 text-accent-foreground hover:bg-accent"
                      : "border-border bg-muted/60 text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                <span className="text-sm font-bold tabular-nums">{tier.quantity}x</span>
                <span className="font-mono text-[0.6875rem] font-medium tabular-nums">
                  {tier.percent > 0 ? `-${tier.percent}%` : "0%"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
