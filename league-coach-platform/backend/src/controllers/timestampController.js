const db = require('../db')
const { canCoachAccessStudent } = require('./vodController')

const VALID_CATEGORIES = ['micro', 'macro', 'ganks', 'mental', 'itemization', 'wave-management']

async function createTimestamp(req, res) {
  const coachId = req.user.id
  const vodId = Number(req.params.vodId)
  const { timestampSeconds, category, title, note } = req.body

  if (timestampSeconds === undefined || !category || !title || !note) {
    return res.status(400).json({ error: 'timestampSeconds, category, title and note are required' })
  }

  if (!VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: `category must be one of ${VALID_CATEGORIES.join(', ')}` })
  }

  const vod = await db('vods').where({ id: vodId }).first()

  if (!vod) {
    return res.status(404).json({ error: 'Vod not found' })
  }

  const hasAccess = await canCoachAccessStudent(coachId, vod.studentId)

  if (!hasAccess) {
    return res.status(403).json({ error: 'You do not have access to this student' })
  }

  const [{ id }] = await db('timestamps').insert({
    vodId,
    coachId,
    timestampSeconds,
    category,
    title,
    note
  }).returning('id')

  const timestamp = await db('timestamps').where({ id }).first()

  return res.status(201).json({ timestamp })
}

async function listTimestampsForVod(req, res) {
  const vodId = Number(req.params.vodId)
  const timestamps = await db('timestamps').where({ vodId }).orderBy('timestampSeconds', 'asc')
  return res.status(200).json({ timestamps })
}

module.exports = {
  createTimestamp,
  listTimestampsForVod,
  VALID_CATEGORIES
}
