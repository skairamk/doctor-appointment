import { createContext, useContext, useEffect, useState } from 'react'
import { fetchResources } from '../api/client.js'

const ResourcesContext = createContext(null)

export function ResourcesProvider({ children }) {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchResources()
      .then(setResources)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <ResourcesContext.Provider value={{ resources, loading, error }}>
      {children}
    </ResourcesContext.Provider>
  )
}

export function useResources() {
  const ctx = useContext(ResourcesContext)
  if (!ctx) throw new Error('useResources must be used within a ResourcesProvider')
  return ctx
}
