# Migración del Buscador de Películas a React + Vite

Actividad 6 · Mantenimiento de Software · Técnica aplicada: **migración** (SWEBOK v3.0, cap. 5, §4.4).

## Notificación de intención

El buscador se construyó en HTML, CSS y JavaScript puro, con las películas escritas dentro de `app.js`
y toda la lógica en un solo archivo. Cada historia nueva (HU-01 a HU-06) se fue agregando sobre ese mismo
archivo, lo que dificulta entender, probar y modificar el código sin romper otra funcionalidad.

Por eso el equipo migra el proyecto a un nuevo entorno:

| | Origen (v1.0-vanilla) | Destino (v2.0-react) |
|---|---|---|
| Plataforma | HTML + CSS + JavaScript puro, sin herramientas de construcción | React 19 + Vite, con componentes |
| Datos | Arreglo `peliculas` dentro de `app.js` | Archivo `src/data/peliculas.json` |
| Favoritos | `localStorage`, clave `peliculasFavoritas` | Misma clave y formato (los datos de los usuarios se conservan) |
| Pruebas | Ninguna | Pruebas de caracterización con Vitest + jsdom |
| Publicación | Abrir `index.html` | GitHub Pages; la versión original queda publicada en `/legacy` |

**Alcance:** las seis historias de usuario deben funcionar igual que antes de la migración. No se agregan
funcionalidades nuevas.

## Plan por fases

| Fase | Responsable | Prefijo de los commits | Resultado |
|---|---|---|---|
| 0. Preparación | Junior | `fase-0` | Etiqueta `v1.0-vanilla`, versión original en `public/legacy`, pruebas de caracterización |
| 1. Oleada 1: base | Junior | `oleada-1` | Proyecto React + Vite, `peliculas.json`, tarjetas y contador (catálogo y HU-01) |
| 2. Oleada 2: filtros | Rubén | `oleada-2` | Búsqueda, género, orden, calificación mínima y Limpiar (HU-02, HU-03, HU-06) |
| 3. Oleada 3: favoritos y detalle | Maryith | `oleada-3` | Favoritos con `localStorage` y ventana de detalle (HU-04, HU-05) y verificación de datos |
| 4. Despliegue | Rubén | `despliegue` | Publicación en GitHub Pages con la versión original en paralelo y etiqueta `v2.0-react` |

Todas las fases se trabajan en la rama única `migracion-react`, con commits pequeños cuyo mensaje indica la fase.
Al terminar la migración, `migracion-react` se une a `main` mediante un pull request y se crea la etiqueta `v2.0-react`.

## Verificación

```bash
npm install
npm test
```

Las pruebas de `tests/caracterizacion.test.js` se ejecutan contra las dos versiones. Una historia está
migrada cuando su prueba pasa también en la versión React. Las que aún no se han migrado aparecen como
*skipped*.

**Regla para quien migra:** conservar los mismos `id` y clases del HTML original, porque las pruebas los usan.

## Operación en paralelo y reversión

- La versión original sigue funcionando en `public/legacy/` (en desarrollo: <http://localhost:5173/legacy/>).
- La etiqueta `v1.0-vanilla` marca la última versión antes de migrar. Si la versión nueva falla, se puede
  volver a ella (ver el plan de reversión en la fase 4).
