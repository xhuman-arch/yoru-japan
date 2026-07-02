import sharp from 'sharp'

await sharp('public/images/cities/japan-hero-2026.webp')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 88, progressive: true, mozjpeg: true })
  .toFile('public/og-image.jpg')

console.log('Created public/og-image.jpg')
