import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'
import CreatorForm from '../components/CreatorForm'

function EditCreator() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  async function handleUpdate(values) {
    const { error } = await supabase.from('creators').update(values).eq('id', id)

    if (error) {
      setError(error.message)
      return
    }

    navigate(`/creator/${id}`)
  }

  if (loading) return <p className="loading-msg">Loading creator…</p>

  if (!creator && error) return <p className="form-error">Something went wrong: {error}</p>

  return (
    <>
      <Link to={`/creator/${id}`} className="back-link">
        ← back to creator
      </Link>
      <div className="page-head">
        <h1>Edit {creator?.name}</h1>
      </div>
      <CreatorForm
        initialValues={creator}
        onSubmit={handleUpdate}
        submitLabel="Save changes"
        error={error}
      />
    </>
  )
}

export default EditCreator
