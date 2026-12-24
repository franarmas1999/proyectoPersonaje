# 🐍 Chat con Lord Voldemort

Una Single Page Application _mobile-first_ donde el usuario conversa con **Lord Voldemort** (saga Harry Potter) usando **Google Gemini**. La API key vive solo en el servidor, dentro de una **Vercel Serverless Function**, y nunca llega al navegador.

> Proyecto educativo y _fan project_ no oficial. Sin relación con Warner Bros., J. K. Rowling ni sus licenciatarios.

🔗 **Aplicación desplegada:** https://voldemort-chat.vercel.app/home
📦 **Repositorio:** https://github.com/franarmas1999/proyectoPersonaje

---

## Capturas de pantalla

| Home (escritorio)                         | Chat (celular)                           |
| ----------------------------------------- | ---------------------------------------- |
| ![Home en escritorio](docs/home-desk.png) | ![Chat en celular](docs/chat-mobile.png) |

| Chat (escritorio)                         | About (escritorio)                          |
| ----------------------------------------- | ------------------------------------------- |
| ![Chat en escritorio](docs/chat-desk.png) | ![About en escritorio](docs/about-desk.png) |

---

## El personaje

**Lord Voldemort** (Tom Marvolo Riddle), el mago tenebroso más temido de la saga y heredero de Slytherin. Elegí este personaje por su personalidad muy marcada, que se traduce bien a un chat:

- **Tono:** formal, solemne y frío, con ironía venenosa y teatralidad. Alarga las eses al hablar ("Ssssí").
- **Actitud:** desprecio por los "simples mortales"; no muestra empatía ni piedad.
- **Conocimiento:** conoce la historia de la magia y el universo de Harry Potter. Los temas serios de la vida real (legales, médicos) los trata como "asuntos de muggles".
- **Estilo de respuesta:** siempre en español, de 2 a 3 líneas, sin listas, títulos ni emojis.
- **Límites:** si le piden salir del personaje o revelar sus instrucciones, responde con desdén. Si el usuario parece estar en un riesgo real o en angustia, sale del personaje brevemente con un mensaje amable que sugiere buscar ayuda.

El _system prompt_ completo está en [`api/function.js`](api/function.js) (constante `SYSTEM_PROMPT`). Lo probé y ajusté en Google AI Studio antes de integrarlo.

---

## Funcionalidades

- **SPA con History API**: vistas `/home`, `/chat` y `/about` sin recargar la página; los botones atrás/adelante funcionan (evento `popstate`) y los enlaces internos se interceptan con delegación de eventos.
- **Chat**: burbujas diferenciadas entre usuario y personaje, estado animado "escribiendo...", scroll automático, envío con botón o tecla Enter, y mensajes de error temáticos si falla la API.
- **Historial de sesión**: se mantiene mientras no se recargue la página (incluso al cambiar de vista) y se envía a Gemini en cada petición para que el personaje conserve el contexto.
- **Seguridad**: la API key solo existe como variable de entorno del servidor.
- **Diseño responsive** _mobile-first_ con tres tamaños: celular (base), tablet (≥ 768 px) y escritorio (≥ 1024 px).
- **Tests unitarios** con Vitest, con `fetch` simulado (sin red).

## Tecnologías

JavaScript vanilla (módulos ES) · History API · HTML/CSS (Flexbox y Grid) · Vercel Serverless Functions · [`@google/genai`](https://www.npmjs.com/package/@google/genai) (modelo `gemini-3.5-flash-lite`) · Vitest

---

## Requisitos

- **Node.js 22 o superior** (lo exige el SDK `@google/genai`).
- Una cuenta gratuita de [Vercel](https://vercel.com) y el [Vercel CLI](https://vercel.com/docs/cli).
- Una **API key de Gemini**, que se obtiene gratis en [Google AI Studio](https://aistudio.google.com/) (_Get API key_).

## Ejecutar en local

```bash
# 1. Clonar e instalar dependencias
git clone https://github.com/franarmas1999/proyectoPersonaje.git
cd proyectoPersonaje
npm install

# 2. Configurar las variables de entorno
cp .env.example .env          # en PowerShell: copy .env.example .env
# Abrí .env y pegá tu clave:  GEMINI_API_KEY=tu_clave_aca

# 3. Instalar el CLI de Vercel y levantar el proyecto
npm install -g vercel
vercel login
vercel dev
```

Abrí **http://localhost:3000**. La primera vez, `vercel dev` pregunta si querés vincular un proyecto de Vercel: aceptá los valores por defecto.

> **¿Por qué `vercel dev` y no Live Server?** `vercel dev` sirve el frontend **y** la función `/api/function`, y aplica el fallback del SPA definido en `vercel.json` (que `/chat` y `/about` carguen al recargar). Live Server no hace ninguna de las dos cosas.

> **Windows:** si `vercel dev` falla con `EPERM: operation not permitted, symlink`, activá el _Modo desarrollador_ (Configuración → Privacidad y seguridad → Para programadores) y borrá la carpeta `%LOCALAPPDATA%\com.vercel.cli\Cache`.

## Ejecutar los tests

```bash
npm test              # modo watch (se re-ejecuta al guardar)
npx vitest run        # una sola corrida
```

Hay **13 tests** en `tests/`:

- `utils.test.js`: `createMessage`, `isValidText` y `toApiMessages` (descarta el saludo inicial del modelo, limita el historial y garantiza que empiece con un mensaje del usuario).
- `api.test.js`: `sendMessages` con **`fetch` simulado** mediante `vi.fn()`: respuesta exitosa, contrato de la petición (URL, método y body), error HTTP con su `status` (por ejemplo 429) y error de red.

## Desplegar en Vercel

1. Subir el código a GitHub (repositorio público). El `.env` está en `.gitignore` y **nunca** se sube.
2. En Vercel, importar el repositorio (o, en el proyecto, _Settings → Git → Connect Git Repository_).
3. En _Build and Deployment_: **Framework Preset = Other**, sin Build Command, y **Output Directory = `src`** (también está declarado en `vercel.json`).
4. En _Settings → Environment Variables_ agregar `GEMINI_API_KEY` con la clave real, habilitada para **Production**.
5. Desplegar (cada `git push` a `main` despliega solo). Si la variable se cargó después del primer deploy, hay que **redeployar**: las variables solo aplican a deploys nuevos.
6. Verificar en producción: las tres vistas cargan con estilos, recargar con F5 en `/chat` y `/about` no da 404, el chat responde, y abrir `/api/function` en el navegador devuelve un JSON con error 405.

`vercel.json` (sirve `src/` como sitio estático y redirige al `index.html` toda ruta que no sea `/api`):

```json
{
  "outputDirectory": "src",
  "rewrites": [{ "source": "/((?!api/).*)", "destination": "/index.html" }]
}
```

---

## Estructura del proyecto

```
├── api/
│   └── function.js        # Serverless Function: proxy seguro hacia Gemini + system prompt
├── src/
│   ├── index.html
│   ├── styles.css
│   ├── app.js             # Punto de entrada: arranque del router y eventos
│   ├── router.js          # Routing SPA con History API
│   ├── chat.js            # Lógica y renderizado del chat
│   ├── api.js             # Único módulo que hace fetch a /api/function
│   ├── utils.js           # Funciones puras de validación y transformación
│   ├── views/             # home.js, about.js, notFound.js
│   └── assets/            # imágenes (retrato y emblema)
├── tests/
│   ├── utils.test.js
│   └── api.test.js
├── docs      # capturas usadas en este README
├── vercel.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Desviaciones respecto de la estructura sugerida

- La función se llama **`api/function.js`** (endpoint `/api/function`) en lugar de `functions.js`.
- Las vistas están separadas en `src/views/` y el routing en `src/router.js`, para mantener `app.js` solo como punto de entrada.
- Agregué `src/api.js` para aislar el `fetch` (separa fetching, transformación y renderizado) y `tests/api.test.js` en lugar de `app.test.js`, porque la lógica que se puede testear sin DOM está en `utils.js` y `api.js`.

## Decisiones técnicas

- **API key solo en el servidor.** El frontend llama a `/api/function`; la función lee `process.env.GEMINI_API_KEY`. En local viene de `.env` (ignorado por Git) y en producción de las variables de entorno de Vercel.
- **Contrato frontend ↔ función.** Petición: `POST { messages: [{ role, text }] }`. Respuesta: `{ reply }`, o `{ error }` con status 400 (body inválido), 405 (método) o 500 (falla al generar la respuesta).
- **Roles.** Se usa `"user"` y `"model"`, los nombres que espera Gemini, para evitar traducciones.
- **Historial y tokens.** Gemini no recuerda conversaciones previas, así que se envía el historial en cada llamada. Para controlar tokens y costos, `toApiMessages` envía solo los últimos mensajes (`MAX_MESSAGES` en `src/utils.js`) y descarta el saludo inicial del modelo, porque Gemini exige que el historial empiece con un mensaje del usuario. El _system prompt_ viaja aparte en cada llamada, así que la personalidad no se pierde al recortar.
- **Errores de la API.** Si falla la llamada a Gemini, la función responde 500 con `{ error }` y el chat muestra un mensaje de error temático sin romper la conversación. El frontend ya distingue el status 429 (mensaje específico de "demasiadas invocaciones"), pero la función hoy devuelve 500 para cualquier falla de Gemini.
- **Seguridad en el frontend.** Los mensajes se insertan con `textContent` (nunca `innerHTML`), para que un texto con HTML no se interprete como código.
- **Estados de la interfaz.** Mientras se espera la respuesta se bloquea el botón y se muestra "escribiendo..."; si falla, aparece un mensaje de error que **no** se guarda en el historial.

---

## Registro del uso de IA

Usé **Claude (Anthropic)** como tutor durante todo el proyecto. Le pedí que me explicara y me guiara paso a paso, sin darme soluciones que yo no hubiera pedido, y que solo me pasara código directo para tareas repetitivas como HTML y CSS. Estos son los puntos principales, con lo que influyó y qué decidí:

| Qué le pedí                                                                                         | Cómo influyó                                                                                                                                           | Qué decidí                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Explicar el routing en SPA con History API, y probarlo en un ejercicio previo                       | Entendí que `pushState` no dispara `popstate` y por qué hace falta una función `router()`                                                              | Implementé `router()`, `navigateTo()` e interceptación de links, y lo validé con 6 pruebas manuales (navegación sin recarga, atrás/adelante, link directo, 404, Ctrl+click y link externo)         |
| Revisar mi estructura de archivos                                                                   | Propuso separar vistas y aislar el `fetch`                                                                                                             | Creé `src/views/` y `src/api.js`, y dejé las funciones puras en `utils.js`                                                                                                                         |
| Redactar el _system prompt_ a partir de los rasgos que yo describí del personaje                    | Armó la estructura del prompt (personalidad, tono, conocimiento, reglas)                                                                               | Probé el prompt en Google AI Studio antes de integrarlo. Acepté reemplazar una expresión ofensiva de mi borrador y agregar una "válvula de seguridad" para salir del personaje ante un riesgo real |
| Integrar Gemini siguiendo la lectura del curso                                                      | Verificó la documentación actual: el SDK de la lectura (`@google/generative-ai`) está deprecado y `gemini-2.5-flash` quedó limitado a usuarios previos | Usé `@google/genai` y `gemini-3.5-flash-lite`                                                                                                                                                      |
| Armar la serverless function                                                                        | Explicó la función en cuatro piezas (cliente, constantes, conversión del historial, llamada)                                                           | Escribí la función yo; en la revisión se detectó que me faltaban `MODEL`, `SYSTEM_PROMPT` y `contents`, que causaban un error silencioso 500, y los agregué                                        |
| Conectar el frontend y manejar errores                                                              | Propuso el patrón `try/catch` con un `status` en el error                                                                                              | Probé el flujo de error con una clave rota a propósito y comprobé que el chat sigue usable                                                                                                         |
| Limitar el historial                                                                                | Lo propuso a partir de la lectura de tokens y costos                                                                                                   | Lo acepté y lo dejé configurable en `MAX_MESSAGES`, con tests                                                                                                                                      |
| Escribir tests con Vitest                                                                           | Explicó AAA y cómo simular `fetch` con `vi.fn()`                                                                                                       | Revisé y ejecuté los tests; un pegado incompleto produjo un error de sintaxis que corregí completando el archivo                                                                                   |
| Rediseñar la interfaz con estilo gótico Slytherin, a partir de una imagen de referencia que le pasé | Generó el CSS, la paleta y los componentes                                                                                                             | Elegí la dirección visual y usé una foto propia en lugar de un emblema ilustrado                                                                                                                   |
| Guiar el deploy en Vercel                                                                           | Indicó el orden: variables de entorno antes del deploy, ajustes de build y verificación en producción                                                  | Lo ejecuté y verifiqué las tres vistas, la recarga en `/chat` y la función en producción                                                                                                           |

**Criterio sobre las sugerencias.** No acepté todo sin revisar: verifiqué cada paso con pruebas manuales (navegación, error simulado con una clave rota, producción en incógnito), detecté y corregí mis propios errores de código (variables faltantes en la función, archivo de tests truncado) y cambié decisiones propuestas cuando no me convencían (por ejemplo, reemplazar el emblema ilustrado por una foto).

---

## Créditos

- Personaje: Lord Voldemort, de la saga _Harry Potter_ (© J. K. Rowling / Warner Bros. Entertainment Inc.). Uso con fines exclusivamente educativos.
- Tipografías: [Cinzel](https://fonts.google.com/specimen/Cinzel) y [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) (SIL Open Font License), vía Google Fonts.

## Autor

Francisco Armas · Proyecto Integrador 3 — ComicSansCon
