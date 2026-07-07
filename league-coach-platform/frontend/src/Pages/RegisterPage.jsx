import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import '../Styles/Auth.css'

function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formValues, setFormValues] = useState({
    username: '',
    email: '',
    password: '',
    role: 'student',
    summonerName: ''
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
      await register(formValues)
      navigate('/dashboard')
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='PageShell'>
      <title>Sign Up</title>
      <div className='Card AuthCard'>
        <p className='Eyebrow'>Join The Platform</p>
        <h1 className='AuthTitle'>Create Your Account</h1>

        {error && <div className='ErrorBanner'>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className='FormField'>
            <label htmlFor='role'>I am a</label>
            <select
              id='role'
              value={formValues.role}
              onChange={(event) => updateField('role', event.target.value)}
            >
              <option value='student'>Student</option>
              <option value='coach'>Coach</option>
            </select>
          </div>

          <div className='FormField'>
            <label htmlFor='username'>Username</label>
            <input
              id='username'
              type='text'
              value={formValues.username}
              onChange={(event) => updateField('username', event.target.value)}
              required
            />
          </div>

          <div className='FormField'>
            <label htmlFor='summonerName'>Summoner Name</label>
            <input
              id='summonerName'
              type='text'
              value={formValues.summonerName}
              onChange={(event) => updateField('summonerName', event.target.value)}
            />
          </div>

          <div className='FormField'>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              type='email'
              value={formValues.email}
              onChange={(event) => updateField('email', event.target.value)}
              required
            />
          </div>

          <div className='FormField'>
            <label htmlFor='password'>Password</label>
            <input
              id='password'
              type='password'
              value={formValues.password}
              onChange={(event) => updateField('password', event.target.value)}
              required
            />
          </div>

          <button type='submit' className='PrimaryButton AuthSubmit' disabled={submitting}>
            {submitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className='AuthSwitch'>
          Already have an account? <span onClick={() => navigate('/login')}>Log in</span>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
