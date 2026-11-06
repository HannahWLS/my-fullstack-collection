import { useState } from 'react'
import { AudiobookData } from '../../models/audiobooks'

// DIFFERENT between the Add and Edit forms:

interface Props {
  initialValues: AudiobookData
  submitLabel: string
  onSubmit: (audiobook: AudiobookData) => void
}

function AudiobookForm(props: Props) {
  const [formData, setFormData] = useState<AudiobookData>(props.initialValues)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const newValue = e.currentTarget.value
    const propertyName = e.currentTarget.name
    setFormData({ ...formData, [propertyName]: newValue })
  }

  const PLACEHOLDER_COVER = '/images/placeholder-cover.webp'

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    props.onSubmit({
      ...formData,
      // If the cover field is empty (or just spaces), use the placeholder.
      // Otherwise keep whatever the user typed.
      cover_url: formData.cover_url?.trim() || PLACEHOLDER_COVER,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="audiobook-form">
      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        type="text"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter audiobook title"
        required
      />

      <label htmlFor="author">Author</label>
      <input
        id="author"
        name="author"
        type="text"
        value={formData.author}
        onChange={handleChange}
        placeholder="Enter author name"
        required
      />

      <label htmlFor="narrator">Narrator</label>
      <input
        id="narrator"
        name="narrator"
        type="text"
        value={formData.narrator}
        onChange={handleChange}
        placeholder="Enter narrator name"
        required
      />

      <label htmlFor="length">Length</label>
      <input
        id="length"
        name="length"
        type="text"
        value={formData.length}
        onChange={handleChange}
        placeholder="e.g. 9h 15m"
        required
      />

      <label htmlFor="description">Description (optional)</label>
      <textarea
        id="description"
        name="description"
        value={formData.description ?? ''}
        onChange={handleChange}
        placeholder="Enter a short description"
      />

      <label htmlFor="cover_url">Cover image URL (optional)</label>
      <input
        id="cover_url"
        name="cover_url"
        type="text"
        value={formData.cover_url ?? ''}
        onChange={handleChange}
        placeholder="images/placeholder-cover.webp"
      />

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {props.submitLabel}
        </button>
      </div>
    </form>
  )
}

export default AudiobookForm
