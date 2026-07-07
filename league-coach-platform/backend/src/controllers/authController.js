const bcrypt = require('bcryptjs')
const db = require('../db')
const { signToken } = require('../utils/tokenHelper')

const SALT_ROUNDS = 10
const VALID_ROLES = ['student', 'coach']

function sanitizeUser(user) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    summonerName: user.summonerName,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt
  }
}

async function register(req, res) {
  const { username, email, password, role, summonerName } = req.body

  if (!username || !email || !password || !role) {
    return res.status(400).json({ error: 'username, email, password and role are required' })
  }

  if (!VALID_ROLES.includes(role)) {
    return res.status(400).json({ error: 'role must be student or coach' })
  }

  const existing = await db('users').where({ email }).orWhere({ username }).first()

  if (existing) {
    return res.status(409).json({ error: 'A user with that username or email already exists' })
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)

  const [{ id }] = await db('users').insert({
    username,
    email,
    passwordHash,
    role,
    summonerName: summonerName || null
  }).returning('id')

  const user = await db('users').where({ id }).first()
  const token = signToken({ id: user.id, role: user.role, username: user.username })

  return res.status(201).json({ token, user: sanitizeUser(user) })
}

async function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' })
  }

  const user = await db('users').where({ email }).first()

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)

  if (!passwordMatches) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const token = signToken({ id: user.id, role: user.role, username: user.username })

  return res.status(200).json({ token, user: sanitizeUser(user) })
}

async function currentUser(req, res) {
  const user = await db('users').where({ id: req.user.id }).first()

  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }

  return res.status(200).json({ user: sanitizeUser(user) })
}

module.exports = {
  register,
  login,
  currentUser,
  sanitizeUser
}
