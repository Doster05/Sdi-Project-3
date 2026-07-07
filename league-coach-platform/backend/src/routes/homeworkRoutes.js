const express = require('express')
const homeworkController = require('../controllers/homeworkController')
const { requireAuth, requireRole } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', requireAuth, requireRole('coach'), homeworkController.createHomework)
router.get('/mine', requireAuth, requireRole('student'), homeworkController.listMyHomework)
router.get('/student/:studentId', requireAuth, requireRole('coach'), homeworkController.listStudentHomework)
router.patch('/:homeworkId/complete', requireAuth, requireRole('student'), homeworkController.markHomeworkComplete)

module.exports = router
