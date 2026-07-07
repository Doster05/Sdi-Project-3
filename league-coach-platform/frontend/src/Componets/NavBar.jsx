import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import '../Styles/NavBar.css'

function NavBar() {
  let navigate = useNavigate()
  const { user, logout } = useAuth()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav>
      <div className='NavContainer'>
        <h3 className='HomeRoute' onClick={() => navigate('/')}>League Coach Platform</h3>

        {user && (
          <div className='NavLinks'>
            {user.role === 'student' && (
              <>
                <span className='NavLink' onClick={() => navigate('/dashboard')}>Dashboard</span>
                <span className='NavLink' onClick={() => navigate('/vods/upload')}>Upload Vod</span>
                <span className='NavLink' onClick={() => navigate('/homework')}>Homework</span>
              </>
            )}

            {user.role === 'coach' && (
              <>
                <span className='NavLink' onClick={() => navigate('/dashboard')}>Dashboard</span>
                <span className='NavLink' onClick={() => navigate('/students')}>Students</span>
              </>
            )}

            <span className='NavLink' onClick={() => navigate('/messages')}>Messages</span>
            <span className='NavLink NavLogout' onClick={handleLogout}>Log Out</span>
          </div>
        )}

        {!user && (
          <div className='NavLinks'>
            <span className='NavLink' onClick={() => navigate('/login')}>Log In</span>
            <span className='NavLink' onClick={() => navigate('/register')}>Sign Up</span>
          </div>
        )}
      </div>
    </nav>
  )
}

export default NavBar
