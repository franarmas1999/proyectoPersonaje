//*IMP FUNCIONES CON EL TXT DE RTA, Y FUNCIONES QUE VALIDAN FORMAS
import { sendMessages } from "./api.js";
import { createMessage, isValidText, toApiMessages } from "./utils.js";

//Estado (a nivel de módulo: sobrevive al cambiar de vista) ----------
const history = [
  createMessage("model", "Habla, mortal. ¿Qué deseas del Señor Tenebroso?"),
];
let isWaiting = false;

//* FUNCION QUE RENDERIZA VISTA CHAT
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

//*DIBUJAMOS MJES / BURBUJAS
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

// Estado "escribiendo..."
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

//Envío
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

//*LLAMADA, PREPARA HISTORIAL Y MANDA, MUESTRA RTA DESBL INTERFAZ
async function requestReply() {
  setWaiting(true);

  try {
    const replyText = await sendMessages(toApiMessages(history));
    const reply = createMessage("model", replyText);
    history.push(reply);
    setWaiting(false);
    appendMessage(reply);
  } catch (error) {
    setWaiting(false);
    showError(getErrorText(error));
  }
}

function getErrorText(error) {
  if (error.status === 429)
    return "Demasiadas invocaciones, mortal. Aguarda unos instantes.";
  if (error.status) return "Una fuerza oscura interfiere. Intenta de nuevo.";
  return "No se pudo completar la invocación. Revisa tu conexión e intenta de nuevo.";
}

function showError(text) {
  const container = document.querySelector("#messages");
  if (!container) return;

  const div = document.createElement("div");
  div.className = "message message--error";
  div.setAttribute("role", "alert");
  div.textContent = text;

  container.appendChild(div);
  scrollToBottom();
}
