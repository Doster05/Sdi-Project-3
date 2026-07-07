import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiGet, apiPost } from '../services/api'
import Loading from '../Componets/Loading'
import VodCard from '../Componets/VodCard'
import HomeworkCard from '../Componets/HomeworkCard'
import '../Styles/Students.css'

const TAG_OPTIONS = ['micro', 'ganks', 'macro']

function SelectedStudent() {
  const { studentId } = useParams()
  const { token } = useAuth()
  const [vods, setVods] = useState([])
  const [homework, setHomework] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formValues, setFormValues] = useState({ tag: 'micro', title: '', description: '' })
  const [submitting, setSubmitting] = useState(false)

  async function loadStudentData() {
    setLoading(true)
    try {
      const [vodsResponse, homeworkResponse] = await Promise.all([
        apiGet(`/vods/student/${studentId}`, token),
        apiGet(`/homework/student/${studentId}`, token)
      ])

      setVods(vodsResponse.vods)
      setHomework(homeworkResponse.homework)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudentData()
  }, [studentId])

  function updateField(field, value) {
    setFormValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await apiPost('/homework', { ...formValues, studentId: Number(studentId) }, token)
      setFormValues({ tag: 'micro', title: '', description: '' })
      loadStudentData()
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className='PageShell'>
      <title>Student Review</title>

      {error && <div className='ErrorBanner'>{error}</div>}

      <div className='Card DashboardSection'>
        <h2 className='SectionTitle'>Student Vods</h2>

        {vods.length === 0 && <p className='HomeworkEmpty'>This student has not uploaded any vods yet.</p>}

        <div className='VodGrid'>
          {vods.map((vod) => (
            <VodCard key={vod.id} vod={vod} />
          ))}
        </div>
      </div>

      <div className='Card DashboardSection'>
        <h2 className='SectionTitle'>Assign Homework</h2>

        <form onSubmit={handleSubmit}>
          <div className='FormField'>
            <label htmlFor='tag'>Category</label>
            <select
              id='tag'
              value={formValues.tag}
              onChange={(event) => updateField('tag', event.target.value)}
            >
              {TAG_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className='FormField'>
            <label htmlFor='homeworkTitle'>Title</label>
            <input
              id='homeworkTitle'
              type='text'
              value={formValues.title}
              onChange={(event) => updateField('title', event.target.value)}
              required
            />
          </div>

          <div className='FormField'>
            <label htmlFor='homeworkDescription'>Description</label>
            <textarea
              id='homeworkDescription'
              rows={3}
              value={formValues.description}
              onChange={(event) => updateField('description', event.target.value)}
              required
            />
          </div>

          <button type='submit' className='PrimaryButton' disabled={submitting}>
            {submitting ? 'Assigning...' : 'Assign Homework'}
          </button>
        </form>
      </div>

      <div className='Card DashboardSection'>
        <h2 className='SectionTitle'>Existing Homework</h2>

        {homework.length === 0 && <p className='HomeworkEmpty'>No homework has been assigned yet.</p>}

        {homework.map((item) => (
          <HomeworkCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default SelectedStudent
