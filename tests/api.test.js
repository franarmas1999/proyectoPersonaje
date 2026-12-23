import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { sendMessages } from "../src/api.js";

const messages = [{ role: "user", text: "Hola" }];

describe("sendMessages", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("devuelve el texto de la respuesta cuando el servidor responde OK", async () => {
    // Arrange: simulamos una respuesta exitosa
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: "Insolente... pero me intrigas." }),
    });
    // Act
    const result = await sendMessages(messages);
    // Assert
    expect(result).toBe("Insolente... pero me intrigas.");
  });

  it("envía un POST a /api/function con los mensajes en el body", async () => {
    // Arrange
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: "ok" }),
    });
    // Act
    await sendMessages(messages);
    // Assert
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe("/api/function");
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toEqual({ messages });
  });

  it("lanza un error con el status cuando el servidor responde con error", async () => {
    // Arrange: simulamos un 429
    fetch.mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({ error: "Demasiadas consultas" }),
    });
    // Act: capturamos el error en lugar de dejar que explote el test
    const error = await sendMessages(messages).catch((e) => e);
    // Assert
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Demasiadas consultas");
    expect(error.status).toBe(429);
  });

  it("propaga el error cuando falla la red", async () => {
    // Arrange: fetch se rechaza, como cuando no hay conexión
    fetch.mockRejectedValue(new TypeError("Failed to fetch"));
    // Act + Assert
    await expect(sendMessages(messages)).rejects.toThrow("Failed to fetch");
  });
});
