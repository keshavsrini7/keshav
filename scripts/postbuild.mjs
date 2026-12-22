// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
// With --pages it also prepares the folder for GitHub Pages: a 404.html copy
// of index.html (so deep links load the app) and a .nojekyll marker.
import { copyFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const pages = process.argv.includes('--pages')

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

const dist = new URL('../dist', import.meta.url).pathname
clean(dist)

if (pages) {
  const client = join(dist, 'client')
  copyFileSync(join(client, 'index.html'), join(client, '404.html'))
  writeFileSync(join(client, '.nojekyll'), '')
}
