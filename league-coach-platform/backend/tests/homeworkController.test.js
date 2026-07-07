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

describe('POST /api/homework', () => {
  test('lets a linked coach assign homework to a student', async () => {
    const coach = await registerUser('coach', 'homeworkcoach')
    const student = await registerUser('student', 'homeworkstudent')

    await db('coachStudentLinks').insert({ coachId: coach.user.id, studentId: student.user.id })

    const response = await request(app)
      .post('/api/homework')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        studentId: student.user.id,
        tag: 'macro',
        title: 'Crossmap when they show',
        description: 'Check their cs the moment the jungler shows on the map'
      })

    expect(response.status).toBe(201)
    expect(response.body.homework.tag).toBe('macro')
    expect(response.body.homework.completed).toBe(false)
  })

  test('rejects an invalid tag', async () => {
    const coach = await registerUser('coach', 'invalidtagcoach')
    const student = await registerUser('student', 'invalidtagstudent')

    await db('coachStudentLinks').insert({ coachId: coach.user.id, studentId: student.user.id })

    const response = await request(app)
      .post('/api/homework')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        studentId: student.user.id,
        tag: 'vision',
        title: 'Invalid tag test',
        description: 'This should fail'
      })

    expect(response.status).toBe(400)
  })
})

describe('GET /api/homework/mine', () => {
  test('groups homework by tag for the checklist view', async () => {
    const coach = await registerUser('coach', 'groupedcoach')
    const student = await registerUser('student', 'groupedstudent')

    await db('coachStudentLinks').insert({ coachId: coach.user.id, studentId: student.user.id })

    await request(app)
      .post('/api/homework')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        studentId: student.user.id,
        tag: 'micro',
        title: 'Auto Q',
        description: 'Auto first so you can land the follow up damage'
      })

    await request(app)
      .post('/api/homework')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        studentId: student.user.id,
        tag: 'ganks',
        title: 'Add fire to the flame',
        description: 'Wait for committed action before showing'
      })

    const response = await request(app)
      .get('/api/homework/mine')
      .set('Authorization', `Bearer ${student.token}`)

    expect(response.status).toBe(200)
    expect(response.body.grouped.micro).toHaveLength(1)
    expect(response.body.grouped.ganks).toHaveLength(1)
    expect(response.body.grouped.macro).toHaveLength(0)
  })
})

describe('PATCH /api/homework/:homeworkId/complete', () => {
  test('lets a student mark their own homework complete', async () => {
    const coach = await registerUser('coach', 'completecoach')
    const student = await registerUser('student', 'completestudent')

    await db('coachStudentLinks').insert({ coachId: coach.user.id, studentId: student.user.id })

    const createResponse = await request(app)
      .post('/api/homework')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        studentId: student.user.id,
        tag: 'macro',
        title: 'Preemptive crossmap',
        description: 'Trade before you lose the information'
      })

    const homeworkId = createResponse.body.homework.id

    const completeResponse = await request(app)
      .patch(`/api/homework/${homeworkId}/complete`)
      .set('Authorization', `Bearer ${student.token}`)

    expect(completeResponse.status).toBe(200)
    expect(completeResponse.body.homework.completed).toBe(true)
  })

  test('blocks a student from completing another students homework', async () => {
    const coach = await registerUser('coach', 'blockedcoach')
    const studentOne = await registerUser('student', 'studentone')
    const studentTwo = await registerUser('student', 'studenttwo')

    await db('coachStudentLinks').insert({ coachId: coach.user.id, studentId: studentOne.user.id })

    const createResponse = await request(app)
      .post('/api/homework')
      .set('Authorization', `Bearer ${coach.token}`)
      .send({
        studentId: studentOne.user.id,
        tag: 'micro',
        title: 'Only for student one',
        description: 'This belongs to student one'
      })

    const homeworkId = createResponse.body.homework.id

    const completeResponse = await request(app)
      .patch(`/api/homework/${homeworkId}/complete`)
      .set('Authorization', `Bearer ${studentTwo.token}`)

    expect(completeResponse.status).toBe(403)
  })
})
