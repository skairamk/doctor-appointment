import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool } from '../db.js'
import { resources } from '../../src/data/mockResources.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function main() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8')
  console.log('Applying schema...')
  await pool.query(schema)

  console.log(`Seeding ${resources.length} doctors...`)
  for (const resource of resources) {
    await pool.query(
      `INSERT INTO doctors (id, name, location, category, price_per_hour, open_hour, close_hour, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         location = EXCLUDED.location,
         category = EXCLUDED.category,
         price_per_hour = EXCLUDED.price_per_hour,
         open_hour = EXCLUDED.open_hour,
         close_hour = EXCLUDED.close_hour,
         description = EXCLUDED.description`,
      [
        resource.id,
        resource.name,
        resource.location,
        resource.category,
        resource.pricePerHour,
        resource.openHour,
        resource.closeHour,
        resource.description,
      ],
    )
  }

  console.log('Done.')
  await pool.end()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
