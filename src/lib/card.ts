import { useSyncExternalStore } from "react";
import { z } from "zod";

import { SAVED_CARD } from "@/lib/pricing";

export interface CardDetails {
  holder: string;
  last4: string;
}

export const DEFAULT_CARD: CardDetails = { holder: SAVED_CARD.holder, last4: SAVED_CARD.last4 };

export const cardSchema = z.object({
  holder: z
    .string()
    .trim()
    .min(2, "Informe o nome do titular.")
    .max(40, "Use no máximo 40 caracteres.")
    .regex(/^[\p{L}][\p{L} .'-]*$/u, "Use apenas letras e espaços."),
  last4: z.string().regex(/^\d{4}$/, "Informe exatamente 4 números."),
});

const STORAGE_KEY = "card-details";
const CHANGE_EVENT = "card-details-change";

let cachedRaw: string | null | undefined;
let cachedValue: CardDetails = DEFAULT_CARD;

function read(): CardDetails {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  cachedValue = DEFAULT_CARD;
  if (raw) {
    try {
      const parsed = cardSchema.safeParse(JSON.parse(raw));
      if (parsed.success) cachedValue = parsed.data;
    } catch {
      // Valor inválido salvo: mantém o padrão.
    }
  }
  return cachedValue;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** Dados do cartão exibidos; ficam salvos apenas neste navegador. */
export function useCardDetails(): CardDetails {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_CARD);
}

export function saveCardDetails(card: CardDetails): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(card));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function resetCardDetails(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sem acesso ao armazenamento: nada a limpar.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Primeiro nome do titular, usado na saudação da tela inicial. */
export function firstName(holder: string): string {
  return holder.trim().split(/\s+/)[0] ?? "";
}
