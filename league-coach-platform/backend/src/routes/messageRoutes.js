const express = require('express')
const messageController = require('../controllers/messageController')
const { requireAuth } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/conversations', requireAuth, messageController.listConversations)
router.post('/conversations', requireAuth, messageController.startConversation)
router.get('/conversations/:conversationId/messages', requireAuth, messageController.getMessagesForConversation)
router.post('/conversations/:conversationId/messages', requireAuth, messageController.sendMessage)

module.exports = router
