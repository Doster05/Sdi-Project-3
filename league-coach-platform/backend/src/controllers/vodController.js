const db = require('../db')
const { extractYoutubeVideoId } = require('../utils/youtubeHelper')

async function canCoachAccessStudent(coachId, studentId) {
  const link = await db('coachStudentLinks').where({ coachId, studentId }).first()
  return Boolean(link)
}

async function createVod(req, res) {
  const studentId = req.user.id
  const { title, youtubeUrl, champion, role, description } = req.body

  if (!title || !youtubeUrl) {
    return res.status(400).json({ error: 'title and youtubeUrl are required' })
  }

  const youtubeVideoId = extractYoutubeVideoId(youtubeUrl)

  if (!youtubeVideoId) {
    return res.status(400).json({ error: 'youtubeUrl must be a valid youtube link' })
  }

  const [{ id }] = await db('vods').insert({
    studentId,
    title,
    youtubeUrl,
    youtubeVideoId,
    champion: champion || null,
    role: role || null,
    description: description || null
  }).returning('id')

  const vod = await db('vods').where({ id }).first()

  return res.status(201).json({ vod })
}

async function listMyVods(req, res) {
  const studentId = req.user.id
  const vods = await db('vods').where({ studentId }).orderBy('createdAt', 'desc')
  return res.status(200).json({ vods })
}

async function listStudentVods(req, res) {
  const coachId = req.user.id
  const studentId = Number(req.params.studentId)

  const hasAccess = await canCoachAccessStudent(coachId, studentId)

  if (!hasAccess) {
    return res.status(403).json({ error: 'This student is not connected to your coach account' })
  }

  const vods = await db('vods').where({ studentId }).orderBy('createdAt', 'desc')
  return res.status(200).json({ vods })
}

async function getVodById(req, res) {
  const vodId = Number(req.params.vodId)
  const vod = await db('vods').where({ id: vodId }).first()

  if (!vod) {
    return res.status(404).json({ error: 'Vod not found' })
  }

  if (req.user.role === 'student' && vod.studentId !== req.user.id) {
    return res.status(403).json({ error: 'You do not have access to this vod' })
  }

  if (req.user.role === 'coach') {
    const hasAccess = await canCoachAccessStudent(req.user.id, vod.studentId)
    if (!hasAccess) {
      return res.status(403).json({ error: 'You do not have access to this vod' })
    }
  }

  const timestamps = await db('timestamps').where({ vodId }).orderBy('timestampSeconds', 'asc')

  return res.status(200).json({ vod, timestamps })
}

module.exports = {
  createVod,
  listMyVods,
  listStudentVods,
  getVodById,
  canCoachAccessStudent
}
