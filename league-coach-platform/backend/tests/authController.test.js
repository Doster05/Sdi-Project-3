const request = require('supertest')
const { resetDatabase, closeDatabase } = require('./testDb')
const createApp = require('../src/app')

const app = createApp()

beforeEach(async () => {
  await resetDatabase()
})

afterAll(async () => {
  await closeDatabase()
})

describe('POST /api/auth/register', () => {
  test('creates a new student account and returns a token', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'summonerone',
      email: 'summonerone@example.com',
      password: 'securepassword',
      role: 'student'
    })

    expect(response.status).toBe(201)
    expect(response.body.token).toBeDefined()
    expect(response.body.user.username).toBe('summonerone')
    expect(response.body.user.passwordHash).toBeUndefined()
  })

  test('rejects registration with an invalid role', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'badrole',
      email: 'badrole@example.com',
      password: 'securepassword',
      role: 'admin'
    })

    expect(response.status).toBe(400)
  })

  test('rejects a duplicate email', async () => {
    await request(app).post('/api/auth/register').send({
      username: 'firstuser',
      email: 'duplicate@example.com',
      password: 'securepassword',
      role: 'student'
    })

    const response = await request(app).post('/api/auth/register').send({
      username: 'seconduser',
      email: 'duplicate@example.com',
      password: 'securepassword',
      role: 'student'
    })

    expect(response.status).toBe(409)
  })
})

describe('POST /api/auth/login', () => {
  test('logs in with correct credentials', async () => {
    await request(app).post('/api/auth/register').send({
      username: 'loginuser',
      email: 'loginuser@example.com',
      password: 'securepassword',
      role: 'coach'
    })

    const response = await request(app).post('/api/auth/login').send({
      email: 'loginuser@example.com',
      password: 'securepassword'
    })

    expect(response.status).toBe(200)
    expect(response.body.token).toBeDefined()
  })

  test('rejects an incorrect password', async () => {
    await request(app).post('/api/auth/register').send({
      username: 'wrongpassuser',
      email: 'wrongpass@example.com',
      password: 'securepassword',
      role: 'coach'
    })

    const response = await request(app).post('/api/auth/login').send({
      email: 'wrongpass@example.com',
      password: 'incorrectpassword'
    })

    expect(response.status).toBe(401)
  })
})

describe('GET /api/auth/me', () => {
  test('requires a valid token', async () => {
    const response = await request(app).get('/api/auth/me')
    expect(response.status).toBe(401)
  })

  test('returns the current user when authenticated', async () => {
    const registerResponse = await request(app).post('/api/auth/register').send({
      username: 'meuser',
      email: 'meuser@example.com',
      password: 'securepassword',
      role: 'student'
    })

    const token = registerResponse.body.token

    const response = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`)

    expect(response.status).toBe(200)
    expect(response.body.user.username).toBe('meuser')
  })
})
