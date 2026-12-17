import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Logo } from "@/components/Logo";
import { VisaMark } from "@/components/checkout/VisaMark";
import {
  DEFAULT_BALANCE,
  parseBalance,
  resetBalance,
  saveBalance,
  useCouponBalance,
} from "@/lib/balance";
import {
  DEFAULT_CARD,
  cardSchema,
  resetCardDetails,
  saveCardDetails,
  useCardDetails,
} from "@/lib/card";

export const Route = createFileRoute("/titular")({
  head: () => ({
    meta: [
      { title: "Dados do cartão — Cupons de desconto" },
      { name: "description", content: "Altere o nome do titular, os números finais do cartão e o saldo de cupons." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dados do cartão — Cupons de desconto" },
      {
        property: "og:description",
        content: "Altere o nome do titular, os números finais do cartão e o saldo de cupons.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Holder,
});

const field =
  "h-12 w-full rounded-xl border border-input bg-secondary px-4 text-base text-foreground outline-hidden transition placeholder:text-muted-foreground focus-visible:border-border-strong focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive";

type Errors = { holder?: string; last4?: string; balance?: string };

function Holder() {
  const saved = useCardDetails();
  const [holder, setHolder] = useState(saved.holder);
  const [last4, setLast4] = useState(saved.last4);
  const savedBalance = useCouponBalance();
  const [balance, setBalance] = useState(String(savedBalance));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "saved" | "failed">("idle");

  // Os dados salvos só existem no navegador; sincroniza o formulário quando chegam.
  useEffect(() => {
    setHolder(saved.holder);
    setLast4(saved.last4);
  }, [saved]);

  useEffect(() => {
    setBalance(String(savedBalance));
  }, [savedBalance]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = cardSchema.safeParse({ holder, last4 });
    const nextBalance = parseBalance(balance);
    const next: Errors = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "holder" && !next.holder) next.holder = issue.message;
        if (key === "last4" && !next.last4) next.last4 = issue.message;
      }
    }
    if (nextBalance === null) next.balance = "Informe um número de 0 a 9999.";
    if (!parsed.success || nextBalance === null) {
      setErrors(next);
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus(saveCardDetails(parsed.data) && saveBalance(nextBalance) ? "saved" : "failed");
  }

  function restore() {
    resetCardDetails();
    resetBalance();
    setBalance(String(DEFAULT_BALANCE));
    setHolder(DEFAULT_CARD.holder);
    setLast4(DEFAULT_CARD.last4);
    setErrors({});
    setStatus("saved");
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-10">
      <Logo className="size-12" />
      <section className="surface-card animate-rise-in w-full max-w-md rounded-3xl p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight">Dados do cartão</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Altere o nome do titular, os números finais do cartão e o saldo de cupons.
        </p>

        <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-muted/60 p-4">
          <VisaMark />
          <div className="min-w-0">
            <p className="font-mono text-sm font-medium tracking-wider" data-testid="preview-number">
              •••• {/^\d{4}$/.test(last4) ? last4 : "••••"}
            </p>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {holder.trim() || "Nome do titular"}
            </p>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="mt-6 space-y-5">
          <div>
            <label htmlFor="holder" className="label-mono mb-2 block text-muted-foreground">
              Nome do titular
            </label>
            <input
              id="holder"
              name="holder"
              type="text"
              autoComplete="off"
              maxLength={40}
              value={holder}
              onChange={(e) => {
                setHolder(e.target.value);
                setStatus("idle");
              }}
              aria-invalid={errors.holder ? true : undefined}
              aria-describedby={errors.holder ? "holder-error" : undefined}
              className={field}
            />
            {errors.holder && (
              <p id="holder-error" className="mt-1.5 text-sm text-destructive">
                {errors.holder}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="last4" className="label-mono mb-2 block text-muted-foreground">
              Números finais
            </label>
            <input
              id="last4"
              name="last4"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="0000"
              value={last4}
              onChange={(e) => {
                setLast4(e.target.value.replace(/\D/g, "").slice(0, 4));
                setStatus("idle");
              }}
              aria-invalid={errors.last4 ? true : undefined}
              aria-describedby={errors.last4 ? "last4-error" : undefined}
              className={`${field} font-mono tracking-[0.3em]`}
            />
            {errors.last4 && (
              <p id="last4-error" className="mt-1.5 text-sm text-destructive">
                {errors.last4}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="balance" className="label-mono mb-2 block text-muted-foreground">
              Saldo de cupons
            </label>
            <input
              id="balance"
              name="balance"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="0"
              value={balance}
              onChange={(e) => {
                setBalance(e.target.value.replace(/\D/g, "").slice(0, 4));
                setStatus("idle");
              }}
              aria-invalid={errors.balance ? true : undefined}
              aria-describedby={errors.balance ? "balance-error" : undefined}
              className={`${field} font-mono`}
            />
            {errors.balance && (
              <p id="balance-error" className="mt-1.5 text-sm text-destructive">
                {errors.balance}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-gradient-primary shadow-glow flex h-14 w-full items-center justify-center gap-2.5 rounded-full font-mono text-sm font-bold tracking-[0.12em] text-primary-foreground uppercase transition hover:brightness-105 active:scale-[0.99] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Salvar alterações
          </button>

          <p role="status" className="min-h-5 text-center text-sm">
            {status === "saved" && (
              <span className="inline-flex items-center gap-1.5 text-primary">
                <Check className="size-4" aria-hidden />
                Dados atualizados.
              </span>
            )}
            {status === "failed" && (
              <span className="text-destructive">
                Não foi possível salvar neste navegador. Tente novamente.
              </span>
            )}
          </p>
        </form>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-sm">
          <Link
            to="/checkout"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Ir para o checkout
          </Link>
          <button
            type="button"
            onClick={restore}
            className="text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
          >
            Restaurar padrão
          </button>
        </div>
      </section>
    </main>
  );
}
