//*IMP FUNCIONES DE ROUTER, PARA DIBUJAR VISTAS E INTERCEPTAR CLICK DE A
import { router, setupLinkInterception } from "./router.js";

//* Back/Forward: el navegador cambia la URL y nosotros dibujamos
window.addEventListener("popstate", () => router());

//* Clicks en links internos
setupLinkInterception();

//* Si entran por la raíz, normalizamos a /home (sin agregar entrada al historial)
if (window.location.pathname === "/") {
  history.replaceState(null, "", "/home");
}

//* 4. Render inicial según la URL
router();
