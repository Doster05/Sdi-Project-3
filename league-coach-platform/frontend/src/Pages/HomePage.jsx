import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import '../Styles/HomePage.css'

function HomePage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <>
      <title>League Coach Platform</title>
      <div className='HomePageHero'>
        <p className='Eyebrow'>Coaching Reference</p>
        <h1 className='HomePageTitle'>League Coach Platform</h1>
        <p className='HomePageSubtitle'>
          Upload your solo queue vods, get timestamped feedback from your coach, and track every
          piece of homework in one place.
        </p>

        {!user && (
          <div className='HomePageHeroActions'>
            <button className='PrimaryButton' onClick={() => navigate('/register')}>Get Started</button>
            <button className='SecondaryButton' onClick={() => navigate('/login')}>Log In</button>
          </div>
        )}
      </div>

      <div className='HomePageMainContainer'>
        <div className='HomePageCard'>
          <h2 className='HomePageCardTitle'>Upload Your Vods</h2>
          <div className='HomePageDivider' />
          <p className='HomePageCardDesc'>
            Paste a youtube link from your latest ranked game so your coach can review it and leave
            feedback at the exact moment it happened.
          </p>
          <p className='HomePageCardHint'>Paste a link, add context, wait for review</p>
        </div>

        <div className='HomePageCard'>
          <h2 className='HomePageCardTitle'>Timestamped Coaching</h2>
          <div className='HomePageDivider' />
          <p className='HomePageCardDesc'>
            Coaches drop notes directly on the timeline, tagged as micro, macro, or ganks so you
            know exactly what to work on and when it happened.
          </p>
          <p className='HomePageCardHint'>Watch, jump to the timestamp, read the note</p>
        </div>

        <div className='HomePageCard'>
          <h2 className='HomePageCardTitle'>Homework Checklist</h2>
          <div className='HomePageDivider' />
          <p className='HomePageCardDesc'>
            Every note your coach leaves can become a homework item, organized into micro, ganks,
            and macro so you always know your priorities.
          </p>
          <p className='HomePageCardHint'>Review your list, mark items complete, improve</p>
        </div>

        <div className='HomePageCard'>
          <h2 className='HomePageCardTitle'>Talk It Through</h2>
          <div className='HomePageDivider' />
          <p className='HomePageCardDesc'>
            Message your coach directly or compare notes with other students working through the
            same lessons.
          </p>
          <p className='HomePageCardHint'>Start a conversation, ask questions, stay accountable</p>
        </div>
      </div>
    </>
  )
}

export default HomePage
