# festival-react

Cartel y agenda de un festival ficticio, desarrollado con React y Vite. La tarea RA2 incorpora filtros, ordenación y validación de horarios.

## Requisitos y ejecución

- Node.js (versión LTS) y npm
- `npm install`
- `npm run dev`

Abre la dirección que indique la terminal (normalmente http://localhost:5173/).

## Construcción

    npm run build
    npm run preview

## Pruebas

    npm test
    npm run lint

## Estructura

- `src/App.jsx`: filtros y formulario de agenda con estado React.
- `src/data/conciertos.js`: datos ficticios del cartel.
- `src/utils/agenda.js`: funciones para mostrar horas, calcular duraciones y validar solapamientos.
- `src/Cabecera.jsx`: componente de cabecera.
- `EVIDENCIAS-RA1.md`: evidencias y guía de la tarea anterior.
- `EVIDENCIAS-RA2.md`: comprobaciones y espacio para evidencias de esta tarea.

## RA2 - JavaScript, filtros y reglas de agenda

### JavaScript básico

- `const` declara una referencia que no se reasigna; `let` permite reasignar y ambos tienen ámbito de bloque. `var` permite reasignar y tiene ámbito de función, por lo que puede resultar menos predecible dentro de bloques.
- Los datos del cartel son objetos con propiedades numéricas (`id`, `inicio`, `fin`) y de texto (`artista`, `genero`). `null` representa una ausencia intencionada; `undefined` suele indicar un valor que aún no se ha asignado o no existe.
- Se usan operadores aritméticos (`-`, `%`), de comparación (`===`, `<`), lógicos (`&&`, `||`) y de propagación (`...`). Los filtros se combinan en cadena; la condición de género usa `||` para aceptar todos los géneros cuando no hay selección.
- El operador ternario elige entre singular y plural según el contador. `minutosTotales` recorre la agenda con `for...of`; un bucle clásico con incremento sería `for (let i = 0; i < conciertos.length; i++)`.
- En `App.jsx` hay manejadores con parámetros que actualizan el estado como acción y no necesitan devolver un valor útil. En JavaScript `//` comenta una línea y `/* ... */` puede abarcar varias.

### Filtros, agenda y verificación

El filtro de artista ignora mayúsculas y espacios al principio/final. Se combina con el género; el cartel se ordena por hora de inicio sobre una copia para no modificar los datos originales. El contador se calcula desde los resultados filtrados.

Los botones añaden y quitan conciertos mediante nuevas matrices. También se puede añadir por ID con el formulario. La regla rechaza IDs repetidos y horarios solapados; los conciertos consecutivos sin minutos compartidos son compatibles. Las horas y duraciones se calculan desde minutos desde medianoche.

Comprobaciones esperadas con los datos incluidos:

| Comprobación | Resultado |
|---|---|
| Conciertos 1 y 2 | Incompatibles: sus horarios se solapan |
| Conciertos 1 y 3 | Compatibles: el concierto 3 empieza después del 1 |
| Añadir de nuevo el concierto 1 | Rechazado por ID repetido |
| Agenda [1, 3, 4, 6, 7] | 225 minutos |
| `hora(1100)` | `18:20` |
| Buscar BRUMA con género indie | 1 resultado |
| Buscar BRUMA con género rock | 0 resultados |

La interfaz permite probar el clic en Añadir/Quitar, los cambios de filtros y el envío del formulario. Consulta `EVIDENCIAS-RA2.md` para los resultados verificados y añade capturas reales y una breve explicación propia antes de entregar.