import { describe, expect, it } from "vitest";

import { cardSchema } from "@/lib/card";

describe("dados do cartão", () => {
  it("aceita nome do titular e 4 números finais", () => {
    const result = cardSchema.safeParse({ holder: "  Maria de Souza ", last4: "0421" });
    expect(result.success).toBe(true);
    expect(result.data).toEqual({ holder: "Maria de Souza", last4: "0421" });
  });

  it("exige exatamente 4 números finais", () => {
    expect(cardSchema.safeParse({ holder: "Maria", last4: "123" }).success).toBe(false);
    expect(cardSchema.safeParse({ holder: "Maria", last4: "12345" }).success).toBe(false);
    expect(cardSchema.safeParse({ holder: "Maria", last4: "12a4" }).success).toBe(false);
  });

  it("exige o nome do titular", () => {
    expect(cardSchema.safeParse({ holder: " ", last4: "1234" }).success).toBe(false);
  });
});
