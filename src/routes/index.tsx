import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cupons de desconto — Fazer uma compra" },
      {
        name: "description",
        content: "Compre cupons exclusivos com descontos progressivos.",
      },
      { property: "og:title", content: "Cupons de desconto — Fazer uma compra" },
      {
        property: "og:description",
        content: "Compre cupons exclusivos com descontos progressivos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-10 px-6">
      <h1 className="sr-only">Cupons de desconto</h1>
      <Logo className="animate-rise-in size-20" />
      <Link
        to="/checkout"
        className="bg-gradient-primary shadow-glow group animate-rise-in inline-flex h-16 items-center gap-5 rounded-full pr-3 pl-8 text-primary-foreground transition hover:brightness-105 active:scale-[0.98] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <span className="font-mono text-sm font-bold tracking-[0.14em] uppercase">
          Fazer uma compra
        </span>
        <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/15 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </Link>
    </main>
  );
}
