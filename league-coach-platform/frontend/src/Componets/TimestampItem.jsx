import '../Styles/SelectedVod.css'

function formatTimestamp(totalSeconds) {
  const safeSeconds = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const seconds = safeSeconds % 60
  const paddedMinutes = String(minutes).padStart(2, '0')
  const paddedSeconds = String(seconds).padStart(2, '0')

  if (hours > 0) {
    return `${hours}:${paddedMinutes}:${paddedSeconds}`
  }

  return `${minutes}:${paddedSeconds}`
}

function TimestampItem({ timestamp, onJumpTo }) {
  return (
    <div className='EntryRow'>
      <div className='TimestampHeader'>
        <span className={`Tag Tag--${timestamp.category}`}>{timestamp.category}</span>
        <button type='button' className='TimestampJumpButton' onClick={() => onJumpTo(timestamp.timestampSeconds)}>
          {formatTimestamp(timestamp.timestampSeconds)}
        </button>
      </div>
      <h3 className='EntryTitle'>{timestamp.title}</h3>
      <p className='EntryDesc'>{timestamp.note}</p>
    </div>
  )
}

export default TimestampItem
