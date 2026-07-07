import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import { apiPost } from '../services/api'
import '../Styles/VodUpload.css'

const ROLE_OPTIONS = ['top', 'jungle', 'mid', 'adc', 'support']

function VodUploadPage() {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [formValues, setFormValues] = useState({
    title: '',
    youtubeUrl: '',
    champion: '',
    role: '',
    description: ''
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(field, value) {
    setFormValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const response = await apiPost('/vods', formValues, token)
      navigate(`/vods/${response.vod.id}`)
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='PageShell'>
      <title>Upload a Vod</title>
      <div className='Card'>
        <p className='Eyebrow'>Submit For Review</p>
        <h1 className='SectionTitle'>Upload a Vod</h1>

        {error && <div className='ErrorBanner'>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className='FormField'>
            <label htmlFor='title'>Title</label>
            <input
              id='title'
              type='text'
              placeholder='Jinx adc vs Kaisa'
              value={formValues.title}
              onChange={(event) => updateField('title', event.target.value)}
              required
            />
          </div>

          <div className='FormField'>
            <label htmlFor='youtubeUrl'>Youtube Link</label>
            <input
              id='youtubeUrl'
              type='text'
              placeholder='https://www.youtube.com/watch?v=...'
              value={formValues.youtubeUrl}
              onChange={(event) => updateField('youtubeUrl', event.target.value)}
              required
            />
          </div>

          <div className='VodUploadFormRow'>
            <div className='FormField'>
              <label htmlFor='champion'>Champion</label>
              <input
                id='champion'
                type='text'
                value={formValues.champion}
                onChange={(event) => updateField('champion', event.target.value)}
              />
            </div>

            <div className='FormField'>
              <label htmlFor='role'>Role</label>
              <select
                id='role'
                value={formValues.role}
                onChange={(event) => updateField('role', event.target.value)}
              >
                <option value=''>Select a role</option>
                {ROLE_OPTIONS.map((roleOption) => (
                  <option key={roleOption} value={roleOption}>{roleOption}</option>
                ))}
              </select>
            </div>
          </div>

          <div className='FormField'>
            <label htmlFor='description'>What should your coach focus on</label>
            <textarea
              id='description'
              rows={4}
              value={formValues.description}
              onChange={(event) => updateField('description', event.target.value)}
            />
          </div>

          <button type='submit' className='PrimaryButton' disabled={submitting}>
            {submitting ? 'Uploading...' : 'Upload Vod'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default VodUploadPage
