import sharp from 'sharp'
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const dir = 'src/assets'

for (const name of readdirSync(dir)) {
  const ext = extname(name).toLowerCase()
  if (!['.jpg', '.jpeg'].includes(ext)) continue

  const file = join(dir, name)
  const before = statSync(file).size

  const out = await sharp(readFileSync(file))
    .rotate() // keeps phone photos the right way up
    .resize({ width: 1400, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer()

  if (out.length < before) {
    writeFileSync(file, out)
    console.log(`${name}: ${(before / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB`)
  } else {
    console.log(`${name}: already small, skipped`)
  }
}