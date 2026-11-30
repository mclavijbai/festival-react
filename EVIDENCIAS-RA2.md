# Evidencias RA2 - Tarea 1

Proyecto: `festival-react`. Los datos del cartel son ficticios.

## Comprobaciones de la lógica

Los cuatro casos de `src/utils/agenda.test.js` se ejecutan con `npm test`. La comprobación pasó durante la preparación de esta entrega.

Casos cubiertos:

- `hora(1100)` devuelve `18:20`.
- Los conciertos 1 y 2 se solapan; los conciertos 1 y 3 son compatibles.
- Intentar añadir de nuevo el concierto 1 se rechaza por ID repetido.
- Los conciertos `[1, 3, 4, 6, 7]` suman 225 minutos.
- Buscar `BRUMA` con género indie muestra un resultado; con rock, ninguno.

## Interacciones en el navegador

La aplicación se abrió en el navegador local y se comprobaron búsqueda combinada BRUMA/indie (un resultado) y BRUMA/rock (cero), rechazo del ID 1 repetido, rechazo del ID 2 por solapamiento con el 1, retirada de un concierto y alta compatible del 3.

Añade capturas propias de las interacciones:

- **Clic (Añadir/Quitar):** [incluye la captura y una descripción breve]
- **Cambio (filtros):** [incluye la captura y una descripción breve]
- **Envío (Añadir por ID):** [incluye la captura y una descripción breve]

## Comprensión del código

- `src/data/conciertos.js` exporta los datos ficticios; `src/utils/agenda.js` contiene las reglas reutilizables.
- `src/App.jsx` usa estado React y crea nuevas matrices al añadir o quitar. Los filtros se combinan y el ordenado se aplica a una copia del cartel.
- `for...of` acumula las duraciones en `minutosTotales`. Las funciones de agenda reciben parámetros y devuelven valores; los manejadores de eventos realizan acciones sin necesitar un valor de retorno.
- `let` y `const` tienen ámbito de bloque, mientras que `var` tiene ámbito de función. `null` representa ausencia intencionada y `undefined` un valor no definido.

**Reflexión:** Al construir la agenda entendí que dos conciertos se solapan cuando uno empieza antes de que termine el otro y, a la vez, el segundo empieza antes de que termine el primero. Por eso el concierto 2 se rechaza al intentar añadirlo junto al 1, mientras que el 3 sí cabe porque empieza después de que termina el 1. La comprobación también permite que un concierto empiece justo cuando termina otro, ya que no comparten minutos. Así la agenda evita horarios incompatibles sin impedir conciertos consecutivos.
