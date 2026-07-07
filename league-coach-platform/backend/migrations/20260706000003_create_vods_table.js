exports.up = function up(knex) {
  return knex.schema.createTable('vods', function vodsTable(table) {
    table.increments('id').primary()
    table.integer('studentId').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.string('title').notNullable()
    table.string('youtubeUrl').notNullable()
    table.string('youtubeVideoId').notNullable()
    table.string('champion')
    table.string('role')
    table.text('description')
    table.timestamp('createdAt').defaultTo(knex.fn.now())
  })
}

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('vods')
}
