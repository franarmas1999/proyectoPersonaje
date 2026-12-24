//* Crea el objeto de un mensaje. role: "user" | "model"
export function createMessage(role, text) {
  return { role, text: text.trim() };
}

//* Un texto es válido si no está vacío ni son solo espacios
export function isValidText(text) {
  return typeof text === "string" && text.trim() !== "";
}

//* Mandar hisotrial de chat
export const MAX_MESSAGES = 20;

export function toApiMessages(history) {
  const recent = history.slice(-MAX_MESSAGES);
  const firstUserIndex = recent.findIndex((m) => m.role === "user");
  if (firstUserIndex === -1) return [];

  return recent.slice(firstUserIndex).map(({ role, text }) => ({ role, text }));
}
