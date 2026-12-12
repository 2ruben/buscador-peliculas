// Lógica pura de filtrado y orden (sin React), fácil de probar y de reutilizar.
export const FILTROS_INICIALES = { texto: '', genero: 'Todos', orden: 'defecto', calificacionMinima: 0, soloFavoritos: false }

export function filtrarPeliculas(peliculas, { texto, genero, calificacionMinima }, esVisibleExtra = () => true) {
  const buscado = texto.trim().toLowerCase()
  return peliculas.filter((peli) =>
    peli.titulo.toLowerCase().includes(buscado) &&
    (genero === 'Todos' || peli.genero === genero) &&
    peli.calificacion >= Number(calificacionMinima) &&
    esVisibleExtra(peli),
  )
}

export function ordenarPeliculas(lista, orden) {
  const copia = [...lista]
  if (orden === 'anio-desc') return copia.sort((a, b) => b.anio - a.anio)
  if (orden === 'anio-asc') return copia.sort((a, b) => a.anio - b.anio)
  if (orden === 'calificacion-desc') return copia.sort((a, b) => (b.calificacion ?? 0) - (a.calificacion ?? 0))
  return copia
}