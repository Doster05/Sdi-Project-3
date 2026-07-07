const jwt = require('jsonwebtoken')

const DEFAULT_SECRET = 'league-coach-platform-dev-secret'
const TOKEN_EXPIRY = '7d'

function getSecret() {
  return process.env.JWT_SECRET || DEFAULT_SECRET
}

function signToken(payload) {
  return jwt.sign(payload, getSecret(), { expiresIn: TOKEN_EXPIRY })
}

function verifyToken(token) {
  try {
    return jwt.verify(token, getSecret())
  } catch (error) {
    return null
  }
}

module.exports = {
  signToken,
  verifyToken
}
