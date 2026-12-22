// Escribe el catálogo dentro de dist/index.html para que se vea antes de que cargue el JavaScript.
import fs from 'node:fs'

const carpeta = new URL('../node_modules/.prerender/', import.meta.url)
const { html } = await import(new URL('prerender.js', carpeta))
const pagina = new URL('../dist/index.html', import.meta.url)
const antes = fs.readFileSync(pagina, 'utf8')
if (!antes.includes('<!--app-->')) throw new Error('Falta <!--app--> en index.html')
fs.writeFileSync(pagina, antes.replace('<!--app-->', () => html))
fs.rmSync(carpeta, { recursive: true })
