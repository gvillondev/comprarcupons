import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { saveBalance, useLoadedCouponBalance } from "@/lib/balance";

describe("carregamento inicial do saldo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("oculta o saldo durante 1,5 segundo e depois revela o saldo salvo sem alterá-lo", () => {
    saveBalance(17);
    const { result } = renderHook(() => useLoadedCouponBalance());
    expect(result.current).toBeNull();
    act(() => vi.advanceTimersByTime(1499));
    expect(result.current).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(17);
    expect(window.localStorage.getItem("coupon-balance")).toBe("17");
  });

  it("revela o saldo mais atualizado ao terminar o carregamento", () => {
    saveBalance(7);
    const { result } = renderHook(() => useLoadedCouponBalance());
    act(() => {
      vi.advanceTimersByTime(1000);
      saveBalance(12);
    });
    expect(result.current).toBeNull();
    act(() => vi.advanceTimersByTime(500));
    expect(result.current).toBe(12);
    act(() => saveBalance(13));
    expect(result.current).toBe(13);
  });

  it("só mostra o saldo padrão após o carregamento quando não existe saldo salvo", () => {
    const { result } = renderHook(() => useLoadedCouponBalance());
    expect(result.current).toBeNull();
    act(() => vi.advanceTimersByTime(1500));
    expect(result.current).toBe(2);
    expect(window.localStorage.getItem("coupon-balance")).toBeNull();
  });
});
