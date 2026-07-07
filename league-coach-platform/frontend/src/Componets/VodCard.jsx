import { useNavigate } from 'react-router-dom'
import '../Styles/VodCard.css'

function VodCard({ vod }) {
  const navigate = useNavigate()

  return (
    <div className='VodCard' onClick={() => navigate(`/vods/${vod.id}`)}>
      <img
        className='VodCardThumbnail'
        src={`https://img.youtube.com/vi/${vod.youtubeVideoId}/mqdefault.jpg`}
        alt={vod.title}
      />
      <div className='VodCardBody'>
        <h3 className='VodCardTitle'>{vod.title}</h3>
        <p className='VodCardMeta'>
          {vod.champion || 'Unspecified champion'} {vod.role ? `· ${vod.role}` : ''}
        </p>
      </div>
    </div>
  )
}

export default VodCard
