//*FUNCION QUE RENDERIZA LA VISTA HOME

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
