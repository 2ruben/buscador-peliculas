import { useRef } from 'react'

const GENEROS = ['Ciencia Ficción', 'Drama', 'Suspenso', 'Animación', 'Acción']

// Barra de controles: búsqueda (HU-02), género, orden (HU-03), calificación mínima (HU-06) y Limpiar.
export default function Controles({ filtros, onCambiar, onLimpiar }) {
  const refBuscador = useRef(null)
  const cambiar = (campo) => (e) => onCambiar({ ...filtros, [campo]: e.target.value })

  const limpiar = () => {
    onLimpiar()
    refBuscador.current?.focus()
  }

  return (
    <div className="controles">
      <input ref={refBuscador} type="text" id="buscador" placeholder="Buscar por título..."
        value={filtros.texto} onChange={cambiar('texto')} />
      <button type="button" id="btn-limpiar" onClick={limpiar}>Limpiar</button>

      <select id="filtro-genero" aria-label="Filtrar por género" value={filtros.genero} onChange={cambiar('genero')}>
        <option value="Todos">Todos los géneros</option>
        {GENEROS.map((g) => <option key={g} value={g}>{g}</option>)}
      </select>

      <select id="ordenar-peliculas" aria-label="Ordenar películas" value={filtros.orden} onChange={cambiar('orden')}>
        <option value="defecto">Ordenar por...</option>
        <option value="anio-desc">Año (más recientes)</option>
        <option value="anio-asc">Año (más antiguas)</option>
        <option value="calificacion-desc">Mejor calificación</option>
      </select>

      <label className="solo-favoritos">
        <input type="checkbox" id="solo-favoritos" checked={filtros.soloFavoritos}
          onChange={(e) => onCambiar({ ...filtros, soloFavoritos: e.target.checked })} /> Solo favoritos
      </label>

      <label htmlFor="calificacion-minima" className="filtro-calificacion">
        Calificación mínima: <span id="valor-calificacion">{filtros.calificacionMinima}</span>
        <input type="range" id="calificacion-minima" min="0" max="10" step="0.5"
          value={filtros.calificacionMinima} onChange={cambiar('calificacionMinima')} />
      </label>
    </div>
  )
}