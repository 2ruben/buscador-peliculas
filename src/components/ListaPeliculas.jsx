import TarjetaPelicula from './TarjetaPelicula.jsx'

// Lista de tarjetas. Si no hay películas, muestra el mismo mensaje que la versión original.
export default function ListaPeliculas({ peliculas, favoritos, onAlternarFavorito, onAbrirDetalle }) {
  if (peliculas.length === 0) {
    return (
      <div id="contenedor-peliculas">
        <div className="sin-resultados">No se encontraron películas con ese criterio.</div>
      </div>
    )
  }

  return (
    <div id="contenedor-peliculas">
      {peliculas.map((peli) => (
        <TarjetaPelicula key={peli.titulo} pelicula={peli} esFavorita={favoritos.has(peli.titulo)}
          onAlternarFavorito={onAlternarFavorito} onAbrirDetalle={onAbrirDetalle} />
      ))}
    </div>
  )
}
