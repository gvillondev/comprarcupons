import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/Logo";
import { VisaMark } from "@/components/checkout/VisaMark";
import { useCardDetails } from "@/lib/card";
import {
  MAX_QUANTITY,
  MIN_QUANTITY,
  ORDER_NUMBER_PATTERN,
  PRODUCT,
  calculateOrder,
  couponLabel,
  formatBRL,
} from "@/lib/pricing";

export const Route = createFileRoute("/confirmacao")({
  validateSearch: (search: Record<string, unknown>): { qtd?: number; pedido?: string } => {
    const out: { qtd?: number; pedido?: string } = {};
    const qtd = Number(search["qtd"]);
    if (Number.isInteger(qtd)) out.qtd = qtd;
    const pedido = search["pedido"];
    if (typeof pedido === "string") out.pedido = pedido;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Compra realizada — Cupons de desconto" },
      { name: "description", content: "Confirmação do seu pedido de cupons." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Compra realizada — Cupons de desconto" },
      { property: "og:description", content: "Confirmação do seu pedido de cupons." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Confirmation,
});

const homeButton =
  "bg-gradient-primary shadow-glow inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full font-mono text-sm font-bold tracking-[0.12em] text-primary-foreground uppercase transition hover:brightness-105 active:scale-[0.99] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right font-medium tabular-nums">{children}</dd>
    </div>
  );
}

function Confirmation() {
  const { qtd, pedido } = Route.useSearch();
  const card = useCardDetails();
  const valid =
    qtd !== undefined &&
    qtd >= MIN_QUANTITY &&
    qtd <= MAX_QUANTITY &&
    pedido !== undefined &&
    ORDER_NUMBER_PATTERN.test(pedido);

  if (!valid) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4">
        <Logo className="size-12" />
        <div className="surface-card w-full max-w-md rounded-2xl p-7 text-center">
          <h1 className="text-xl font-semibold">Nenhuma compra para mostrar</h1>
          <p className="mt-2 mb-6 text-sm text-muted-foreground">
            Faça uma compra para ver a confirmação do pedido.
          </p>
          <Link to="/" className={homeButton}>
            Voltar ao início
          </Link>
        </div>
      </main>
    );
  }

  const order = calculateOrder(qtd);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-10">
      <Logo className="size-12" />
      <article className="surface-card animate-rise-in w-full max-w-xl rounded-3xl border-border-strong p-6 sm:p-9">
        <div className="flex flex-col items-center text-center">
          <span className="bg-gradient-primary shadow-glow animate-pop-in flex size-16 items-center justify-center rounded-full text-primary-foreground">
            <Check className="size-8" strokeWidth={3} aria-hidden />
          </span>
          <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            Compra realizada com sucesso!
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Pedido <span className="font-mono font-medium text-foreground">{pedido}</span>
          </p>
        </div>

        <dl className="mt-7 divide-y divide-border border-y border-border">
          <Row label="Número do pedido">
            <span className="font-mono">{pedido}</span>
          </Row>
          <Row label="Produto">{PRODUCT.name}</Row>
          <Row label="Quantidade">{couponLabel(order.quantity)}</Row>
          <Row label="Valor original">{formatBRL(order.subtotalCents)}</Row>
          <Row label="Desconto aplicado">
            <span className="text-primary">
              {order.discountPercent}%
              {order.savingsCents > 0 && ` (- ${formatBRL(order.savingsCents)})`}
            </span>
          </Row>
          <Row label="Forma de pagamento">
            <span className="inline-flex items-center gap-2.5">
              <VisaMark className="h-6 w-10 [&_svg]:h-3" />
              <span className="font-mono">•••• {card.last4}</span>
            </span>
          </Row>
        </dl>

        <div className="flex flex-wrap items-end justify-between gap-2 py-6">
          <p className="label-mono text-muted-foreground">Valor final</p>
          <p data-testid="final-total" className="text-4xl font-bold tracking-tight tabular-nums">
            {formatBRL(order.totalCents)}
          </p>
        </div>

        <p className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
          Você receberá os cupons no seu e-mail cadastrado.
        </p>

        <Link to="/" className={`${homeButton} mt-6`}>
          Voltar à área de Top Creator
        </Link>
      </article>
    </main>
  );
}
