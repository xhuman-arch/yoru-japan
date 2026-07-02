import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const source = fs.readFileSync('src/data/index.ts', 'utf8')
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText
const module = { exports: {} }
new Function('module', 'exports', 'require', output)(module, module.exports, () => ({}))
const { destinations, tours } = module.exports
const errors = []
const destinationIds = new Set(destinations.map(item => item.id))
const slugs = new Set()

for (const tour of tours) {
  if (!destinationIds.has(tour.destination_id)) errors.push(`${tour.slug}: invalid destination ${tour.destination_id}`)
  if (slugs.has(tour.slug)) errors.push(`${tour.slug}: duplicate slug`)
  slugs.add(tour.slug)
  if (tour.itinerary.length !== tour.duration_days) errors.push(`${tour.slug}: itinerary days (${tour.itinerary.length}) do not match duration (${tour.duration_days})`)
  if (!tour.cover_image.startsWith('/')) errors.push(`${tour.slug}: cover image is not local`)
  for (const image of [tour.cover_image, ...tour.gallery]) {
    if (image.startsWith('/') && !fs.existsSync(path.join('public', image))) errors.push(`${tour.slug}: missing image ${image}`)
  }
}

for (const destination of destinations) {
  const destinationTours = tours.filter(tour => tour.destination_id === destination.id)
  if (!destinationTours.length) errors.push(`${destination.slug}: has no tours`)
  if (destinationTours.some(tour => tour.destination_id !== destination.id)) errors.push(`${destination.slug}: contains a mismatched tour`)
  for (const image of [destination.cover_image, ...destination.gallery]) {
    if (image.startsWith('/') && !fs.existsSync(path.join('public', image))) errors.push(`${destination.slug}: missing image ${image}`)
  }
}

console.log(JSON.stringify({ destinations: destinations.length, tours: tours.length, errors }, null, 2))
if (errors.length) process.exitCode = 1
