exports.up = function up(knex) {
  return knex.schema.createTable('coachStudentLinks', function linksTable(table) {
    table.increments('id').primary()
    table.integer('coachId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.integer('studentId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.timestamp('createdAt').defaultTo(knex.fn.now())
    table.unique(['coachId', 'studentId'])
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('coachStudentLinks')
}
