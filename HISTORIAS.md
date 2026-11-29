# Historias de usuario – Buscador de Películas

Proyecto: Buscador de Películas (HTML, CSS y JavaScript).
Cada historia se implementa en su propia rama y se integra a `main` mediante pull request.

| ID | Historia | Responsable | Rama | Estado |
|----|----------|-------------|------|--------|
| HU-01 | Tema oscuro en la interfaz | Ruben | `mis-historias-hu01-03` | Implementada |
| HU-02 | Barra de búsqueda más visible y botón Limpiar destacado | Ruben | `mis-historias-hu01-03` | Implementada |
| HU-03 | Ordenar películas por año y calificación | Ruben | `mis-historias-hu01-03` | Implementada |
| HU-04 | Marcar películas como favoritas | Maryith (`Maryithg`) | `hu-04-favoritos` | Implementada |
| HU-05 | Ver el detalle de una película | Maryith (`Maryithg`) | `hu-05-detalle` | Implementada |
| HU-06 | Filtrar películas por calificación mínima | Junior (`junior-0731`) | `hu-06-calificacion-minima` | Implementada |

---

## HU-01: Tema oscuro en la interfaz

**Como** usuario del buscador,
**quiero** que la página use un tema oscuro,
**para** leer el catálogo con menos cansancio visual, sobre todo en ambientes con poca luz.

**Criterios de aceptación**
- El fondo de la página, el campo de búsqueda y las tarjetas usan colores oscuros.
- El texto mantiene un contraste legible sobre el fondo oscuro.
- Cada tarjeta muestra un borde superior de color que la resalta.

**Commit:** `6c45449` – hu-01: aplicar tema oscuro y borde superior en tarjetas
**Archivos:** `styles.css`

---

## HU-02: Barra de búsqueda más visible y botón Limpiar destacado

**Como** usuario del buscador,
**quiero** una barra de búsqueda más amplia y un botón "Limpiar" con color propio,
**para** escribir títulos con comodidad y reiniciar mi búsqueda con facilidad.

**Criterios de aceptación**
- El campo de búsqueda es más ancho y tiene bordes redondeados.
- El texto de ayuda (placeholder) se distingue del texto escrito.
- El botón "Limpiar" tiene un color propio, cambia al pasar el cursor y borra el texto, el género y el orden seleccionados.

**Commit:** `affee2a` – hu-02: ampliar barra de busqueda y agregar color boton limpiar
**Archivos:** `styles.css`, `app.js`

---

## HU-03: Ordenar películas por año y calificación

**Como** usuario del buscador,
**quiero** ordenar las películas por año o por calificación,
**para** encontrar rápidamente las más recientes, las más antiguas o las mejor valoradas.

**Criterios de aceptación**
- Existe un selector "Ordenar por..." con las opciones: Año (más recientes), Año (más antiguas) y Mejor calificación.
- Al elegir una opción, la lista se reordena de inmediato.
- El orden se combina con la búsqueda por título y el filtro por género.
- El botón "Limpiar" restablece el orden por defecto.

**Commit:** `1785ccc` – hu-03: ordenar peliculas por anio y calificacion
**Archivos:** `index.html`, `app.js`

---

## HU-04: Marcar películas como favoritas

**Como** usuario del buscador,
**quiero** marcar películas como favoritas,
**para** identificarlas fácilmente y no perderlas entre el resto del catálogo.

**Criterios de aceptación**
- Cada tarjeta tiene un botón de favorito (por ejemplo, una estrella) que alterna entre marcado y desmarcado.
- Las películas favoritas se distinguen visualmente.
- Los favoritos se guardan en `localStorage` y siguen marcados al recargar la página.
- Se puede mostrar solo los favoritos mediante una opción de filtro.

**Commit:** `af979cb` – hu-04: marcar peliculas como favoritas con localStorage y filtro de favoritos
**Archivos:** `index.html`, `app.js`, `styles.css`

---

## HU-05: Ver el detalle de una película

**Como** usuario del buscador,
**quiero** abrir el detalle de una película al hacer clic en su tarjeta,
**para** leer la información completa sin saturar la lista.

**Criterios de aceptación**
- Al hacer clic en una tarjeta se abre una ventana (modal) con título, año, género, calificación y sinopsis completa.
- La ventana se cierra con un botón "Cerrar", con la tecla Esc o al hacer clic fuera de ella.
- La ventana respeta el tema oscuro de HU-01.

**Commit:** `511e4cd` – hu-05: ver detalle de la pelicula en una ventana modal
**Archivos:** `index.html`, `app.js`, `styles.css`

---

## HU-06: Filtrar películas por calificación mínima

**Como** usuario del buscador,
**quiero** indicar una calificación mínima,
**para** ver solo las películas mejor valoradas.

**Criterios de aceptación**
- Existe un control deslizante "Calificación mínima" de 0 a 10, en pasos de 0,5.
- El valor elegido se muestra junto al control y la lista se actualiza de inmediato.
- El filtro se combina con la búsqueda por título, el género, los favoritos y el orden.
- El botón "Limpiar" devuelve la calificación mínima a 0.

**Tipo de mantenimiento:** perfectivo (nueva funcionalidad solicitada por el usuario).
**Archivos:** `index.html`, `app.js`, `styles.css`
