//TODO RENDER DE VISTA CHAT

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
}
