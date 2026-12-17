import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2, Lock, Ticket } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { QuantitySelector } from "@/components/checkout/QuantitySelector";
import { Logo } from "@/components/Logo";
import { PaymentMethods } from "@/components/checkout/PaymentMethods";
import { creditCoupons } from "@/lib/balance";
import { useCardDetails } from "@/lib/card";
import {
  PRODUCT,
  calculateOrder,
  clampQuantity,
  couponLabel,
  formatBRL,
  generateOrderNumber,
} from "@/lib/pricing";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Cupons de desconto" },
      {
        name: "description",
        content:
          "Escolha a quantidade de cupons, veja os descontos progressivos e finalize a compra.",
      },
      { property: "og:title", content: "Checkout — Cupons de desconto" },
      {
        property: "og:description",
        content:
          "Escolha a quantidade de cupons, veja os descontos progressivos e finalize a compra.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

const PROCESSING_MS = 1800;

function StepTitle({ step, children }: { step: number; children: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex size-7 items-center justify-center rounded-full border border-border-strong font-mono text-xs font-bold text-primary">
        {step}
      </span>
      <h2 className="text-lg font-semibold tracking-tight">{children}</h2>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={accent ? "font-medium text-primary tabular-nums" : "font-medium tabular-nums"}>
        {value}
      </dd>
    </div>
  );
}

function Checkout() {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [processing, setProcessing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const order = calculateOrder(quantity);
  const card = useCardDetails();

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function finish() {
    if (processing) return;
    setProcessing(true);
    const pedido = generateOrderNumber();
    timer.current = setTimeout(() => {
      creditCoupons(order.quantity);
      void navigate({ to: "/confirmacao", search: { qtd: order.quantity, pedido } });
    }, PROCESSING_MS);
  }

  return (
    <div className="min-h-dvh">
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              aria-label="Voltar à tela inicial"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-border-strong hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
            <h1 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
              Finalizar pedido
            </h1>
          </div>
          <Logo />
        </div>
      </header>

      <main className="animate-rise-in mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-8">
        <div className="space-y-6">
          <section className="surface-card rounded-2xl p-5 sm:p-7" aria-labelledby="produto">
            <StepTitle step={1}>Produto</StepTitle>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border pb-6 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Ticket className="size-7" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 id="produto" className="text-lg font-semibold">
                  {PRODUCT.name}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{PRODUCT.description}</p>
              </div>
              <p className="col-span-2 text-xl font-bold tabular-nums sm:col-span-1 sm:text-right">
                {formatBRL(PRODUCT.unitPriceCents)}
                <span className="block text-xs font-normal text-muted-foreground">por cupom</span>
              </p>
            </div>
            <div className="pt-6">
              <QuantitySelector
                quantity={quantity}
                disabled={processing}
                onChange={(q) => setQuantity(clampQuantity(q))}
              />
            </div>
          </section>

          <section className="surface-card rounded-2xl p-5 sm:p-7">
            <StepTitle step={2}>Forma de pagamento</StepTitle>
            <PaymentMethods disabled={processing} />
          </section>
        </div>

        <aside className="surface-card rounded-2xl border-border-strong p-5 sm:p-7 lg:sticky lg:top-6">
          <StepTitle step={3}>Resumo do pedido</StepTitle>
          <dl className="space-y-3">
            <Row label="Produto" value={PRODUCT.name} />
            <Row label="Quantidade" value={couponLabel(order.quantity)} />
            <Row label="Preço unitário" value={formatBRL(order.unitPriceCents)} />
            <div className="border-t border-border pt-3">
              <Row label="Subtotal" value={formatBRL(order.subtotalCents)} />
            </div>
            <Row label="Desconto aplicado" value={`${order.discountPercent}%`} accent />
            <Row
              label="Economia total"
              value={order.savingsCents > 0 ? `- ${formatBRL(order.savingsCents)}` : formatBRL(0)}
              accent
            />
          </dl>

          <div className="mt-5 border-t border-border pt-5">
            <p className="label-mono text-muted-foreground">Total</p>
            <div className="mt-1 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
              <p
                key={order.totalCents}
                data-testid="total"
                className="animate-pop-in text-4xl font-bold tracking-tight tabular-nums"
              >
                {formatBRL(order.totalCents)}
              </p>
              {order.discountPercent > 0 && (
                <span className="mb-1 rounded-full bg-primary px-2.5 py-0.5 font-mono text-xs font-bold text-primary-foreground">
                  -{order.discountPercent}%
                </span>
              )}
            </div>
            {order.savingsCents > 0 && (
              <p className="mt-1 text-sm text-muted-foreground">
                <s>{formatBRL(order.subtotalCents)}</s> · no cartão Visa final {card.last4}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={finish}
            disabled={processing}
            aria-busy={processing}
            className="bg-gradient-primary shadow-glow mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-full font-mono text-sm font-bold tracking-[0.12em] text-primary-foreground uppercase transition hover:brightness-105 active:scale-[0.99] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-80"
          >
            {processing ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Processando…
              </>
            ) : (
              <>
                <Lock className="size-4" aria-hidden />
                Finalizar compra
              </>
            )}
          </button>
          <p role="status" className="mt-3 text-center text-xs text-muted-foreground">
            {processing
              ? "Processando seu pedido…"
              : "Revise seu pedido antes de finalizar."}
          </p>
        </aside>
      </main>
    </div>
  );
}
