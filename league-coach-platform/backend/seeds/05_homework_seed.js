const { faker } = require('@faker-js/faker')

const TAGS = ['micro', 'ganks', 'macro']

const TITLE_BANK = {
  micro: [
    'Auto before you cast',
    'Last hit under tower with caution',
    'Trade only when cooldowns are up',
    'Reset your combo timing in practice tool'
  ],
  ganks: [
    'Add fire to the flame',
    'Gank on the right wave state',
    'Path with vision first',
    'Communicate before you commit'
  ],
  macro: [
    'Crossmap when they show',
    'Preemptive crossmap',
    'Track enemy jungler pathing',
    'Call objectives thirty seconds early'
  ]
}

const DESCRIPTION_BANK = {
  micro: [
    'You auto first because it has more range so you are both higher in dps and can actually land the damage.',
    'Slow down and confirm the minion will die before committing to the animation under an enemy tower.',
    'Only take a trade when your important cooldowns are available, otherwise you are trading down.'
  ],
  ganks: [
    'If you need a teammate to help you gank or fight, wait for some kind of committed action before showing.',
    'Time your gank so the wave is parallel to you on the map or arriving to your lane.',
    'Ping your intent and wait for a response before diving in blind.'
  ],
  macro: [
    'The moment the enemy jungler shows, check their cs and deduce what they have done and what is up next.',
    'When you suspect the enemy is about to take an objective and you are too far away to contest, trade before you lose the information.',
    'Track the enemy jungler pathing on your recording and note it during review.'
  ]
}

const HOMEWORK_PER_STUDENT_MIN = 2
const HOMEWORK_PER_STUDENT_MAX = 6

exports.seed = async function seed(knex) {
  const links = await knex('coachStudentLinks').select('coachId', 'studentId')
  const timestampsByStudent = new Map()

  const timestamps = await knex('timestamps')
    .join('vods', 'vods.id', 'timestamps.vodId')
    .select('timestamps.id as timestampId', 'vods.studentId as studentId')

  timestamps.forEach((row) => {
    const existing = timestampsByStudent.get(row.studentId) || []
    existing.push(row.timestampId)
    timestampsByStudent.set(row.studentId, existing)
  })

  const homeworkItems = []

  links.forEach((link) => {
    const homeworkCount = faker.number.int({ min: HOMEWORK_PER_STUDENT_MIN, max: HOMEWORK_PER_STUDENT_MAX })
    const availableTimestamps = timestampsByStudent.get(link.studentId) || []

    for (let index = 0; index < homeworkCount; index += 1) {
      const tag = faker.helpers.arrayElement(TAGS)
      const sourceTimestampId = availableTimestamps.length > 0
        ? faker.helpers.arrayElement(availableTimestamps)
        : null

      homeworkItems.push({
        studentId: link.studentId,
        coachId: link.coachId,
        sourceTimestampId,
        tag,
        title: faker.helpers.arrayElement(TITLE_BANK[tag]),
        description: faker.helpers.arrayElement(DESCRIPTION_BANK[tag]),
        completed: faker.datatype.boolean({ probability: 0.3 })
      })
    }
  })

  await knex('homework').insert(homeworkItems)
}
