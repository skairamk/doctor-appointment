import { Link } from 'react-router-dom'

export default function ResourceCard({ resource }) {
  return (
    <div className="resource-card">
      <div className="resource-card__top">
        <h3>{resource.name}</h3>
        <span className="badge">{resource.category}</span>
      </div>
      <p className="resource-card__location">{resource.location}</p>
      <p className="resource-card__desc">{resource.description}</p>
      <div className="resource-card__meta">
        <span>{resource.category}</span>
        <span>${resource.pricePerHour} per visit</span>
      </div>
      <Link className="btn btn--primary" to={`/doctors/${resource.id}`}>
        View availability
      </Link>
    </div>
  )
}
