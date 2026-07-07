import { useNavigate } from 'react-router-dom'
import '../Styles/Messages.css'

function ConversationPreview({ conversation }) {
  const navigate = useNavigate()

  return (
    <div className='ConversationPreview' onClick={() => navigate(`/messages/${conversation.id}`)}>
      <div className='ConversationPreviewHeader'>
        <span className='ConversationPreviewName'>{conversation.partner?.username || 'Unknown user'}</span>
        <span className='ConversationPreviewRole'>{conversation.partner?.role}</span>
      </div>
      <p className='ConversationPreviewLastMessage'>
        {conversation.lastMessage ? conversation.lastMessage.content : 'No messages yet'}
      </p>
    </div>
  )
}

export default ConversationPreview
