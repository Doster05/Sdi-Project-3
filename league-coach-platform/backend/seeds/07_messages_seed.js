const { faker } = require('@faker-js/faker')

const MESSAGES_PER_CONVERSATION_MIN = 2
const MESSAGES_PER_CONVERSATION_MAX = 8

exports.seed = async function seed(knex) {
  const conversations = await knex('conversations').select('id', 'participantOneId', 'participantTwoId')
  const messages = []

  conversations.forEach((conversation) => {
    const messageCount = faker.number.int({
      min: MESSAGES_PER_CONVERSATION_MIN,
      max: MESSAGES_PER_CONVERSATION_MAX
    })

    for (let index = 0; index < messageCount; index += 1) {
      const senderId = index % 2 === 0 ? conversation.participantOneId : conversation.participantTwoId

      messages.push({
        conversationId: conversation.id,
        senderId,
        content: faker.lorem.sentence({ min: 4, max: 14 })
      })
    }
  })

  await knex('messages').insert(messages)
}
