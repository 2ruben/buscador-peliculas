// Pruebas de caracterización (Fase 0 de la migración).
//
// Capturan cómo se comporta HOY el buscador (versión v1.0-vanilla) en cada historia de
// usuario, ANTES de migrarlo. Después, las mismas pruebas se ejecutan contra la versión
// en React: cuando una historia ya está migrada, su prueba debe pasar igual que en la
// versión original. Las historias que aún no se han migrado aparecen como "skipped".
//
// Regla para quien migra: conservar los mismos id y clases del HTML original
// (#buscador, #btn-limpiar, #filtro-genero, #ordenar-peliculas, #solo-favoritos,
// #calificacion-minima, #valor-calificacion, #contador-resultados, #contenedor-peliculas,
// .tarjeta, .favorita, .btn-favorito, .sin-resultados, #modal-detalle, #modal-cerrar,
// #modal-titulo).
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { fireEvent } from '@testing-library/dom'
import { montarLegacy, desmontarLegacy, montarReact, desmontarReact, leerArchivo } from './montaje.js'

const TODAS = ['catalogo', 'HU-01', 'HU-02', 'HU-03', 'HU-04', 'HU-05', 'HU-06', 'datos']

// Cada objetivo es una versión del buscador y la lista de historias que ya cubre.
// Oleada 1 agrega aquí la versión React; las oleadas 2 y 3 amplían su lista "cubre".
const OBJETIVOS = [
  { nombre: 'legacy v1.0-vanilla', montar: montarLegacy, desmontar: desmontarLegacy, css: 'public/legacy/styles.css', cubre: TODAS },
  // Oleadas 1 y 2: catálogo, tema oscuro, búsqueda, orden y calificación mínima.
  { nombre: 'react v2.0', montar: montarReact, desmontar: desmontarReact, css: 'src/styles.css', cubre: ['catalogo', 'HU-01', 'HU-02', 'HU-03', 'HU-06'] },]

const $ = (selector) => document.querySelector(selector)
const tarjetas = () => [...document.querySelectorAll('.tarjeta')]
const titulos = () => tarjetas().map((t) => t.querySelector('h3').textContent.trim())
const tarjetaDe = (titulo) => tarjetas().find((t) => t.querySelector('h3').textContent.trim() === titulo)
const modalAbierto = () => {
  const modal = $('#modal-detalle')
  return Boolean(modal) && !modal.hidden
}
const escribir = (selector, valor) => fireEvent.input($(selector), { target: { value: valor } })
const elegir = (selector, valor) => fireEvent.change($(selector), { target: { value: valor } })
const deslizar = (valor) => fireEvent.input($('#calificacion-minima'), { target: { value: String(valor) } })

describe.each(OBJETIVOS)('Caracterización: $nombre', ({ montar, desmontar, css, cubre }) => {
  const caso = (hu, nombre, fn) => (cubre.includes(hu) ? it : it.skip)(`${hu}: ${nombre}`, fn)

  beforeEach(async () => {
    localStorage.clear()
    await montar()
  })
  afterEach(() => {
    desmontar()
    localStorage.clear()
  })

  caso('catalogo', 'muestra las 6 películas y el contador', () => {
    expect(tarjetas()).toHaveLength(6)
    expect($('#contador-resultados').textContent).toBe('6 película(s) encontrada(s)')
    expect(titulos()).toEqual(['Inception', 'Interstellar', 'El Padrino', 'Parasite', 'Toy Story', 'Gladiador'])
  })

  caso('catalogo', 'cada tarjeta muestra año, género, calificación y sinopsis', () => {
    const texto = tarjetaDe('El Padrino').textContent
    expect(texto).toContain('1972')
    expect(texto).toContain('Drama')
    expect(texto).toContain('9.2/10')
    expect(texto).toContain('El patriarca de una familia de la mafia')
  })

  caso('HU-01', 'usa tema oscuro y borde superior de color en las tarjetas', () => {
    const estilos = leerArchivo(css).replace(/\s+/g, ' ')
    expect(estilos).toMatch(/body \{[^}]*background-color: #0f172a/)
    expect(estilos).toMatch(/\.tarjeta \{[^}]*border-top: 4px solid #38bdf8/)
  })

  caso('HU-02', 'busca por título sin importar mayúsculas', () => {
    escribir('#buscador', 'INTER')
    expect(titulos()).toEqual(['Interstellar'])
    expect($('#contador-resultados').textContent).toBe('1 película(s) encontrada(s)')
  })

  caso('HU-02', 'muestra un mensaje cuando no hay resultados', () => {
    escribir('#buscador', 'zzz')
    expect(tarjetas()).toHaveLength(0)
    expect($('.sin-resultados').textContent).toContain('No se encontraron películas')
  })

  caso('HU-02', 'Limpiar borra texto, género y orden', () => {
    escribir('#buscador', 'in')
    elegir('#filtro-genero', 'Drama')
    elegir('#ordenar-peliculas', 'anio-asc')
    fireEvent.click($('#btn-limpiar'))
    expect($('#buscador').value).toBe('')
    expect($('#filtro-genero').value).toBe('Todos')
    expect($('#ordenar-peliculas').value).toBe('defecto')
    expect(tarjetas()).toHaveLength(6)
  })

  caso('HU-03', 'ordena por año (recientes y antiguas) y por calificación', () => {
    elegir('#ordenar-peliculas', 'anio-desc')
    expect(titulos()[0]).toBe('Parasite')
    elegir('#ordenar-peliculas', 'anio-asc')
    expect(titulos()[0]).toBe('El Padrino')
    elegir('#ordenar-peliculas', 'calificacion-desc')
    expect(titulos()).toEqual(['El Padrino', 'Inception', 'Interstellar', 'Parasite', 'Gladiador', 'Toy Story'])
  })

  caso('HU-03', 'el orden se combina con el filtro por género', () => {
    elegir('#filtro-genero', 'Ciencia Ficción')
    elegir('#ordenar-peliculas', 'anio-desc')
    expect(titulos()).toEqual(['Interstellar', 'Inception'])
  })

  caso('HU-06', 'filtra por calificación mínima y muestra el valor', () => {
    deslizar(9)
    expect(titulos()).toEqual(['El Padrino'])
    expect($('#valor-calificacion').textContent).toBe('9')
    deslizar(8.5)
    expect(tarjetas()).toHaveLength(5)
  })

  caso('HU-06', 'Limpiar devuelve la calificación mínima a 0', () => {
    deslizar(9)
    fireEvent.click($('#btn-limpiar'))
    expect($('#calificacion-minima').value).toBe('0')
    expect($('#valor-calificacion').textContent).toBe('0')
    expect(tarjetas()).toHaveLength(6)
  })

  caso('HU-04', 'marca y desmarca favoritas y las guarda en localStorage', () => {
    fireEvent.click(tarjetaDe('Inception').querySelector('.btn-favorito'))
    expect(tarjetaDe('Inception').classList.contains('favorita')).toBe(true)
    expect(JSON.parse(localStorage.getItem('peliculasFavoritas'))).toEqual(['Inception'])
    fireEvent.click(tarjetaDe('Inception').querySelector('.btn-favorito'))
    expect(tarjetaDe('Inception').classList.contains('favorita')).toBe(false)
    expect(JSON.parse(localStorage.getItem('peliculasFavoritas'))).toEqual([])
  })

  caso('HU-04', 'el filtro "Solo favoritos" muestra solo las favoritas', () => {
    fireEvent.click(tarjetaDe('Gladiador').querySelector('.btn-favorito'))
    fireEvent.click($('#solo-favoritos'))
    expect(titulos()).toEqual(['Gladiador'])
  })

  caso('HU-04', 'marcar favorita no abre el detalle', () => {
    fireEvent.click(tarjetaDe('Inception').querySelector('.btn-favorito'))
    expect(modalAbierto()).toBe(false)
  })

  caso('HU-05', 'clic en la tarjeta abre el detalle con la información', () => {
    fireEvent.click(tarjetaDe('Toy Story').querySelector('h3'))
    expect(modalAbierto()).toBe(true)
    expect($('#modal-titulo').textContent).toBe('Toy Story')
    expect($('#modal-detalle').textContent).toContain('1995')
  })

  caso('HU-05', 'el detalle se cierra con Cerrar, con Esc y con clic afuera', () => {
    fireEvent.click(tarjetaDe('Toy Story'))
    fireEvent.click($('#modal-cerrar'))
    expect(modalAbierto()).toBe(false)

    fireEvent.click(tarjetaDe('Toy Story'))
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(modalAbierto()).toBe(false)

    fireEvent.click(tarjetaDe('Toy Story'))
    fireEvent.click($('#modal-detalle'))
    expect(modalAbierto()).toBe(false)
  })

  caso('datos', 'conserva los favoritos guardados por la versión anterior', async () => {
    // Simula a un usuario que ya tenía favoritos guardados antes de la migración.
    desmontar()
    localStorage.setItem('peliculasFavoritas', JSON.stringify(['Parasite']))
    await montar()
    expect(tarjetaDe('Parasite').classList.contains('favorita')).toBe(true)
    expect(tarjetaDe('Inception').classList.contains('favorita')).toBe(false)
  })
})
