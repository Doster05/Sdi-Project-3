const { faker } = require('@faker-js/faker')

function orderParticipants(userIdOne, userIdTwo) {
  return userIdOne < userIdTwo ? [userIdOne, userIdTwo] : [userIdTwo, userIdOne]
}

exports.seed = async function seed(knex) {
  const links = await knex('coachStudentLinks').select('coachId', 'studentId')
  const students = await knex('users').where({ role: 'student' }).select('id')

  const pairs = new Set()
  const conversations = []

  links.forEach((link) => {
    const [participantOneId, participantTwoId] = orderParticipants(link.coachId, link.studentId)
    const key = `${participantOneId}-${participantTwoId}`

    if (!pairs.has(key)) {
      pairs.add(key)
      conversations.push({ participantOneId, participantTwoId })
    }
  })

  const studentPairCount = Math.min(6, Math.floor(students.length / 2))

  for (let index = 0; index < studentPairCount; index += 1) {
    const shuffled = faker.helpers.shuffle(students)
    const [studentOne, studentTwo] = shuffled

    if (!studentOne || !studentTwo || studentOne.id === studentTwo.id) {
      continue
    }

    const [participantOneId, participantTwoId] = orderParticipants(studentOne.id, studentTwo.id)
    const key = `${participantOneId}-${participantTwoId}`

    if (!pairs.has(key)) {
      pairs.add(key)
      conversations.push({ participantOneId, participantTwoId })
    }
  }

  await knex('conversations').insert(conversations)
}
