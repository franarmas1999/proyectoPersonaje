// Crea el objeto de un mensaje. role: "user" | "model"
export function createMessage(role, text) {
  return { role, text: text.trim() };
}

// Un texto es válido si no está vacío ni son solo espacios
export function isValidText(text) {
  return typeof text === "string" && text.trim() !== "";
}
