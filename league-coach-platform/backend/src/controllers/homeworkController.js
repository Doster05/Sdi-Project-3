const db = require('../db')
const { canCoachAccessStudent } = require('./vodController')

const VALID_TAGS = ['micro', 'ganks', 'macro']

async function createHomework(req, res) {
  const coachId = req.user.id
  const { studentId, sourceTimestampId, tag, title, description } = req.body

  if (!studentId || !tag || !title || !description) {
    return res.status(400).json({ error: 'studentId, tag, title and description are required' })
  }

  if (!VALID_TAGS.includes(tag)) {
    return res.status(400).json({ error: `tag must be one of ${VALID_TAGS.join(', ')}` })
  }

  const hasAccess = await canCoachAccessStudent(coachId, studentId)

  if (!hasAccess) {
    return res.status(403).json({ error: 'You do not have access to this student' })
  }

  const [{ id }] = await db('homework').insert({
    studentId,
    coachId,
    sourceTimestampId: sourceTimestampId || null,
    tag,
    title,
    description,
    completed: false
  }).returning('id')

  const homeworkItem = await db('homework').where({ id }).first()

  return res.status(201).json({ homework: homeworkItem })
}

async function listMyHomework(req, res) {
  const studentId = req.user.id

  const homeworkItems = await db('homework')
    .where({ studentId })
    .orderBy('createdAt', 'desc')

  const grouped = {
    micro: homeworkItems.filter((item) => item.tag === 'micro'),
    ganks: homeworkItems.filter((item) => item.tag === 'ganks'),
    macro: homeworkItems.filter((item) => item.tag === 'macro')
  }

  return res.status(200).json({ homework: homeworkItems, grouped })
}

async function listStudentHomework(req, res) {
  const coachId = req.user.id
  const studentId = Number(req.params.studentId)

  const hasAccess = await canCoachAccessStudent(coachId, studentId)

  if (!hasAccess) {
    return res.status(403).json({ error: 'This student is not connected to your coach account' })
  }

  const homeworkItems = await db('homework').where({ studentId }).orderBy('createdAt', 'desc')

  return res.status(200).json({ homework: homeworkItems })
}

async function markHomeworkComplete(req, res) {
  const studentId = req.user.id
  const homeworkId = Number(req.params.homeworkId)

  const homeworkItem = await db('homework').where({ id: homeworkId }).first()

  if (!homeworkItem) {
    return res.status(404).json({ error: 'Homework item not found' })
  }

  if (homeworkItem.studentId !== studentId) {
    return res.status(403).json({ error: 'You do not have access to this homework item' })
  }

  await db('homework').where({ id: homeworkId }).update({ completed: true })
  const updated = await db('homework').where({ id: homeworkId }).first()

  return res.status(200).json({ homework: updated })
}

module.exports = {
  createHomework,
  listMyHomework,
  listStudentHomework,
  markHomeworkComplete
}
