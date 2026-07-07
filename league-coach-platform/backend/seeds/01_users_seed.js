const bcrypt = require('bcryptjs')
const { faker } = require('@faker-js/faker')

const SALT_ROUNDS = 10
const COACH_COUNT = 4
const STUDENT_COUNT = 12

function buildUser(role) {
  const username = faker.internet.username().toLowerCase()
  return {
    username,
    email: faker.internet.email({ firstName: username }).toLowerCase(),
    role,
    summonerName: faker.word.words({ count: { min: 1, max: 2 } }).replace(/\s+/g, ''),
    avatarUrl: faker.image.avatar()
  }
}

exports.seed = async function seed(knex) {
  await knex('messages').del()
  await knex('conversations').del()
  await knex('homework').del()
  await knex('timestamps').del()
  await knex('vods').del()
  await knex('coachStudentLinks').del()
  await knex('users').del()

  const passwordHash = await bcrypt.hash('password123', SALT_ROUNDS)

  const coaches = Array.from({ length: COACH_COUNT }, () => ({
    ...buildUser('coach'),
    passwordHash
  }))

  const students = Array.from({ length: STUDENT_COUNT }, () => ({
    ...buildUser('student'),
    passwordHash
  }))

  await knex('users').insert([...coaches, ...students])
}
