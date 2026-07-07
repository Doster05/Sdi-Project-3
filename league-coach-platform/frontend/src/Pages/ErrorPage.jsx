import { useNavigate } from 'react-router-dom'
import '../Styles/ErrorPage.css'

function ErrorPage() {
  const navigate = useNavigate()

  return (
    <div className='PageShell'>
      <title>Page Not Found</title>
      <div className='Card ErrorPageCard'>
        <p className='Eyebrow'>404</p>
        <h1 className='ErrorPageTitle'>An Error Has Occured</h1>
        <p className='EntryDesc'>The page you are looking for does not exist.</p>
        <button className='PrimaryButton' onClick={() => navigate('/')}>Return Home</button>
      </div>
    </div>
  )
}

export default ErrorPage
