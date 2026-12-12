import { useEffect, useState } from 'react'

// Misma clave y mismo formato (lista de títulos) que la versión original v1.0-vanilla,
// así los favoritos que ya guardó un usuario se conservan al migrar.
export const CLAVE_FAVORITOS = 'peliculasFavoritas'

function cargar() {
  try {
    return new Set(JSON.parse(localStorage.getItem(CLAVE_FAVORITOS)) || [])
  } catch {
    return new Set()
  }
}

// HU-04: favoritos persistentes en localStorage (por título).
export default function useFavoritos() {
  const [favoritos, setFavoritos] = useState(cargar)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify([...favoritos]))
    } catch {
      // Si el almacenamiento no está disponible, se mantiene solo en memoria.
    }
  }, [favoritos])

  const alternar = (titulo) =>
    setFavoritos((actuales) => {
      const nuevos = new Set(actuales)
      if (!nuevos.delete(titulo)) nuevos.add(titulo)
      return nuevos
    })

  return { favoritos, alternar }
}
