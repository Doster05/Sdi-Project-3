import { useEffect, useState } from 'react'
import { useAuth } from '../Context/AuthContext'
import { apiGet, apiPatch } from '../services/api'
import Loading from '../Componets/Loading'
import HomeworkCard from '../Componets/HomeworkCard'
import '../Styles/Homework.css'

const GROUP_ORDER = ['micro', 'ganks', 'macro']

function HomeworkPage() {
  const { token } = useAuth()
  const [grouped, setGrouped] = useState({ micro: [], ganks: [], macro: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadHomework() {
    setLoading(true)
    try {
      const response = await apiGet('/homework/mine', token)
      setGrouped(response.grouped)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHomework()
  }, [])

  async function handleComplete(homeworkId) {
    try {
      await apiPatch(`/homework/${homeworkId}/complete`, {}, token)
      loadHomework()
    } catch (completeError) {
      setError(completeError.message)
    }
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className='PageShell'>
      <title>Homework</title>
      <div className='Card'>
        <p className='Eyebrow'>Coaching Reference</p>
        <h1 className='SectionTitle'>Micro &amp; Macro Checklist</h1>

        {error && <div className='ErrorBanner'>{error}</div>}

        {GROUP_ORDER.map((tag) => (
          <div key={tag} className='HomeworkGroup'>
            <span className={`Tag Tag--${tag} HomeworkGroupHeader`}>{tag}</span>

            {grouped[tag].length === 0 && (
              <p className='HomeworkEmpty'>Nothing assigned in this category yet.</p>
            )}

            {grouped[tag].map((item) => (
              <HomeworkCard key={item.id} item={item} onComplete={handleComplete} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HomeworkPage
