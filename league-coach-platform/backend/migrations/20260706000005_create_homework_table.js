exports.up = function up(knex) {
  return knex.schema.createTable('homework', function homeworkTable(table) {
    table.increments('id').primary()
    table.integer('studentId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.integer('coachId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.integer('sourceTimestampId').unsigned().references('id').inTable('timestamps').onDelete('SET NULL')
    table.string('tag').notNullable()
    table.string('title').notNullable()
    table.text('description').notNullable()
    table.boolean('completed').notNullable().defaultTo(false)
    table.timestamp('createdAt').defaultTo(knex.fn.now())
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('homework')
}
