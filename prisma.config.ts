import 'dotenv/config'
import { defineConfig } from 'prisma/config'

/**
 * Configures Prisma CLI commands for the existing resources database.
 *
 * Client generation does not require a live database. Migration deployment
 * continues to read the existing DATABASE_URL variable and the unchanged
 * migration history under prisma/migrations.
 */
// The native Prisma migration engine uses different TLS parameters than pg.
function prismaCliUrl(value: string | undefined) {
  if (!value || !URL.canParse(value)) return value
  const url = new URL(value)
  const ca = url.searchParams.get('sslrootcert')
  if (url.searchParams.get('sslmode') !== 'verify-full' || !ca) return value

  url.searchParams.set('sslmode', 'require')
  url.searchParams.set('sslaccept', 'strict')
  url.searchParams.set('sslcert', ca)
  url.searchParams.delete('sslrootcert')
  return url.toString()
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations'
  },
  datasource: {
    url: prismaCliUrl(process.env.DATABASE_URL) ?? ''
  }
})
