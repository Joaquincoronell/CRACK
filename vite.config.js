import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

import { CATALOG, POSITIONS } from './src/components/crack/catalog.js'

function renderCatalog() {
  return Object.entries(POSITIONS).map(([position, info]) => {
    const cards = CATALOG.filter(card => card.position === position)
      .sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name, 'es'))
    const rows = cards.map(card => `<li><span>${card.name}</span><b>${card.rating}</b></li>`).join('')
    return `<details><summary>${info.plural} · ${cards.length} cartas</summary>
      <p>Media de ${cards.at(-1).rating} a ${cards[0].rating}. Cupos en tu equipo: ${info.quota}.</p>
      <ul class="catalog-list">${rows}</ul></details>`
  }).join('')
}

export default defineConfig({
  plugins: [react(), {
    name: 'public-player-catalog',
    transformIndexHtml(html) {
      return html.replace('<!--crack-catalog-->', renderCatalog)
    },
  }],
  build: { rollupOptions: { input: ['index.html', 'entrenamiento/index.html'] } },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
