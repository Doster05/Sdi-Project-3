const path = require('path')

const sharedMigrations = {
  directory: path.join(__dirname, 'migrations')
}

const sharedSeeds = {
  directory: path.join(__dirname, 'seeds')
}

module.exports = {
  development: {
    client: 'pg',
    connection: process.env.DATABASE_URL,
    migrations: sharedMigrations,
    seeds: sharedSeeds
  },
  test: {
    client: 'pg',
    connection: process.env.DATABASE_URL,
    migrations: sharedMigrations,
    seeds: sharedSeeds
  }
}
