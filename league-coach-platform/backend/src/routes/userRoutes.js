const express = require('express')
const userController = require('../controllers/userController')
const { requireAuth, requireRole } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/coaches', requireAuth, userController.listCoaches)
router.get('/my-students', requireAuth, requireRole('coach'), userController.listMyStudents)
router.get('/my-coaches', requireAuth, requireRole('student'), userController.listMyCoaches)
router.post('/link-coach', requireAuth, requireRole('student'), userController.linkStudentToCoach)

module.exports = router
