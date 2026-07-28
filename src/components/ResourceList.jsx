import { useMemo, useState } from 'react'
import { useResources } from '../context/ResourcesContext.jsx'
import ResourceCard from './ResourceCard.jsx'

export default function ResourceList() {
  const { resources, loading, error } = useResources()
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => ['All', ...new Set(resources.map((r) => r.category))], [resources])

  const filtered = resources.filter((r) => category === 'All' || r.category === category)

  return (
    <section>
      <div className="page-intro">
        <h1>Find a doctor near you</h1>
        <p>Pick a doctor, choose a day and time, and book instantly.</p>
      </div>

      {error && <p className="banner banner--error">Couldn't load doctors: {error}</p>}

      {loading ? (
        <p className="empty-state">Loading doctors…</p>
      ) : (
        <>
          <div className="filters">
            <label>
              Category
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="empty-state">No doctors match that filter.</p>
          ) : (
            <div className="resource-grid">
              {filtered.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}
