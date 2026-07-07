import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../src/Context/AuthContext'
import NavBar from '../src/Componets/NavBar'

function renderNavBar() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <NavBar />
      </AuthProvider>
    </MemoryRouter>
  )
}

describe('NavBar', () => {
  it('renders the platform name', () => {
    renderNavBar()
    expect(screen.getByText('League Coach Platform')).toBeInTheDocument()
  })

  it('renders log in and sign up links when no user is present', () => {
    renderNavBar()
    expect(screen.getByText('Log In')).toBeInTheDocument()
    expect(screen.getByText('Sign Up')).toBeInTheDocument()
  })

  it('does not render dashboard links when no user is present', () => {
    renderNavBar()
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument()
    expect(screen.queryByText('Upload Vod')).not.toBeInTheDocument()
  })
})
