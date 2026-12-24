//*FUNCION QUE RENDERIZA LA VISTA ABOUT

export function renderAbout() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="view">
      <h1>Acerca del proyecto</h1>
      <div class="divider divider--left" aria-hidden="true"><span></span></div>
      <p>
        Esta aplicación es una prueba de concepto desarrollada para ComicSansCon:
        una SPA que permite chatear con un personaje ficticio usando inteligencia
        artificial (Google Gemini).
      </p>

      <article class="card">
        <h2>El personaje</h2>
        <p>
          Lord Voldemort, el antagonista principal de la saga Harry Potter.
          Responde con su personalidad: arrogante, calculador y teatral.
        </p>
      </article>

      <article class="card">
        <h2>Tecnologías</h2>
        <ul>
          <li>JavaScript vanilla y History API</li>
          <li>Google Gemini a través de una Vercel Serverless Function</li>
          <li>Vitest para los tests unitarios</li>
        </ul>
      </article>

      <p class="view__note">Proyecto educativo y fan project no oficial.</p>
      <a href="/home" class="btn">Volver al inicio</a>
    </section>
  `;
}
