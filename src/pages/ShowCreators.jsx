import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import CreatorCard from '../components/CreatorCard'

function ShowCreators() {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchCreators() {
      setLoading(true)
      const { data, error } = await supabase
        .from('creators')
        .select()
        .order('id', { ascending: true })

      if (error) {
        setError(error.message)
      } else {
        setCreators(data)
      }
      setLoading(false)
    }

    fetchCreators()
  }, [])

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Your Creatorverse</h1>
          <span className="count">
            {creators.length} creator{creators.length === 1 ? '' : 's'} worth following
          </span>
        </div>
        <Link to="/new" className="btn btn-primary">
          + Add a creator
        </Link>
      </div>

      {loading && <p className="loading-msg">Charting the stars…</p>}

      {error && <p className="form-error">Couldn't load creators: {error}</p>}

      {!loading && !error && creators.length === 0 && (
        <div className="empty-state">
          <h2>No creators yet</h2>
          <p>Add the first content creator to start your Creatorverse.</p>
          <Link to="/new" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            + Add a creator
          </Link>
        </div>
      )}

      {!loading && !error && creators.length > 0 && (
        <div className="creator-grid">
          {creators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </>
  )
}

export default ShowCreators
