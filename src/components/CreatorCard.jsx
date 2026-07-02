import { Link } from 'react-router-dom'

function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}

function CreatorCard({ creator }) {
  const { id, name, url, description, imageurl } = creator

  return (
    <Link to={`/creator/${id}`} className="creator-card">
      <div className="orbit">
        <div className="orbit-inner">
          {imageurl ? <img src={imageurl} alt={name} /> : initials(name)}
        </div>
      </div>
      <div className="creator-name">{name}</div>
      <p className="creator-desc">{description}</p>
      <span className="creator-url">{url}</span>
    </Link>
  )
}

export default CreatorCard
