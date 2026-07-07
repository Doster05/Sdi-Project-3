const { verifyToken } = require('../utils/tokenHelper')

function requireAuth(req, res, next) {
  const header = req.headers.authorization

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing authorization token' })
  }

  const token = header.replace('Bearer ', '')
  const decoded = verifyToken(token)

  if (!decoded) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }

  req.user = decoded
  return next()
}

function requireRole(...allowedRoles) {
  return function roleGate(req, res, next) {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'You do not have access to this resource' })
    }
    return next()
  }
}

module.exports = {
  requireAuth,
  requireRole
}
