const express = require('express')
const vodController = require('../controllers/vodController')
const timestampController = require('../controllers/timestampController')
const { requireAuth, requireRole } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', requireAuth, requireRole('student'), vodController.createVod)
router.get('/mine', requireAuth, requireRole('student'), vodController.listMyVods)
router.get('/student/:studentId', requireAuth, requireRole('coach'), vodController.listStudentVods)
router.get('/:vodId', requireAuth, vodController.getVodById)
router.post('/:vodId/timestamps', requireAuth, requireRole('coach'), timestampController.createTimestamp)
router.get('/:vodId/timestamps', requireAuth, timestampController.listTimestampsForVod)

module.exports = router
