const request = require('supertest')
const { resetDatabase, closeDatabase } = require('./testDb')
const createApp = require('../src/app')

const app = createApp()

async function registerUser(role, username) {
  const response = await request(app).post('/api/auth/register').send({
    username,
    email: `${username}@example.com`,
    password: 'securepassword',
    role
  })

  return { token: response.body.token, user: response.body.user }
}

beforeEach(async () => {
  await resetDatabase()
})

afterAll(async () => {
  await closeDatabase()
})

describe('POST /api/messages/conversations', () => {
  test('creates a conversation between a student and a coach', async () => {
    const student = await registerUser('student', 'chatstudent')
    const coach = await registerUser('coach', 'chatcoach')

    const response = await request(app)
      .post('/api/messages/conversations')
      .set('Authorization', `Bearer ${student.token}`)
      .send({ recipientId: coach.user.id })

    expect(response.status).toBe(201)
    expect(response.body.conversation.id).toBeDefined()
  })

  test('reuses an existing conversation instead of duplicating it', async () => {
    const studentOne = await registerUser('student', 'reusestudentone')
    const studentTwo = await registerUser('student', 'reusestudenttwo')

    const first = await request(app)
      .post('/api/messages/conversations')
      .set('Authorization', `Bearer ${studentOne.token}`)
      .send({ recipientId: studentTwo.user.id })

    const second = await request(app)
      .post('/api/messages/conversations')
      .set('Authorization', `Bearer ${studentTwo.token}`)
      .send({ recipientId: studentOne.user.id })

    expect(first.body.conversation.id).toBe(second.body.conversation.id)
  })

  test('rejects starting a conversation with yourself', async () => {
    const student = await registerUser('student', 'selfchatstudent')

    const response = await request(app)
      .post('/api/messages/conversations')
      .set('Authorization', `Bearer ${student.token}`)
      .send({ recipientId: student.user.id })

    expect(response.status).toBe(400)
  })
})

describe('POST /api/messages/conversations/:conversationId/messages', () => {
  test('lets a participant send a message', async () => {
    const student = await registerUser('student', 'sendstudent')
    const coach = await registerUser('coach', 'sendcoach')

    const conversationResponse = await request(app)
      .post('/api/messages/conversations')
      .set('Authorization', `Bearer ${student.token}`)
      .send({ recipientId: coach.user.id })

    const conversationId = conversationResponse.body.conversation.id

    const messageResponse = await request(app)
      .post(`/api/messages/conversations/${conversationId}/messages`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ content: 'Can you review my last game' })

    expect(messageResponse.status).toBe(201)
    expect(messageResponse.body.message.content).toBe('Can you review my last game')
  })

  test('blocks a non participant from sending a message', async () => {
    const student = await registerUser('student', 'privatestudent')
    const coach = await registerUser('coach', 'privatecoach')
    const outsider = await registerUser('student', 'outsiderstudent')

    const conversationResponse = await request(app)
      .post('/api/messages/conversations')
      .set('Authorization', `Bearer ${student.token}`)
      .send({ recipientId: coach.user.id })

    const conversationId = conversationResponse.body.conversation.id

    const messageResponse = await request(app)
      .post(`/api/messages/conversations/${conversationId}/messages`)
      .set('Authorization', `Bearer ${outsider.token}`)
      .send({ content: 'I should not be able to send this' })

    expect(messageResponse.status).toBe(403)
  })
})
