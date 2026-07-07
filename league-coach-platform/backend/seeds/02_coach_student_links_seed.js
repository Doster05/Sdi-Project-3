const { faker } = require('@faker-js/faker')

exports.seed = async function seed(knex) {
  const coaches = await knex('users').where({ role: 'coach' }).select('id')
  const students = await knex('users').where({ role: 'student' }).select('id')

  const links = []

  students.forEach((student) => {
    const assignedCoach = faker.helpers.arrayElement(coaches)
    links.push({ coachId: assignedCoach.id, studentId: student.id })
  })

  await knex('coachStudentLinks').insert(links)
}
