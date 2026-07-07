import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'

describe('HomePage', () => {
  it('renders the hero title and subtitle', () => {
    render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>)
    expect(screen.getAllByText('League Coach Platform').length).toBeGreaterThan(0)
    expect(screen.getByText(/upload your solo queue vods/i)).toBeInTheDocument()
  })

  it('renders all four feature cards', () => {
    render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>)
    expect(screen.getByText('Upload Your Vods')).toBeInTheDocument()
    expect(screen.getByText('Timestamped Coaching')).toBeInTheDocument()
    expect(screen.getByText('Homework Checklist')).toBeInTheDocument()
    expect(screen.getByText('Talk It Through')).toBeInTheDocument()
  })
})

describe('NavBar', () => {
  it('shows log in and sign up links when logged out', () => {
    render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>)
    expect(screen.getAllByText('Log In').length).toBeGreaterThan(0)
    expect(screen.getByText('Sign Up')).toBeInTheDocument()
  })
})

describe('LoginPage', () => {
  it('renders the login form fields', () => {
    render(<MemoryRouter initialEntries={['/login']}><App /></MemoryRouter>)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument()
  })
})

describe('RegisterPage', () => {
  it('renders the registration form fields', () => {
    render(<MemoryRouter initialEntries={['/register']}><App /></MemoryRouter>)
    expect(screen.getByLabelText('Username')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
  })
})

describe('ErrorPage', () => {
  it('renders the error heading on an unknown route', () => {
    render(<MemoryRouter initialEntries={['/does-not-exist']}><App /></MemoryRouter>)
    expect(screen.getByText('An Error Has Occured')).toBeInTheDocument()
  })
})
