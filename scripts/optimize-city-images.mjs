import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const directory = path.resolve(process.argv[2] ?? 'public/images/cities')
const files = (await fs.readdir(directory)).filter(file => file.endsWith('.png'))

for (const file of files) {
  const source = path.join(directory, file)
  const output = path.join(directory, file.replace(/\.png$/i, '.webp'))

  await sharp(source)
    .rotate()
    .resize({ width: 2200, withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(output)
}

console.log(`Optimized ${files.length} images in ${directory}.`)
