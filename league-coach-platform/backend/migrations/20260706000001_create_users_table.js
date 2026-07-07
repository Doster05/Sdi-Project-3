exports.up = function up(knex) {
  return knex.schema.createTable('users', function usersTable(table) {
    table.increments('id').primary()
    table.string('username').notNullable().unique()
    table.string('email').notNullable().unique()
    table.string('passwordHash').notNullable()
    table.string('role').notNullable()
    table.string('summonerName')
    table.string('avatarUrl')
    table.timestamp('createdAt').defaultTo(knex.fn.now())
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('users')
}
