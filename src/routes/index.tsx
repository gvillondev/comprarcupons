import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, LoaderCircle, Ticket } from "lucide-react";

import { CouponCode } from "@/components/CouponCode";
import { Logo } from "@/components/Logo";
import { formatBalance, useLoadedCouponBalance } from "@/lib/balance";
import { firstName, useCardDetails } from "@/lib/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Minha área — Cupons de desconto" },
      {
        name: "description",
        content: "Sua área de Top Creator: veja seu saldo de cupons e compre mais.",
      },
      { property: "og:title", content: "Minha área — Cupons de desconto" },
      {
        property: "og:description",
        content: "Sua área de Top Creator: veja seu saldo de cupons e compre mais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const card = useCardDetails();
  const balance = useLoadedCouponBalance();

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="animate-rise-in w-full max-w-md">
        <header>
          <Logo className="size-12" />
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Olá, <span className="text-primary">{firstName(card.holder)}</span>!
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            Seja bem-vindo à sua área de Top Creator.
          </p>
        </header>

        <section
          aria-labelledby="saldo"
          className="surface-card relative mt-8 overflow-clip rounded-3xl border-border-strong p-7 sm:p-9"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative flex items-center justify-between gap-4">
            <h2 id="saldo" className="label-mono text-muted-foreground">
              Meu saldo de cupons
            </h2>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
              <Ticket className="size-5" aria-hidden />
            </span>
          </div>
          {balance === null ? (
            <div
              role="status"
              aria-label="Carregando saldo"
              className="relative mt-4 flex h-24 items-center text-primary"
            >
              <LoaderCircle className="size-12 animate-spin" aria-hidden />
            </div>
          ) : (
            <p
              key={balance}
              data-testid="balance"
              className="animate-pop-in relative mt-4 font-mono text-8xl leading-none font-bold tracking-tight text-primary tabular-nums"
            >
              {formatBalance(balance)}
            </p>
          )}
          <p className="relative mt-3 text-sm text-muted-foreground">
            {balance === 1 ? "Cupom disponível" : "Cupons disponíveis"}
          </p>
          <CouponCode />
        </section>

        <Link
          to="/checkout"
          className="bg-gradient-primary shadow-glow group mt-6 flex h-16 w-full items-center justify-between gap-5 rounded-full pr-3 pl-8 text-primary-foreground transition hover:brightness-105 active:scale-[0.98] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <span className="font-mono text-sm font-bold tracking-[0.14em] uppercase">
            Comprar mais cupons
          </span>
          <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/15 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </Link>
      </div>
    </main>
  );
}
