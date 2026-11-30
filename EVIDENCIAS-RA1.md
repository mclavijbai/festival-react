# Evidencias RA1 - Tarea 1: Entorno y primer cartel

Proyecto: `festival-react` (React + Vite). Todos los datos son ficticios.

> Los apartados marcados con **[COMPLETAR]** son observaciones tuyas (qué hiciste y qué viste en tu ordenador). Rellénalos con tus palabras y añade las capturas en la carpeta `evidencias/`. Borra esta nota antes de entregar.

---

## 1. Datos y botón

La tarjeta muestra artista, género y horario a partir de un objeto JavaScript definido en `App.jsx`:

```jsx
const concierto = {
  artista: '...',   // [COMPLETAR] tu artista ficticio
  genero: '...',
  horario: '...',
}
```

`App` pasa esos datos como props a `ConciertoCard`, que incluye un botón con el manejador de prueba `manejarClic`, el cual escribe un mensaje con `console.log`.

- Captura de la tarjeta: `evidencias/01-tarjeta.png` **[COMPLETAR]**
- Captura de la consola tras pulsar el botón: `evidencias/01-consola-clic.png` **[COMPLETAR]**

---

## 2. Navegador, Vite, HTML, CSS y JSX

**Qué ejecuta el navegador.** El navegador solo entiende HTML, CSS y JavaScript. No interpreta JSX ni archivos `.jsx` directamente. Recibe un `index.html` que carga un script de tipo módulo, y ese JavaScript construye la interfaz dentro del `<div id="root">`.

**Qué transforma Vite.** En desarrollo, Vite arranca un servidor local, convierte el JSX en JavaScript normal cuando el navegador pide cada archivo y envía los cambios al navegador al guardar (recarga en caliente). En `npm run build` empaqueta y minimiza el código en la carpeta `dist`, lista para publicar.

**Función de cada lenguaje.**

- **HTML**: define la estructura. Aquí aporta el esqueleto (`index.html` con el `#root`).
- **CSS**: define la presentación (colores, bordes, márgenes), en `App.css` e `index.css`.
- **JSX**: permite describir la interfaz dentro de JavaScript con una sintaxis parecida a HTML. Cada componente (`Cabecera`, `ConciertoCard`) devuelve JSX y puede contener lógica, como el manejador del botón.

**Dos ventajas.**

1. Los componentes son reutilizables: `ConciertoCard` sirve para cualquier concierto cambiando las props.
2. La recarga instantánea al guardar acelera el desarrollo y mantiene la interfaz sincronizada con los datos.

**Dos limitaciones.**

1. Necesita un entorno de compilación (Node, npm, Vite); el JSX no se puede abrir directamente en el navegador.
2. El HTML inicial está casi vacío porque el contenido se genera con JavaScript, lo que afecta, por ejemplo, a los buscadores y a la primera carga.

**[COMPLETAR]** Si quieres, añade una observación propia que confirme algo de esto (por ejemplo, lo que viste en Network al comparar `dev` y `build`).

---

## 3. Herramientas de desarrollo

Una acción registrada en cada pestaña de DevTools:

### Elements

- Acción realizada: **[COMPLETAR]** (por ejemplo, seleccionar la tarjeta o editar un texto en el DOM)
- Qué observé: **[COMPLETAR]** (por ejemplo, que el cambio es temporal y desaparece al recargar, y por qué)
- Captura: `evidencias/03-elements.png` **[COMPLETAR]**

### Console

- Acción realizada: **[COMPLETAR]** (pulsar el botón "Probar clic")
- Qué observé: **[COMPLETAR]** (el mensaje del `console.log` y su archivo y línea de origen)
- Captura: `evidencias/03-console.png` **[COMPLETAR]**

### Sources

- Acción realizada: **[COMPLETAR]** (por ejemplo, un breakpoint en el `console.log` de `ConciertoCard.jsx`)
- Qué observé: **[COMPLETAR]** (la ejecución se detiene y se pueden ver los valores de las variables)
- Captura: `evidencias/03-sources.png` **[COMPLETAR]**

### Network

- Recurso JS o CSS localizado: **[COMPLETAR]** (por ejemplo, `main.jsx` o `App.css`)
- Tipo, tamaño y qué contiene la respuesta: **[COMPLETAR]**
- Captura: `evidencias/03-network.png` **[COMPLETAR]**

---

## 4. Error de sintaxis y React Developer Tools

### Error de sintaxis

- Qué provoqué (archivo y cambio): **[COMPLETAR]**
- Mensaje en el navegador: **[COMPLETAR]**
- Mensaje en la terminal: **[COMPLETAR]**
- Cómo lo corregí: **[COMPLETAR]**
- Capturas: `evidencias/04-error.png` y `evidencias/04-corregido.png` **[COMPLETAR]**

### Prop en React Developer Tools

- Componente y prop inspeccionados: **[COMPLETAR]** (por ejemplo, `artista` en `ConciertoCard`)
- Valor que muestra la pestaña **Components**: **[COMPLETAR]**
- Dónde aparece ese valor en **Elements**: **[COMPLETAR]**
- Comparación: **[COMPLETAR]** (una prop es el dato de entrada del componente; en Elements se ve el resultado ya renderizado como HTML)
- Captura: `evidencias/04-react-devtools.png` **[COMPLETAR]**

---

## 5. Script directo, módulo externo y evento

| | Script directo | Módulo externo | Evento |
|---|---|---|---|
| Dónde está | Dentro de `<script>...</script>` en el HTML | Archivo aparte, cargado con `<script type="module" src="...">` | Atributo o manejador asociado a un elemento (`onClick`) |
| Cuándo se ejecuta | En cuanto el navegador lo lee | Al cargarse el módulo, de forma diferida | Solo cuando ocurre la interacción |
| Ámbito | Global (puede chocar con otros scripts) | Propio del módulo; usa `import` y `export` | El de la función manejadora |
| En este proyecto | No se usa | `/src/main.jsx` desde `index.html` | `onClick={manejarClic}` en `ConciertoCard.jsx` |

**Comentarios.** En JavaScript, el comentario de línea (`// ...`) llega hasta el final de la línea y el de bloque (`/* ... */`) puede ocupar varias. Ambos están en `App.jsx`, sobre el objeto `concierto`. Dentro del JSX los comentarios se escriben como `{/* ... */}`.

**[COMPLETAR]** Indica dónde has visto tú cada caso (por ejemplo, la línea del `<script type="module">` en `index.html`).

---

## Pruebas realizadas

- Cambio de artista: modifiqué `artista` en `App.jsx`, guardé y la tarjeta se actualizó sin recargar. **[COMPLETAR]** (captura opcional)
- Clic: el botón escribe el mensaje en la consola. (Ver apartado 1.)
- Arranque: `npm run dev`. **[COMPLETAR]** (puerto y resultado)
- Construcción: `npm run build`. **[COMPLETAR]** (resultado y archivos generados en `dist`)

---

## Recorrido de `index.html` hasta `App`

1. El navegador pide `index.html`, que contiene `<div id="root"></div>` y `<script type="module" src="/src/main.jsx">`.
2. Se carga `main.jsx`, que importa React y `App` y ejecuta `createRoot(document.getElementById('root')).render(<App />)`.
3. `App` devuelve `Cabecera` y `ConciertoCard`, y React inserta ese resultado dentro de `#root`.
4. `App` pasa los datos del objeto `concierto` como props a `ConciertoCard`, que los muestra.

---

## Criterios de evaluación

**[COMPLETAR]** Si lo pide tu profesor, añade aquí una línea por criterio (RA1.a–g y contraste con RA2.a–c) indicando en qué apartado de este documento lo cubres.
