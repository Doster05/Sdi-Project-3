exports.up = function up(knex) {
  return knex.schema.createTable('conversations', function conversationsTable(table) {
    table.increments('id').primary()
    table.integer('participantOneId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.integer('participantTwoId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.timestamp('createdAt').defaultTo(knex.fn.now())
    table.unique(['participantOneId', 'participantTwoId'])
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('conversations')
}
