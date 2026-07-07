import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiGet } from '../services/api'
import Loading from '../Componets/Loading'
import '../Styles/Students.css'

function StudentsPage() {
  const navigate = useNavigate()
  const { token } = useAuth()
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
    <div className='PageShell'>
      <title>Students</title>
      <p className='Eyebrow'>Your Roster</p>
      <h1 className='SectionTitle'>Students</h1>

      {error && <div className='ErrorBanner'>{error}</div>}

      {students.length === 0 && <p className='HomeworkEmpty'>No students are connected to your account yet.</p>}

      <div className='StudentGrid'>
        {students.map((student) => (
          <div key={student.id} className='StudentCard' onClick={() => navigate(`/students/${student.id}`)}>
            <img className='StudentCardAvatar' src={student.avatarUrl} alt={student.username} />
            <div>
              <h3 className='StudentCardName'>{student.username}</h3>
              <p className='StudentCardSummoner'>{student.summonerName}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StudentsPage
