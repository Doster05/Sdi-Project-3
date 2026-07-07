const request = require('supertest')
const { resetDatabase, closeDatabase, db } = require('./testDb')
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

describe('POST /api/vods', () => {
  test('lets a student upload a valid youtube link', async () => {
    const student = await registerUser('student', 'vodstudent')

    const response = await request(app)
      .post('/api/vods')
      .set('Authorization', `Bearer ${student.token}`)
      .send({
        title: 'Jinx adc vs Kaisa',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        champion: 'Jinx',
        role: 'adc'
      })

    expect(response.status).toBe(201)
    expect(response.body.vod.youtubeVideoId).toBe('dQw4w9WgXcQ')
  })

  test('rejects an invalid youtube link', async () => {
    const student = await registerUser('student', 'badlinkstudent')

    const response = await request(app)
      .post('/api/vods')
      .set('Authorization', `Bearer ${student.token}`)
      .send({
        title: 'Bad link',
        youtubeUrl: 'https://www.notyoutube.com/watch?v=123'
      })

    expect(response.status).toBe(400)
  })

  test('rejects a coach from uploading a vod', async () => {
    const coach = await registerUser('coach', 'vodcoach')

    const response = await request(app)
      .post('/api/vods')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        title: 'Coaches cannot upload',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      })

    expect(response.status).toBe(403)
  })
})

describe('POST /api/vods/:vodId/timestamps', () => {
  test('lets a linked coach leave a timestamp on a student vod', async () => {
    const coach = await registerUser('coach', 'timestampcoach')
    const student = await registerUser('student', 'timestampstudent')

    await db('coachStudentLinks').insert({ coachId: coach.user.id, studentId: student.user.id })

    const vodResponse = await request(app)
      .post('/api/vods')
      .set('Authorization', `Bearer ${student.token}`)
      .send({
        title: 'Lee Sin jungle review',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      })

    const vodId = vodResponse.body.vod.id

    const timestampResponse = await request(app)
      .post(`/api/vods/${vodId}/timestamps`)
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        timestampSeconds: 245,
        category: 'ganks',
        title: 'Gank on the right wave state',
        note: 'Wait for the wave to be parallel before showing up in lane'
      })

    expect(timestampResponse.status).toBe(201)
    expect(timestampResponse.body.timestamp.category).toBe('ganks')
  })

  test('blocks a coach who is not linked to the student', async () => {
    const coach = await registerUser('coach', 'unlinkedcoach')
    const student = await registerUser('student', 'unlinkedstudent')

    const vodResponse = await request(app)
      .post('/api/vods')
      .set('Authorization', `Bearer ${student.token}`)
      .send({
        title: 'Unlinked coach test',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      })

    const vodId = vodResponse.body.vod.id

    const timestampResponse = await request(app)
      .post(`/api/vods/${vodId}/timestamps`)
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        timestampSeconds: 60,
        category: 'micro',
        title: 'Should be blocked',
        note: 'This coach has no relationship with the student'
      })

    expect(timestampResponse.status).toBe(403)
  })
})
