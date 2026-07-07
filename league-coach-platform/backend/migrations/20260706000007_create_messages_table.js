exports.up = function up(knex) {
  return knex.schema.createTable('messages', function messagesTable(table) {
    table.increments('id').primary()
    table.integer('conversationId').unsigned().notNullable().references('id').inTable('conversations').onDelete('CASCADE')
    table.integer('senderId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.text('content').notNullable()
    table.timestamp('createdAt').defaultTo(knex.fn.now())
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('messages')
}
