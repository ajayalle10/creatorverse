import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'

function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}

function ViewCreator() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    async function fetchCreator() {
      setLoading(true)
      const { data, error } = await supabase
        .from('creators')
        .select()
        .eq('id', id)
        .single()

      if (error) {
        setError(error.message)
      } else {
        setCreator(data)
      }
      setLoading(false)
    }

    fetchCreator()
  }, [id])

  async function handleDelete() {
    const confirmed = window.confirm(
      `Remove ${creator.name} from your Creatorverse? This can't be undone.`
    )
    if (!confirmed) return

    setDeleting(true)
    const { error } = await supabase.from('creators').delete().eq('id', id)
    setDeleting(false)

    if (error) {
      setError(error.message)
    } else {
      navigate('/')
    }
  }

  if (loading) return <p className="loading-msg">Locating creator…</p>

  if (error) return <p className="form-error">Something went wrong: {error}</p>

  if (!creator) return <p className="form-error">That creator doesn't exist.</p>

  return (
    <>
      <Link to="/" className="back-link">
        ← back to all creators
      </Link>

      <div className="detail-card">
        <div className="detail-head">
          <div className="orbit">
            <div className="orbit-inner">
              {creator.imageurl ? (
                <img src={creator.imageurl} alt={creator.name} />
              ) : (
                initials(creator.name)
              )}
            </div>
          </div>
          <div>
            <h1 className="detail-name">{creator.name}</h1>
            <a href={creator.url} target="_blank" rel="noreferrer" className="creator-url">
              {creator.url}
            </a>
          </div>
        </div>

        <p className="detail-desc">{creator.description}</p>

        <div className="action-row">
          <a href={creator.url} target="_blank" rel="noreferrer" className="btn btn-primary">
            Visit channel ↗
          </a>
          <Link to={`/creator/${id}/edit`} className="btn">
            Edit
          </Link>
          <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Removing…' : 'Delete'}
          </button>
        </div>
      </div>
    </>
  )
}

export default ViewCreator
