// Funciones para "montar" cada versión del buscador dentro del navegador simulado (jsdom).
// Las pruebas de caracterización usan la misma función de montaje para la versión
// original (legacy) y para la versión migrada (React), y así comparan su comportamiento.
import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { render, cleanup } from '@testing-library/react'

const raiz = process.cwd()
const leer = (ruta) => fs.readFileSync(path.join(raiz, ruta), 'utf8')

// Versión original v1.0-vanilla: se copia el <body> de public/legacy/index.html
// (sin la etiqueta <script>) y luego se ejecuta public/legacy/app.js tal cual.
export async function montarLegacy() {
  const html = leer('public/legacy/index.html')
  const cuerpo = html.match(/<body>([\s\S]*)<\/body>/i)[1].replace(/<script[\s\S]*?<\/script>/gi, '')
  document.body.innerHTML = cuerpo
  new Function(leer('public/legacy/app.js'))()
}

export function desmontarLegacy() {
  document.body.innerHTML = ''
}

// Versión migrada (React): se renderiza el componente <App /> en un contenedor #root.
export async function montarReact() {
  const { default: App } = await import('../src/App.jsx')
  const root = document.createElement('div')
  root.id = 'root'
  document.body.appendChild(root)
  render(createElement(App), { container: root })
}

export function desmontarReact() {
  cleanup()
  document.body.innerHTML = ''
}

export const leerArchivo = leer
