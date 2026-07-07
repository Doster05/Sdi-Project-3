import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiGet, apiPost } from '../services/api'
import Loading from '../Componets/Loading'
import ConversationPreview from '../Componets/ConversationPreview'
import '../Styles/Messages.css'

function MessagesPage() {
  const navigate = useNavigate()
  const { user, token } = useAuth()
  const [conversations, setConversations] = useState([])
  const [people, setPeople] = useState([])
  const [selectedPersonId, setSelectedPersonId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadConversations() {
    setLoading(true)
    try {
      const conversationsResponse = await apiGet('/messages/conversations', token)
      setConversations(conversationsResponse.conversations)

      if (user.role === 'student') {
        const [coachesResponse] = await Promise.all([apiGet('/users/my-coaches', token)])
        setPeople(coachesResponse.coaches)
      } else {
        const studentsResponse = await apiGet('/users/my-students', token)
        setPeople(studentsResponse.students)
      }
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadConversations()
  }, [])

  async function handleStartConversation(event) {
    event.preventDefault()
    if (!selectedPersonId) {
      return
    }

    try {
      const response = await apiPost('/messages/conversations', { recipientId: Number(selectedPersonId) }, token)
      navigate(`/messages/${response.conversation.id}`)
    } catch (startError) {
      setError(startError.message)
    }
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className='PageShell'>
      <title>Messages</title>
      <p className='Eyebrow'>Stay Connected</p>
      <h1 className='SectionTitle'>Messages</h1>

      {error && <div className='ErrorBanner'>{error}</div>}

      {people.length > 0 && (
        <form className='NewConversationRow' onSubmit={handleStartConversation}>
          <select
            className='CoachSelect'
            value={selectedPersonId}
            onChange={(event) => setSelectedPersonId(event.target.value)}
          >
            <option value=''>Start a new conversation</option>
            {people.map((person) => (
              <option key={person.id} value={person.id}>{person.username}</option>
            ))}
          </select>
          <button type='submit' className='PrimaryButton'>Message</button>
        </form>
      )}

      <div className='Card'>
        {conversations.length === 0 && <p className='HomeworkEmpty'>No conversations yet.</p>}

        {conversations.map((conversation) => (
          <ConversationPreview key={conversation.id} conversation={conversation} />
        ))}
      </div>
    </div>
  )
}

export default MessagesPage
