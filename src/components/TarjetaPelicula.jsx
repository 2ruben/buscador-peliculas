// Tarjeta de una película. Conserva la clase "tarjeta" y el atributo data-titulo del original.
// Oleada 3 agrega aquí el botón de favorito y el clic que abre el detalle.
export default function TarjetaPelicula({ pelicula }) {
  const { titulo, anio, genero, calificacion, sinopsis } = pelicula

  return (
    <div className="tarjeta" data-titulo={titulo}>
      <h3>{titulo}</h3>
      <p><strong>Año:</strong> {anio}</p>
      <p><strong>Género:</strong> {genero}</p>
      <p><strong>Calificación:</strong> {calificacion}/10</p>
      <p>{sinopsis}</p>
    </div>
  )
}
