import { useState } from 'react'

function CreatorForm({ initialValues, onSubmit, submitLabel, error }) {
  const [name, setName] = useState(initialValues?.name || '')
  const [url, setUrl] = useState(initialValues?.url || '')
  const [description, setDescription] = useState(initialValues?.description || '')
  const [imageurl, setImageurl] = useState(initialValues?.imageurl || '')
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setValidationError(null)

    if (!name.trim() || !url.trim() || !description.trim()) {
      setValidationError('Name, URL, and description are all required.')
      return
    }

    setSubmitting(true)
    await onSubmit({
      name: name.trim(),
      url: url.trim(),
      description: description.trim(),
      imageurl: imageurl.trim() || null,
    })
    setSubmitting(false)
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {(validationError || error) && (
        <p className="form-error">{validationError || error}</p>
      )}

      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Coding Garden"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="url">Channel / page URL</label>
        <input
          id="url"
          type="url"
          placeholder="https://..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="What do they make content about?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="imageurl">Image URL (optional)</label>
        <input
          id="imageurl"
          type="url"
          placeholder="https://... a picture of the creator"
          value={imageurl}
          onChange={(e) => setImageurl(e.target.value)}
        />
        <p className="form-hint">Leave blank to show their initials instead.</p>
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  )
}

export default CreatorForm
