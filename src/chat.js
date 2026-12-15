import { createMessage, isValidText } from "./utils.js";

// ---------- Estado (a nivel de módulo: sobrevive al cambiar de vista) ----------
const history = [
  createMessage("model", "Habla, mortal. ¿Qué deseas del Señor Tenebroso?"),
];
let isWaiting = false;

// Respuestas falsas, solo para probar la interfaz (después las reemplaza Gemini)
const FAKE_REPLIES = [
  "Insolente... pero me intrigas. Continúa.",
  "¿Crees que puedes interrogarme? Qué audacia.",
  "Interesante. Pocos se atreven a hablarme así.",
];

function getFakeReply() {
  const index = Math.floor(Math.random() * FAKE_REPLIES.length);
  return FAKE_REPLIES[index];
}

// ---------- Vista ----------
export function renderChat() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="chat">
      <div class="messages" id="messages" aria-live="polite"></div>

      <form class="chat-form" id="chat-form">
        <label for="chat-input" class="visually-hidden">Escribe tu mensaje</label>
        <input id="chat-input" type="text" placeholder="Dirígete al Señor Tenebroso..." autocomplete="off" required>
        <button type="submit">Enviar</button>
      </form>
    </section>
  `;

  // El DOM es nuevo: volvemos a dibujar el historial y enganchamos el listener
  history.forEach(appendMessage);
  if (isWaiting) setWaiting(true); // si volvió mientras esperaba, restauramos el estado
  document.querySelector("#chat-form").addEventListener("submit", handleSubmit);
}

// ---------- Dibujo de mensajes ----------
function appendMessage(message) {
  const container = document.querySelector("#messages");
  if (!container) return; // el usuario puede estar en otra vista

  const div = document.createElement("div");
  const kind = message.role === "user" ? "user" : "character";
  div.className = `message message--${kind}`;
  div.textContent = message.text; // textContent: nunca interpreta HTML

  container.appendChild(div);
  scrollToBottom();
}

function scrollToBottom() {
  const container = document.querySelector("#messages");
  if (container) container.scrollTop = container.scrollHeight;
}

// ---------- Estado "escribiendo..." ----------
function showTyping() {
  const container = document.querySelector("#messages");
  if (!container || document.querySelector("#typing")) return;

  const div = document.createElement("div");
  div.id = "typing";
  div.className = "message message--character message--typing";
  div.innerHTML = `Voldemort está escribiendo<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>`;

  container.appendChild(div);
  scrollToBottom();
}

function hideTyping() {
  document.querySelector("#typing")?.remove();
}

function setWaiting(value) {
  isWaiting = value;

  const button = document.querySelector("#chat-form button");
  if (button) button.disabled = value;

  if (value) showTyping();
  else hideTyping();
}

// ---------- Envío ----------
function handleSubmit(event) {
  event.preventDefault();
  if (isWaiting) return;

  const input = document.querySelector("#chat-input");
  if (!isValidText(input.value)) return;

  const userMessage = createMessage("user", input.value);
  history.push(userMessage);
  appendMessage(userMessage);
  input.value = "";

  requestReply();
}

function requestReply() {
  setWaiting(true);

  // Simula la demora de la IA
  setTimeout(() => {
    const reply = createMessage("model", getFakeReply());
    history.push(reply); // se guarda siempre, aunque el usuario esté en otra vista
    setWaiting(false); // saca el "escribiendo..." antes de agregar la respuesta
    appendMessage(reply);
  }, 1500);
}
