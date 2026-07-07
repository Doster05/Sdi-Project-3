process.env.NODE_ENV = 'test'
process.env.JWT_SECRET = 'test-secret'

const db = require('../src/db')

const TABLES_IN_TRUNCATE_ORDER = [
  'messages',
  'conversations',
  'homework',
  'timestamps',
  'vods',
  'coachStudentLinks',
  'users'
]

let migrated = false

async function resetDatabase() {
  if (!migrated) {
    await db.migrate.latest()
    migrated = true
    return
  }

  for (const table of TABLES_IN_TRUNCATE_ORDER) {
    await db.raw(`truncate table "${table}" restart identity cascade`)
  }
}

async function closeDatabase() {
  await db.destroy()
}

module.exports = {
  db,
  resetDatabase,
  closeDatabase
}
