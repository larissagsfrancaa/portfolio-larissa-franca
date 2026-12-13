import { useEffect, useState } from 'react'
import { getFeaturedRepositories } from '../services/api'

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getFeaturedRepositories()
      .then(data => { if (active) setProjects(data) })
      .catch(() => { if (active) setError('Não foi possível carregar os projetos agora.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return { projects, loading, error }
}