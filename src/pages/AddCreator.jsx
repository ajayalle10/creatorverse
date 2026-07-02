import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'
import CreatorForm from '../components/CreatorForm'

function AddCreator() {
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  async function handleAdd(values) {
    const { data, error } = await supabase.from('creators').insert(values).select().single()

    if (error) {
      setError(error.message)
      return
    }

    navigate(`/creator/${data.id}`)
  }

  return (
    <>
      <Link to="/" className="back-link">
        ← back to all creators
      </Link>
      <div className="page-head">
        <h1>Add a creator</h1>
      </div>
      <CreatorForm onSubmit={handleAdd} submitLabel="Add creator" error={error} />
    </>
  )
}

export default AddCreator
