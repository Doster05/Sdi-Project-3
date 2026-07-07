const db = require('../db')
const { sanitizeUser } = require('./authController')

async function listCoaches(req, res) {
  const coaches = await db('users').where({ role: 'coach' }).select()
  return res.status(200).json({ coaches: coaches.map(sanitizeUser) })
}

async function listMyStudents(req, res) {
  const coachId = req.user.id

  const students = await db('coachStudentLinks')
    .join('users', 'users.id', 'coachStudentLinks.studentId')
    .where('coachStudentLinks.coachId', coachId)
    .select('users.*')

  return res.status(200).json({ students: students.map(sanitizeUser) })
}

async function listMyCoaches(req, res) {
  const studentId = req.user.id

  const coaches = await db('coachStudentLinks')
    .join('users', 'users.id', 'coachStudentLinks.coachId')
    .where('coachStudentLinks.studentId', studentId)
    .select('users.*')

  return res.status(200).json({ coaches: coaches.map(sanitizeUser) })
}

async function linkStudentToCoach(req, res) {
  const studentId = req.user.id
  const { coachId } = req.body

  if (!coachId) {
    return res.status(400).json({ error: 'coachId is required' })
  }

  const coach = await db('users').where({ id: coachId, role: 'coach' }).first()

  if (!coach) {
    return res.status(404).json({ error: 'Coach not found' })
  }

  const existingLink = await db('coachStudentLinks').where({ coachId, studentId }).first()

  if (existingLink) {
    return res.status(409).json({ error: 'You are already connected with this coach' })
  }

  await db('coachStudentLinks').insert({ coachId, studentId })

  return res.status(201).json({ message: 'Coach connected successfully' })
}

module.exports = {
  listCoaches,
  listMyStudents,
  listMyCoaches,
  linkStudentToCoach
}
