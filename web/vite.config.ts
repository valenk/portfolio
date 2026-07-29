import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const git = (cmd: string, fallback: string) => {
  try { return execSync(`git ${cmd}`).toString().trim() }
  catch { return fallback }
}

// the version in the hero comes straight from web/package.json, so it's the same
// number everywhere and doesn't depend on git tags or a clean tree. bump it there
// when i want to cut a new one. APP_VERSION can still override it from ci if needed.
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const APP_VERSION = process.env.APP_VERSION || `v${pkg.version}`
const APP_DATE    = process.env.APP_DATE || git('log -1 --format=%cI', new Date().toISOString())

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@shared': fileURLToPath(new URL('../shared/src', import.meta.url)),
    },
  },
  server: {
    // notes api runs separately in dev; proxy /api to it so the browser sees
    // one origin (same as behind caddy in prod)
    proxy: {
      '/api': 'http://localhost:8787',
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify(APP_VERSION),
    __APP_DATE__:    JSON.stringify(APP_DATE),
  },
})
