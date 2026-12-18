//*IMPORTAMOS FUNCIONES QUE RENDERIZAN LAS VISTAS
import { renderChat } from "./chat.js";
import { renderAbout } from "./views/about.js";
import { renderHome } from "./views/home.js";
import { renderNotFound } from "./views/notFound.js";

//* TABLA DE RUTAS: pathname -> función que dibuja la vista
const routes = {
  "/home": renderHome,
  "/chat": renderChat,
  "/about": renderAbout,
};

//* Lee la URL actual y dibuja la vista que corresponde
export function router() {
  const path = window.location.pathname;
  const render = routes[path] || renderNotFound;
  render();
}

//* Navegación programática: cambia la URL y dibuja (pushState NO dispara popstate)
export function navigateTo(path) {
  if (window.location.pathname === path) return; // ya estamos ahí: evita entradas duplicadas en el historial
  history.pushState(null, "", path);
  router(); //llamamos a router para que dibuje la vista nueva
}

//* Intercepta clicks en links internos sin romper el comportamiento nativo
export function setupLinkInterception() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");
    if (!href) return;

    const isModified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const isNewTab = link.target === "_blank";
    const isExternal = link.origin !== window.location.origin;

    if (isModified || isNewTab || isExternal) return;
    if (!href.startsWith("/")) return; // solo rutas internas absolutas

    event.preventDefault();
    navigateTo(href);
  });
}
