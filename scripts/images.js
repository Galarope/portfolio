// Prépare les petites versions des captures (public/images/mini), pour ne pas envoyer une grande image à un petit écran.
// Lancé avant « npm run dev » et « npm run build » : seules les captures nouvelles ou modifiées sont refaites.
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'

const WIDTHS = [400, 800]
const from = new URL('../public/images/', import.meta.url)
const to = new URL('mini/', from)
mkdirSync(to, { recursive: true })

const todo = readdirSync(from)
  .filter((f) => f.endsWith('.webp'))
  .flatMap((f) => WIDTHS.map((w) => ({ w, source: new URL(f, from), mini: new URL(f.replace('.webp', `-${w}.webp`), to) })))
  .filter(({ source, mini }) => !existsSync(mini) || statSync(source).mtimeMs > statSync(mini).mtimeMs)

if (todo.length > 0) {
  const { default: sharp } = await import('sharp')
  await Promise.all(
    todo.map(async ({ w, source, mini }) => {
      await writeFile(mini, await sharp(await readFile(source)).resize(w).webp({ quality: 78 }).toBuffer())
    }),
  )
  console.log(`Captures : ${todo.length} petites versions préparées`)
}
