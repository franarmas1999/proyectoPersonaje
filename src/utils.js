// Crea el objeto de un mensaje. role: "user" | "model"
export function createMessage(role, text) {
  return { role, text: text.trim() };
}

// Un texto es válido si no está vacío ni son solo espacios
export function isValidText(text) {
  return typeof text === "string" && text.trim() !== "";
}

// Mandar hisotrial de chat
export function toApiMessages(history) {
  const firstUserIndex = history.findIndex((m) => m.role === "user");
  if (firstUserIndex === -1) return [];

  return history
    .slice(firstUserIndex)
    .map(({ role, text }) => ({ role, text }));
}
