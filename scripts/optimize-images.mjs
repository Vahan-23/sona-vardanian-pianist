import { mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const srcDir = path.join(root, 'src', 'assets', 'photos')
const outDir = path.join(root, 'public', 'media')

/** Widths stay in sync with src/data/media.ts */
const jobs = [
  { id: 'hero', widths: [640, 960, 1280, 1600] },
  { id: 'red-closeup', widths: [480, 720, 1068] },
  { id: 'red-seated', widths: [640, 960, 1280, 1600] },
  { id: 'black-bw', widths: [640, 960, 1280, 1600] },
  { id: 'black-gloves', widths: [480, 720, 1068] },
  { id: 'black-window', widths: [400] },
  { id: 'black-flower', widths: [640, 960, 1280, 1600] },
]

async function newerThan(source, target) {
  try {
    const [s, t] = await Promise.all([stat(source), stat(target)])
    return t.mtimeMs >= s.mtimeMs
  } catch {
    return false
  }
}

await mkdir(outDir, { recursive: true })

for (const job of jobs) {
  const input = path.join(srcDir, `${job.id}.jpg`)
  const meta = await sharp(input).metadata()
  const sourceWidth = meta.width ?? job.widths[job.widths.length - 1]
  const widths = job.widths.filter((width) => width <= sourceWidth)
  const usable = widths.length > 0 ? widths : [sourceWidth]

  for (const width of usable) {
    const avif = path.join(outDir, `${job.id}-${width}.avif`)
    const webp = path.join(outDir, `${job.id}-${width}.webp`)
    const jpeg = path.join(outDir, `${job.id}-${width}.jpg`)
    if ((await newerThan(input, avif)) && (await newerThan(input, webp)) && (await newerThan(input, jpeg))) {
      continue
    }
    const pipeline = sharp(input).rotate().resize({ width, withoutEnlargement: true })
    await pipeline.clone().avif({ quality: 48 }).toFile(avif)
    await pipeline.clone().webp({ quality: 72 }).toFile(webp)
    await pipeline.clone().jpeg({ quality: 74, mozjpeg: true }).toFile(jpeg)
    console.log(`${job.id} ${width}`)
  }
}

const ogPath = path.join(root, 'public', 'og.jpg')
const heroPath = path.join(srcDir, 'hero.jpg')
if (!(await newerThan(heroPath, ogPath))) {
  await sharp(heroPath)
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: 'right' })
    .jpeg({ quality: 76, mozjpeg: true })
    .toFile(ogPath)
  console.log('og.jpg')
}

await writeFile(path.join(outDir, '.gitkeep'), '')
