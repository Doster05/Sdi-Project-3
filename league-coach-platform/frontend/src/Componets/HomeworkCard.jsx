import '../Styles/Homework.css'

function HomeworkCard({ item, onComplete }) {
  return (
    <div className='EntryRow'>
      <span className={`Tag Tag--${item.tag}`}>{item.tag}</span>
      <h3 className='EntryTitle'>{item.title}</h3>
      <p className='EntryDesc'>{item.description}</p>

      {onComplete && (
        <button
          type='button'
          className={item.completed ? 'HomeworkCompleteBadge' : 'SecondaryButton HomeworkCompleteButton'}
          onClick={() => !item.completed && onComplete(item.id)}
          disabled={item.completed}
        >
          {item.completed ? 'Completed' : 'Mark Complete'}
        </button>
      )}
    </div>
  )
}

export default HomeworkCard
