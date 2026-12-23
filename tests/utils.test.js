import { describe, it, expect } from "vitest";
import {
  createMessage,
  isValidText,
  toApiMessages,
  MAX_MESSAGES,
} from "../src/utils.js";

describe("createMessage", () => {
  it("devuelve un objeto con role y text", () => {
    // Arrange
    const role = "user";
    const text = "Hola";
    // Act
    const result = createMessage(role, text);
    // Assert
    expect(result).toEqual({ role: "user", text: "Hola" });
  });

  it("le quita los espacios sobrantes al texto", () => {
    const result = createMessage("user", "   Hola   ");
    expect(result.text).toBe("Hola");
  });
});

describe("isValidText", () => {
  it("rechaza un texto vacío", () => {
    expect(isValidText("")).toBe(false);
  });

  it("rechaza un texto con solo espacios", () => {
    expect(isValidText("     ")).toBe(false);
  });

  it("acepta un texto normal", () => {
    expect(isValidText("Hola, Señor Tenebroso")).toBe(true);
  });

  it("rechaza valores que no son texto", () => {
    expect(isValidText(undefined)).toBe(false);
    expect(isValidText(42)).toBe(false);
  });
});

describe("toApiMessages", () => {
  it("descarta el saludo inicial del modelo", () => {
    // Arrange
    const history = [
      { role: "model", text: "Habla, mortal." },
      { role: "user", text: "Hola" },
    ];
    // Act
    const result = toApiMessages(history);
    // Assert
    expect(result).toEqual([{ role: "user", text: "Hola" }]);
  });

  it("devuelve un array vacío si no hay mensajes del usuario", () => {
    const history = [{ role: "model", text: "Habla, mortal." }];
    expect(toApiMessages(history)).toEqual([]);
  });

  it("limita el historial y siempre empieza con un mensaje del usuario", () => {
    // Arrange: 30 mensajes alternados, empezando por el modelo
    const history = Array.from({ length: 30 }, (_, i) => ({
      role: i % 2 === 0 ? "model" : "user",
      text: `mensaje ${i}`,
    }));
    // Act
    const result = toApiMessages(history);
    // Assert
    expect(result.length).toBeLessThanOrEqual(MAX_MESSAGES);
    expect(result[0].role).toBe("user");
    expect(result.at(-1).text).toBe("mensaje 29");
  });
});
