import { describe, expect, it } from "vitest";

import { calculateOrder, clampQuantity, discountPercentFor, formatBRL } from "@/lib/pricing";

describe("descontos progressivos", () => {
  it("aplica a tabela de desconto por quantidade", () => {
    const expected = [0, 2, 4, 7, 10, 12, 14, 16, 18, 20];
    expected.forEach((percent, i) => {
      expect(discountPercentFor(i + 1)).toBe(percent);
    });
  });

  it("calcula o exemplo de 5 cupons", () => {
    const order = calculateOrder(5);
    expect(formatBRL(order.subtotalCents)).toBe("R$ 149,50");
    expect(order.discountPercent).toBe(10);
    expect(formatBRL(order.savingsCents)).toBe("R$ 14,95");
    expect(formatBRL(order.totalCents)).toBe("R$ 134,55");
  });

  it("não aplica desconto para 1 cupom", () => {
    const order = calculateOrder(1);
    expect(order.savingsCents).toBe(0);
    expect(formatBRL(order.totalCents)).toBe("R$ 29,90");
  });

  it("arredonda a economia para centavos", () => {
    // 2 x 29,90 = 59,80; 2% = 1,196 -> 1,20
    const order = calculateOrder(2);
    expect(order.savingsCents).toBe(120);
    expect(order.totalCents).toBe(5860);
  });

  it("limita a quantidade entre 1 e 10", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(11)).toBe(10);
    expect(calculateOrder(25).quantity).toBe(10);
  });
});
