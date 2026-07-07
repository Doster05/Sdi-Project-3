import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiGet, apiPost } from '../services/api'
import Loading from '../Componets/Loading'
import TimestampItem from '../Componets/TimestampItem'
import '../Styles/SelectedVod.css'

const CATEGORY_OPTIONS = ['micro', 'macro', 'ganks', 'mental', 'itemization', 'wave-management']

function SelectedVod() {
  const { vodId } = useParams()
  const { user, token } = useAuth()
  const [vod, setVod] = useState(null)
  const [timestamps, setTimestamps] = useState([])
  const [startSeconds, setStartSeconds] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formValues, setFormValues] = useState({
    timestampSeconds: '',
    category: 'micro',
    title: '',
    note: ''
  })
  const [submitting, setSubmitting] = useState(false)

  async function loadVod() {
    setLoading(true)
    try {
      const response = await apiGet(`/vods/${vodId}`, token)
      setVod(response.vod)
      setTimestamps(response.timestamps)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadVod()
  }, [vodId])

  function updateField(field, value) {
    setFormValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await apiPost(`/vods/${vodId}/timestamps`, {
        ...formValues,
        timestampSeconds: Number(formValues.timestampSeconds)
      }, token)

      setFormValues({ timestampSeconds: '', category: 'micro', title: '', note: '' })
      loadVod()
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (!vod) {
    return (
      <div className='PageShell'>
        <div className='ErrorBanner'>{error || 'Vod not found'}</div>
      </div>
    )
  }

  return (
    <div className='PageShell'>
      <title>{vod.title}</title>

      {error && <div className='ErrorBanner'>{error}</div>}

      <div className='VodPlayerWrapper'>
        <iframe
          key={startSeconds}
          src={`https://www.youtube.com/embed/${vod.youtubeVideoId}?start=${startSeconds}`}
          title={vod.title}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
        />
      </div>

      <h1 className='SectionTitle'>{vod.title}</h1>
      <div className='VodMetaRow'>
        <span>{vod.champion || 'Unspecified champion'}</span>
        <span>{vod.role}</span>
      </div>

      {vod.description && <p className='EntryDesc'>{vod.description}</p>}

      <div className='Card'>
        <h2 className='SectionTitle'>Coach Notes</h2>

        {timestamps.length === 0 && <p className='HomeworkEmpty'>No timestamps have been left yet.</p>}

        {timestamps.map((timestamp) => (
          <TimestampItem key={timestamp.id} timestamp={timestamp} onJumpTo={setStartSeconds} />
        ))}

        {user.role === 'coach' && (
          <form className='AddTimestampForm' onSubmit={handleSubmit}>
            <h3 className='EntryTitle'>Leave a Timestamp</h3>

            <div className='AddTimestampFormRow'>
              <div className='FormField'>
                <label htmlFor='timestampSeconds'>Timestamp in seconds</label>
                <input
                  id='timestampSeconds'
                  type='number'
                  min='0'
                  value={formValues.timestampSeconds}
                  onChange={(event) => updateField('timestampSeconds', event.target.value)}
                  required
                />
              </div>

              <div className='FormField'>
                <label htmlFor='category'>Category</label>
                <select
                  id='category'
                  value={formValues.category}
                  onChange={(event) => updateField('category', event.target.value)}
                >
                  {CATEGORY_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className='FormField'>
              <label htmlFor='timestampTitle'>Title</label>
              <input
                id='timestampTitle'
                type='text'
                value={formValues.title}
                onChange={(event) => updateField('title', event.target.value)}
                required
              />
            </div>

            <div className='FormField'>
              <label htmlFor='note'>Note</label>
              <textarea
                id='note'
                rows={3}
                value={formValues.note}
                onChange={(event) => updateField('note', event.target.value)}
                required
              />
            </div>

            <button type='submit' className='PrimaryButton' disabled={submitting}>
              {submitting ? 'Saving...' : 'Add Timestamp'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default SelectedVod
