const { faker } = require('@faker-js/faker')

const CHAMPIONS = ['Ahri', 'Lee Sin', 'Jinx', 'Thresh', 'Renekton', 'Orianna', 'Kaisa', 'Nautilus', 'Yasuo', 'Azir']
const ROLES = ['top', 'jungle', 'mid', 'adc', 'support']
const VODS_PER_STUDENT_MIN = 2
const VODS_PER_STUDENT_MAX = 5

function buildFakeYoutubeVideoId() {
  return faker.string.alphanumeric({ length: 11 })
}

exports.seed = async function seed(knex) {
  const students = await knex('users').where({ role: 'student' }).select('id')
  const vods = []

  students.forEach((student) => {
    const vodCount = faker.number.int({ min: VODS_PER_STUDENT_MIN, max: VODS_PER_STUDENT_MAX })

    for (let index = 0; index < vodCount; index += 1) {
      const champion = faker.helpers.arrayElement(CHAMPIONS)
      const role = faker.helpers.arrayElement(ROLES)
      const youtubeVideoId = buildFakeYoutubeVideoId()

      vods.push({
        studentId: student.id,
        title: `${champion} ${role} vs ${faker.helpers.arrayElement(CHAMPIONS)}`,
        youtubeUrl: `https://www.youtube.com/watch?v=${youtubeVideoId}`,
        youtubeVideoId,
        champion,
        role,
        description: faker.lorem.sentences({ min: 1, max: 2 })
      })
    }
  })

  await knex('vods').insert(vods)
}
