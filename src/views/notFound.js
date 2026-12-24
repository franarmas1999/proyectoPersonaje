//*FUNCION QUE RENDERIZA LA VISTA NOT FOUND PARA RUTAS QUE NO EXISTEN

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
