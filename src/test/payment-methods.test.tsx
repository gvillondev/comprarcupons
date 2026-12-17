import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PaymentMethods } from "@/components/checkout/PaymentMethods";

afterEach(cleanup);

describe("opções visuais de pagamento", () => {
  it("permite alternar entre cartão e PIX, mantendo só uma opção selecionada", () => {
    render(<PaymentMethods disabled={false} />);
    const card = screen.getByRole("radio", { name: "Cartão de crédito" });
    const pix = screen.getByRole("radio", { name: /^PIX$/ });
    expect(card).toBeChecked();
    expect(pix).not.toBeChecked();

    fireEvent.click(pix);
    expect(pix).toBeChecked();
    expect(card).not.toBeChecked();

    fireEvent.click(card);
    expect(card).toBeChecked();
    expect(pix).not.toBeChecked();
  });
});