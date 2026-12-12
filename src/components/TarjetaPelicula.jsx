// Tarjeta de una película. Conserva la clase "tarjeta" y el atributo data-titulo del original.
// Incluye el botón de favorito (HU-04) y el clic que abre el detalle (HU-05).
export default function TarjetaPelicula({ pelicula, esFavorita, onAlternarFavorito, onAbrirDetalle }) {
  const { titulo, anio, genero, calificacion, sinopsis } = pelicula

  return (
    <div className={`tarjeta${esFavorita ? ' favorita' : ''}`} data-titulo={titulo} onClick={() => onAbrirDetalle(pelicula)}>
      <button type="button" className="btn-favorito" data-titulo={titulo}
        aria-pressed={esFavorita}
        aria-label={esFavorita ? 'Quitar de favoritos' : 'Marcar como favorita'}
        onClick={(e) => { e.stopPropagation(); onAlternarFavorito(titulo) }}>
        {esFavorita ? '★' : '☆'}
      </button>
      <h3>{titulo}</h3>
      <p><strong>Año:</strong> {anio}</p>
      <p><strong>Género:</strong> {genero}</p>
      <p><strong>Calificación:</strong> {calificacion}/10</p>
      <p>{sinopsis}</p>
    </div>
  )
}
