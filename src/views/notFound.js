//*FUNCION QUE RENDERIZA LA VISTA NOT FOUND PARA RUTAS QUE NO EXISTEN

export function renderNotFound() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <section class="view view--center">
      <span class="error-code">404</span>
      <div class="divider" aria-hidden="true"><span></span></div>
      <p>Esta ruta no existe: <code id="missing-path"></code></p>
      <p>Ni siquiera el Señor Tenebroso puede encontrarla.</p>
      <a href="/home" class="btn">Volver al inicio</a>
    </section>
  `;

  // textContent: la ruta se muestra como texto, nunca se interpreta como HTML
  document.querySelector("#missing-path").textContent =
    window.location.pathname;
}
