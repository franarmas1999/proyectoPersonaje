//*FUNCION QUE RENDERIZA LA VISTA HOME

export function renderHome() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="view view--hero">
      <img
        class="hero__avatar"
        src="/assets/voldemort.jpg"
        alt="Retrato de Lord Voldemort"
        width="120"
        height="120"
        onerror="this.onerror=null;this.src='/assets/emblem.svg'"
      />
      <h1>Lord Voldemort</h1>
      <div class="divider" aria-hidden="true"><span></span></div>
      <p class="view__lead">El mago tenebroso más temido de todos los tiempos.</p>
      <p>
        Antes conocido como Tom Marvolo Riddle, es el heredero de Slytherin y el
        mayor enemigo de Harry Potter. Frío, orgulloso y obsesionado con el poder,
        no tolera la insolencia... pero hoy está dispuesto a escucharte.
      </p>
      <p>Atrévete a conversar con él. Cada palabra cuenta.</p>
      <a href="/chat" class="btn">Comenzar a chatear</a>

      <ul class="traits">
        <li><strong>Frío</strong><span>No conoce la piedad ni la empatía.</span></li>
        <li><strong>Irónico</strong><span>Cada respuesta es un veneno elegante.</span></li>
        <li><strong>Teatral</strong><span>Habla como quien ya se cree eterno.</span></li>
      </ul>
    </section>
  `;
}
