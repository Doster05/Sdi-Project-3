const db = require('../db')

function orderParticipants(userIdOne, userIdTwo) {
  return userIdOne < userIdTwo ? [userIdOne, userIdTwo] : [userIdTwo, userIdOne]
}

async function findOrCreateConversation(userIdOne, userIdTwo) {
  const [participantOneId, participantTwoId] = orderParticipants(userIdOne, userIdTwo)

  let conversation = await db('conversations').where({ participantOneId, participantTwoId }).first()

  if (!conversation) {
    const [{ id }] = await db('conversations').insert({ participantOneId, participantTwoId }).returning('id')
    conversation = await db('conversations').where({ id }).first()
  }

  return conversation
}

async function listConversations(req, res) {
  const userId = req.user.id

  const conversations = await db('conversations')
    .where({ participantOneId: userId })
    .orWhere({ participantTwoId: userId })
    .orderBy('createdAt', 'desc')

  const withPartners = await Promise.all(
    conversations.map(async (conversation) => {
      const partnerId = conversation.participantOneId === userId
        ? conversation.participantTwoId
        : conversation.participantOneId

      const partner = await db('users').where({ id: partnerId }).first()
      const lastMessage = await db('messages')
        .where({ conversationId: conversation.id })
        .orderBy('createdAt', 'desc')
        .first()

      return {
        id: conversation.id,
        partner: partner
          ? { id: partner.id, username: partner.username, role: partner.role }
          : null,
        lastMessage: lastMessage || null
      }
    })
  )

  return res.status(200).json({ conversations: withPartners })
}

async function startConversation(req, res) {
  const userId = req.user.id
  const { recipientId } = req.body

  if (!recipientId) {
    return res.status(400).json({ error: 'recipientId is required' })
  }

  if (Number(recipientId) === userId) {
    return res.status(400).json({ error: 'You cannot start a conversation with yourself' })
  }

  const recipient = await db('users').where({ id: recipientId }).first()

  if (!recipient) {
    return res.status(404).json({ error: 'Recipient not found' })
  }

  const conversation = await findOrCreateConversation(userId, Number(recipientId))

  return res.status(201).json({ conversation })
}

async function getMessagesForConversation(req, res) {
  const userId = req.user.id
  const conversationId = Number(req.params.conversationId)

  const conversation = await db('conversations').where({ id: conversationId }).first()

  if (!conversation) {
    return res.status(404).json({ error: 'Conversation not found' })
  }

  if (conversation.participantOneId !== userId && conversation.participantTwoId !== userId) {
    return res.status(403).json({ error: 'You do not have access to this conversation' })
  }

  const messages = await db('messages').where({ conversationId }).orderBy('createdAt', 'asc')

  return res.status(200).json({ messages })
}

async function sendMessage(req, res) {
  const senderId = req.user.id
  const conversationId = Number(req.params.conversationId)
  const { content } = req.body

  if (!content || !content.trim()) {
    return res.status(400).json({ error: 'content is required' })
  }

  const conversation = await db('conversations').where({ id: conversationId }).first()

  if (!conversation) {
    return res.status(404).json({ error: 'Conversation not found' })
  }

  if (conversation.participantOneId !== senderId && conversation.participantTwoId !== senderId) {
    return res.status(403).json({ error: 'You do not have access to this conversation' })
  }

  const [{ id }] = await db('messages').insert({ conversationId, senderId, content: content.trim() }).returning('id')
  const message = await db('messages').where({ id }).first()

  return res.status(201).json({ message })
}

module.exports = {
  listConversations,
  startConversation,
  getMessagesForConversation,
  sendMessage,
  findOrCreateConversation
}
