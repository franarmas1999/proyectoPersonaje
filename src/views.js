//TODO: RENDER DE VISTAS HOME, ABOUT, NOTFOUND

export function renderHome() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="view">
      <h1>Lord Voldemort</h1>
      <p class="view__lead">El mago tenebroso más temido de todos los tiempos.</p>
      <p>
        Antes conocido como Tom Marvolo Riddle, es el heredero de Slytherin y el
        mayor enemigo de Harry Potter. Frío, orgulloso y obsesionado con el poder,
        no tolera la insolencia... pero hoy está dispuesto a escucharte.
      </p>
      <p>Atrévete a conversar con él. Cada palabra cuenta.</p>
      <a href="/chat" class="btn">Comenzar a chatear</a>
    </section>
  `;
}

export function renderAbout() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="view">
      <h1>Acerca del proyecto</h1>
      <p>
        Esta aplicación es una prueba de concepto desarrollada para ComicSansCon:
        una SPA que permite chatear con un personaje ficticio usando inteligencia
        artificial (Google Gemini).
      </p>
      <h2>El personaje</h2>
      <p>
        Lord Voldemort, el antagonista principal de la saga Harry Potter.
        Responde con su personalidad: arrogante, calculador y teatral.
      </p>
      <h2>Tecnologías</h2>
      <ul>
        <li>JavaScript vanilla y History API</li>
        <li>Google Gemini a través de una Vercel Serverless Function</li>
        <li>Vitest para los tests unitarios</li>
      </ul>
      <p class="view__note">Proyecto educativo y fan project no oficial.</p>
      <a href="/home" class="btn">Volver al inicio</a>
    </section>
  `;
}

export function renderNotFound() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="view">
      <h1>404</h1>
      <p>Esta ruta no existe: <code>${window.location.pathname}</code></p>
      <p>Ni siquiera el Señor Tenebroso puede encontrarla.</p>
      <a href="/home" class="btn">Volver al inicio</a>
    </section>
  `;
}
