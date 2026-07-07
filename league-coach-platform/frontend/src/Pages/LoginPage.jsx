import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import '../Styles/Auth.css'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='PageShell'>
      <title>Log In</title>
      <div className='Card AuthCard'>
        <p className='Eyebrow'>Welcome Back</p>
        <h1 className='AuthTitle'>Log In</h1>

        {error && <div className='ErrorBanner'>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className='FormField'>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              type='email'
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className='FormField'>
            <label htmlFor='password'>Password</label>
            <input
              id='password'
              type='password'
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type='submit' className='PrimaryButton AuthSubmit' disabled={submitting}>
            {submitting ? 'Logging In...' : 'Log In'}
          </button>
        </form>

        <p className='AuthSwitch'>
          Need an account? <span onClick={() => navigate('/register')}>Sign up</span>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
