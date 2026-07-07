exports.up = function up(knex) {
  return knex.schema.createTable('timestamps', function timestampsTable(table) {
    table.increments('id').primary()
    table.integer('vodId').unsigned().notNullable().references('id').inTable('vods').onDelete('CASCADE')
    table.integer('coachId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.integer('timestampSeconds').notNullable()
    table.string('category').notNullable()
    table.string('title').notNullable()
    table.text('note').notNullable()
    table.timestamp('createdAt').defaultTo(knex.fn.now())
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('timestamps')
}
