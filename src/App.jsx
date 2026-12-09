import peliculas from './data/peliculas.json'
import Contador from './components/Contador.jsx'
import ListaPeliculas from './components/ListaPeliculas.jsx'

// Oleada 1: la aplicación muestra el catálogo completo, igual que la versión original al cargar.
// Oleada 2 agrega aquí el estado de los filtros (texto, género, orden y calificación mínima)
// y el componente <Controles />. Oleada 3 agrega los favoritos y <ModalDetalle />.
export default function App() {
  const visibles = peliculas

  return (
    <>
      <header>
        <h1>Catálogo de Películas</h1>
      </header>

      <main>
        <Contador total={visibles.length} />
        <ListaPeliculas peliculas={visibles} />
      </main>
    </>
  )
}
