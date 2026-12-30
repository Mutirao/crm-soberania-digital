import { describe, expect, it } from "vitest";
import { normalizarCelular } from "./celular";

describe("normalizarCelular", () => {
  it("aceita celular com DDD, com ou sem 55 e pontuação", () => {
    expect(normalizarCelular("11 91234-5678")).toBe("+5511912345678");
    expect(normalizarCelular("(11) 91234-5678")).toBe("+5511912345678");
    expect(normalizarCelular("+55 11 91234-5678")).toBe("+5511912345678");
    expect(normalizarCelular("5511912345678")).toBe("+5511912345678");
    expect(normalizarCelular("1132345678")).toBe("+551132345678");
  });
  it("recusa o que não é celular brasileiro", () => {
    for (const v of ["", "123", "91234-5678", "+1 415 555 0100 99", "abc"]) {
      expect(normalizarCelular(v)).toBeNull();
    }
  });
});
