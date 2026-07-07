const path = require('path')
const knexConfig = require('../knexfile')

const environment = process.env.NODE_ENV || 'development'

function buildDatabase() {
  if (process.env.DATABASE_URL) {
    const knex = require('knex')
    return knex(knexConfig[environment])
  }

  const { newDb } = require('pg-mem')
  const memoryDb = newDb({ autoCreateForeignKeyIndices: true })

  memoryDb.public.registerFunction({
    name: 'current_database',
    returns: 'text',
    implementation: () => 'league_coach_platform'
  })

  const knex = memoryDb.adapters.createKnex(0, {
    migrations: {
      directory: path.join(__dirname, '..', 'migrations')
    },
    seeds: {
      directory: path.join(__dirname, '..', 'seeds')
    }
  })

  return knex
}

const db = buildDatabase()

module.exports = db
