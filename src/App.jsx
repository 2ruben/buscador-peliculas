import { useState } from 'react'
import useFavoritos from './hooks/useFavoritos.js'
import ModalDetalle from './components/ModalDetalle.jsx'
import peliculas from './data/peliculas.json'
import Controles from './components/Controles.jsx'
import Contador from './components/Contador.jsx'
import ListaPeliculas from './components/ListaPeliculas.jsx'
import { FILTROS_INICIALES, filtrarPeliculas, ordenarPeliculas } from './logica/filtros.js'

// Estado de los filtros (oleada 2), favoritos y ventana de detalle (oleada 3).
export default function App() {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const { favoritos, alternar } = useFavoritos()
  const [detalle, setDetalle] = useState(null)
  const visibles = ordenarPeliculas(
    filtrarPeliculas(peliculas, filtros, (peli) => !filtros.soloFavoritos || favoritos.has(peli.titulo)),
    filtros.orden,
  )

  return (
    <>
      <header>
        <h1>Catálogo de Películas</h1>
        <Controles filtros={filtros} onCambiar={setFiltros} onLimpiar={() => setFiltros(FILTROS_INICIALES)} />
      </header>

      <main>
        <Contador total={visibles.length} />
        <ListaPeliculas peliculas={visibles} favoritos={favoritos}
          onAlternarFavorito={alternar} onAbrirDetalle={setDetalle} />
      </main>

      <ModalDetalle pelicula={detalle} onCerrar={() => setDetalle(null)} />
    </>
  )
}