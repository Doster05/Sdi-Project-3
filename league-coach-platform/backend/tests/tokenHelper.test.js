process.env.JWT_SECRET = 'test-secret'

const { signToken, verifyToken } = require('../src/utils/tokenHelper')

describe('signToken and verifyToken', () => {
  test('produces a token that verifies back to the original payload', () => {
    const token = signToken({ id: 1, role: 'student', username: 'testuser' })
    const decoded = verifyToken(token)

    expect(decoded.id).toBe(1)
    expect(decoded.role).toBe('student')
    expect(decoded.username).toBe('testuser')
  })

  test('returns null for an invalid token', () => {
    expect(verifyToken('not-a-real-token')).toBeNull()
  })

  test('returns null for a tampered token', () => {
    const token = signToken({ id: 2, role: 'coach', username: 'coachuser' })
    const tampered = `${token}tampered`

    expect(verifyToken(tampered)).toBeNull()
  })
})
