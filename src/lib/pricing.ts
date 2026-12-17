export const PRODUCT = {
  name: "Cupons de desconto",
  description: "Cupons exclusivos para uso em nosso site oficial.",
  unitPriceCents: 2990,
} as const;

export const SAVED_CARD = {
  brand: "Visa",
  last4: "8536",
  holder: "Gabriel F Silva",
} as const;

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 10;

/** Desconto (%) por quantidade de cupons, de 1 a 10. */
export const DISCOUNT_TIERS: readonly { quantity: number; percent: number }[] = [
  { quantity: 1, percent: 0 },
  { quantity: 2, percent: 2 },
  { quantity: 3, percent: 4 },
  { quantity: 4, percent: 7 },
  { quantity: 5, percent: 10 },
  { quantity: 6, percent: 12 },
  { quantity: 7, percent: 14 },
  { quantity: 8, percent: 16 },
  { quantity: 9, percent: 18 },
  { quantity: 10, percent: 20 },
];

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.trunc(value)));
}

export function discountPercentFor(quantity: number): number {
  const q = clampQuantity(quantity);
  return DISCOUNT_TIERS.find((t) => t.quantity === q)?.percent ?? 0;
}

export interface OrderTotals {
  quantity: number;
  unitPriceCents: number;
  subtotalCents: number;
  discountPercent: number;
  savingsCents: number;
  totalCents: number;
}

/** Todos os valores em centavos para evitar erros de ponto flutuante. */
export function calculateOrder(quantity: number): OrderTotals {
  const q = clampQuantity(quantity);
  const discountPercent = discountPercentFor(q);
  const subtotalCents = q * PRODUCT.unitPriceCents;
  const savingsCents = Math.round((subtotalCents * discountPercent) / 100);
  return {
    quantity: q,
    unitPriceCents: PRODUCT.unitPriceCents,
    subtotalCents,
    discountPercent,
    savingsCents,
    totalCents: subtotalCents - savingsCents,
  };
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatBRL(cents: number): string {
  // Normaliza o espaço não separável para facilitar leitura e testes.
  return brl.format(cents / 100).replace(/\u00a0/g, " ");
}

export function couponLabel(quantity: number): string {
  return quantity === 1 ? "1 cupom" : `${quantity} cupons`;
}

export function generateOrderNumber(): string {
  const digits = Math.floor(Math.random() * 1_000_000_000)
    .toString()
    .padStart(9, "0");
  return `PED-${digits.slice(0, 3)}-${digits.slice(3)}`;
}

export const ORDER_NUMBER_PATTERN = /^PED-\d{3}-\d{6}$/;
