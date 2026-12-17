import { useEffect, useState, useSyncExternalStore } from "react";

/** Saldo com que toda conta começa. */
export const DEFAULT_BALANCE = 2;
export const MAX_BALANCE = 9999;

const STORAGE_KEY = "coupon-balance";
const CHANGE_EVENT = "coupon-balance-change";

/** Converte o texto digitado ou salvo em saldo; null quando não é um inteiro de 0 a 9999. */
export function parseBalance(raw: string): number | null {
  const text = raw.trim();
  if (!/^\d{1,4}$/.test(text)) return null;
  return Number(text);
}

/** Soma os cupons comprados ao saldo existente. */
export function addCoupons(balance: number, quantity: number): number {
  return Math.min(MAX_BALANCE, balance + quantity);
}

/** Saldo com ao menos dois dígitos, como "02". */
export function formatBalance(balance: number): string {
  return String(balance).padStart(2, "0");
}

export function readBalance(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === null ? DEFAULT_BALANCE : (parseBalance(raw) ?? DEFAULT_BALANCE);
  } catch {
    return DEFAULT_BALANCE;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** Saldo de cupons; fica salvo apenas neste navegador. */
export function useCouponBalance(): number {
  return useSyncExternalStore(subscribe, readBalance, () => DEFAULT_BALANCE);
}

/** Oculta o saldo inicial até terminar o carregamento da área pessoal. */
export function useLoadedCouponBalance(): number | null {
  const balance = useCouponBalance();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return loaded ? balance : null;
}

export function saveBalance(balance: number): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(balance));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

/** Credita no saldo os cupons de uma compra concluída. */
export function creditCoupons(quantity: number): void {
  saveBalance(addCoupons(readBalance(), quantity));
}

export function resetBalance(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sem acesso ao armazenamento: nada a limpar.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
