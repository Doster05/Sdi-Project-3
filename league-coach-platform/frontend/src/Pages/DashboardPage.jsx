import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiGet, apiPost } from '../services/api'
import Loading from '../Componets/Loading'
import VodCard from '../Componets/VodCard'
import '../Styles/Dashboard.css'

function StudentDashboard({ token }) {
  const [vods, setVods] = useState([])
  const [coaches, setCoaches] = useState([])
  const [availableCoaches, setAvailableCoaches] = useState([])
  const [selectedCoachId, setSelectedCoachId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadDashboardData() {
    setLoading(true)
    try {
      const [vodsResponse, coachesResponse, allCoachesResponse] = await Promise.all([
        apiGet('/vods/mine', token),
        apiGet('/users/my-coaches', token),
        apiGet('/users/coaches', token)
      ])

      setVods(vodsResponse.vods)
      setCoaches(coachesResponse.coaches)
      setAvailableCoaches(allCoachesResponse.coaches)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function handleConnectCoach(event) {
    event.preventDefault()
    if (!selectedCoachId) {
      return
    }

    try {
      await apiPost('/users/link-coach', { coachId: Number(selectedCoachId) }, token)
      setSelectedCoachId('')
      loadDashboardData()
    } catch (connectError) {
      setError(connectError.message)
    }
  }

  if (loading) {
    return <Loading />
  }

  const linkedCoachIds = new Set(coaches.map((coach) => coach.id))
  const unlinkedCoaches = availableCoaches.filter((coach) => !linkedCoachIds.has(coach.id))

  return (
    <>
      {error && <div className='ErrorBanner'>{error}</div>}

      <div className='Card DashboardSection'>
        <h2 className='SectionTitle'>Your Coaches</h2>

        {coaches.length === 0 && <p className='HomeworkEmpty'>You are not connected with a coach yet.</p>}

        <div className='CoachList'>
          {coaches.map((coach) => (
            <div key={coach.id} className='CoachListItem'>
              <span className='CoachListName'>{coach.username}</span>
              <span className='CoachListSummoner'>{coach.summonerName}</span>
            </div>
          ))}
        </div>

        {unlinkedCoaches.length > 0 && (
          <form className='NewConversationRow' onSubmit={handleConnectCoach}>
            <select
              className='CoachSelect'
              value={selectedCoachId}
              onChange={(event) => setSelectedCoachId(event.target.value)}
            >
              <option value=''>Connect with a coach</option>
              {unlinkedCoaches.map((coach) => (
                <option key={coach.id} value={coach.id}>{coach.username}</option>
              ))}
            </select>
            <button type='submit' className='PrimaryButton'>Connect</button>
          </form>
        )}
      </div>

      <div className='Card DashboardSection'>
        <h2 className='SectionTitle'>Your Recent Vods</h2>

        {vods.length === 0 && <p className='HomeworkEmpty'>You have not uploaded any vods yet.</p>}

        <div className='VodGrid'>
          {vods.slice(0, 6).map((vod) => (
            <VodCard key={vod.id} vod={vod} />
          ))}
        </div>
      </div>
    </>
  )
}

function CoachDashboard({ token }) {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadStudents() {
      try {
        const response = await apiGet('/users/my-students', token)
        setStudents(response.students)
      } catch (loadError) {
        setError(loadError.message)
      } finally {
        setLoading(false)
      }
    }

    loadStudents()
  }, [token])

  if (loading) {
    return <Loading />
  }

  return (
    <div className='Card DashboardSection'>
      <h2 className='SectionTitle'>Your Students</h2>

      {error && <div className='ErrorBanner'>{error}</div>}

      {students.length === 0 && <p className='HomeworkEmpty'>No students are connected to your account yet.</p>}

      <div className='CoachList'>
        {students.map((student) => (
          <div key={student.id} className='CoachListItem StudentListItem' onClick={() => navigate(`/students/${student.id}`)}>
            <span className='CoachListName'>{student.username}</span>
            <span className='CoachListSummoner'>{student.summonerName}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardPage() {
  const { user, token } = useAuth()

  return (
    <div className='PageShell'>
      <title>Dashboard</title>
      <p className='Eyebrow'>{user.role === 'coach' ? 'Coach Dashboard' : 'Student Dashboard'}</p>
      <h1 className='DashboardWelcome'>Welcome back, {user.username}</h1>

      {user.role === 'student' ? <StudentDashboard token={token} /> : <CoachDashboard token={token} />}
    </div>
  )
}

export default DashboardPage
