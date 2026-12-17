import { beforeEach, describe, expect, it } from "vitest";

import {
  DEFAULT_BALANCE,
  addCoupons,
  creditCoupons,
  formatBalance,
  parseBalance,
  readBalance,
  saveBalance,
} from "@/lib/balance";
import { firstName } from "@/lib/card";

describe("saldo de cupons", () => {
  beforeEach(() => window.localStorage.clear());

  it("começa com 2 cupons disponíveis", () => {
    expect(DEFAULT_BALANCE).toBe(2);
    expect(readBalance()).toBe(2);
    expect(formatBalance(readBalance())).toBe("02");
  });

  it("soma a quantidade comprada ao saldo existente: 2 + 5 = 7", () => {
    expect(addCoupons(2, 5)).toBe(7);
    creditCoupons(5);
    expect(readBalance()).toBe(7);
  });

  it("mantém salvo o saldo editado e soma novas compras a ele", () => {
    saveBalance(10);
    creditCoupons(3);
    expect(readBalance()).toBe(13);
  });

  it("aceita apenas saldo inteiro de 0 a 9999", () => {
    expect(parseBalance("0")).toBe(0);
    expect(parseBalance(" 12 ")).toBe(12);
    expect(parseBalance("")).toBeNull();
    expect(parseBalance("-1")).toBeNull();
    expect(parseBalance("1.5")).toBeNull();
    expect(parseBalance("10000")).toBeNull();
  });

  it("cumprimenta pelo primeiro nome do titular", () => {
    expect(firstName("Gabriel F Silva")).toBe("Gabriel");
  });
});
