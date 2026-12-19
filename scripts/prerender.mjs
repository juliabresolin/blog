// Gera o HTML final da página no build: roda o React uma vez e grava o resultado em dist/index.html.
import { readFile, writeFile, rm, readdir } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = path.join(root, 'dist/index.html')
const ssrDir = path.join(root, 'dist-ssr')

const { render, greetingInlineScript } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = await readFile(htmlPath, 'utf8')

// Pré-carrega as fontes usadas acima da dobra, para o texto não "pular" quando elas chegam.
const assets = await readdir(path.join(root, 'dist/assets'))
const preload = assets
  .filter((f) => /^(geist-latin-(400|600)|geist-mono-latin-400)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

const html = template
  .replace('</head>', `  ${preload}\n  </head>`)
  .replace('<!--app-html-->', render())
  // Corrige "Bom sábado!" para o dia de hoje antes da primeira pintura.
  .replace('<!--greeting-script-->', `<script>${greetingInlineScript}</script>`)

if (html.includes('<!--app-html-->')) throw new Error('Marcador <!--app-html--> não encontrado no index.html')
await writeFile(htmlPath, html)
await rm(ssrDir, { recursive: true, force: true })
console.log('Pré-renderizado: dist/index.html')
