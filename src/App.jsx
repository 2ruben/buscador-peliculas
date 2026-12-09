import { useState } from 'react'
import peliculas from './data/peliculas.json'
import Controles from './components/Controles.jsx'
import Contador from './components/Contador.jsx'
import ListaPeliculas from './components/ListaPeliculas.jsx'
import { FILTROS_INICIALES, filtrarPeliculas, ordenarPeliculas } from './logica/filtros.js'

// Oleada 2: estado de los filtros y barra de controles. Oleada 3 agrega favoritos y <ModalDetalle />.
export default function App() {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const visibles = ordenarPeliculas(filtrarPeliculas(peliculas, filtros), filtros.orden)

  return (
    <>
      <header>
        <h1>Catálogo de Películas</h1>
        <Controles filtros={filtros} onCambiar={setFiltros} onLimpiar={() => setFiltros(FILTROS_INICIALES)} />
      </header>

      <main>
        <Contador total={visibles.length} />
        <ListaPeliculas peliculas={visibles} />
      </main>
    </>
  )
}