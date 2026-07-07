const { faker } = require('@faker-js/faker')

const CATEGORIES = ['micro', 'macro', 'ganks', 'mental', 'itemization', 'wave-management']
const TIMESTAMPS_MIN = 1
const TIMESTAMPS_MAX = 4

exports.seed = async function seed(knex) {
  const vods = await knex('vods').select('id', 'studentId')
  const links = await knex('coachStudentLinks').select('coachId', 'studentId')
  const coachByStudent = new Map(links.map((link) => [link.studentId, link.coachId]))

  const timestamps = []

  vods.forEach((vod) => {
    const coachId = coachByStudent.get(vod.studentId)

    if (!coachId) {
      return
    }

    const timestampCount = faker.number.int({ min: TIMESTAMPS_MIN, max: TIMESTAMPS_MAX })

    for (let index = 0; index < timestampCount; index += 1) {
      timestamps.push({
        vodId: vod.id,
        coachId,
        timestampSeconds: faker.number.int({ min: 15, max: 1800 }),
        category: faker.helpers.arrayElement(CATEGORIES),
        title: faker.lorem.sentence({ min: 3, max: 6 }).replace(/\.$/, ''),
        note: faker.lorem.sentences({ min: 1, max: 3 })
      })
    }
  })

  await knex('timestamps').insert(timestamps)
}
