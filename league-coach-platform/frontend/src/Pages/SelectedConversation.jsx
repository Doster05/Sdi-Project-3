import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiGet, apiPost } from '../services/api'
import Loading from '../Componets/Loading'
import '../Styles/SelectedConversation.css'

function SelectedConversation() {
  const { conversationId } = useParams()
  const { user, token } = useAuth()
  const [messages, setMessages] = useState([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  async function loadMessages() {
    try {
      const response = await apiGet(`/messages/conversations/${conversationId}/messages`, token)
      setMessages(response.messages)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMessages()
    const interval = setInterval(loadMessages, 4000)
    return () => clearInterval(interval)
  }, [conversationId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend(event) {
    event.preventDefault()
    if (!content.trim()) {
      return
    }

    setSending(true)
    try {
      await apiPost(`/messages/conversations/${conversationId}/messages`, { content }, token)
      setContent('')
      loadMessages()
    } catch (sendError) {
      setError(sendError.message)
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className='PageShell'>
      <title>Conversation</title>

      {error && <div className='ErrorBanner'>{error}</div>}

      <div className='Card ChatCard'>
        <div className='ChatMessages'>
          {messages.map((message) => (
            <div
              key={message.id}
              className={message.senderId === user.id ? 'ChatBubble ChatBubbleMine' : 'ChatBubble'}
            >
              <p className='ChatBubbleText'>{message.content}</p>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form className='ChatInputRow' onSubmit={handleSend}>
          <input
            type='text'
            placeholder='Type a message'
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
          <button type='submit' className='PrimaryButton' disabled={sending}>Send</button>
        </form>
      </div>
    </div>
  )
}

export default SelectedConversation
