import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const directory = path.resolve('public/images/remote')
const files = (await fs.readdir(directory)).filter(file => /\.(jpg|jpeg|png)$/i.test(file))

for (const file of files) {
  const source = path.join(directory, file)
  const temporary = `${source}.optimized`
  const metadata = await sharp(source).metadata()
  const width = file.startsWith('avatar-') ? 400 : Math.min(metadata.width ?? 2200, 2200)

  await sharp(source)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: file.startsWith('avatar-') ? 84 : 82, progressive: true, mozjpeg: true })
    .toFile(temporary)

  await fs.rename(temporary, source)
}

console.log(`Optimized ${files.length} local images.`)
