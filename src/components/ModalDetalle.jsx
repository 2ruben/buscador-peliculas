import { useEffect, useRef } from 'react'

// HU-05: ventana de detalle. Se cierra con Cerrar, con Esc o con clic fuera de la ventana.
export default function ModalDetalle({ pelicula, onCerrar }) {
  const refCerrar = useRef(null)

  useEffect(() => {
    if (!pelicula) return undefined
    refCerrar.current?.focus()
    const alTeclear = (e) => { if (e.key === 'Escape') onCerrar() }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [pelicula, onCerrar])

  return (
    <div id="modal-detalle" className="modal" hidden={!pelicula}
      onClick={(e) => { if (e.target === e.currentTarget) onCerrar() }}>
      <div className="modal-contenido" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <button ref={refCerrar} type="button" id="modal-cerrar" className="modal-cerrar" aria-label="Cerrar" onClick={onCerrar}>Cerrar</button>
        <h2 id="modal-titulo">{pelicula?.titulo}</h2>
        <p><strong>Año:</strong> <span id="modal-anio">{pelicula?.anio}</span></p>
        <p><strong>Género:</strong> <span id="modal-genero">{pelicula?.genero}</span></p>
        <p><strong>Calificación:</strong> <span id="modal-calificacion">{pelicula ? `${pelicula.calificacion}/10` : ''}</span></p>
        <p id="modal-sinopsis">{pelicula?.sinopsis}</p>
      </div>
    </div>
  )
}
