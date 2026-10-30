import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addAudiobook } from '../apis/audiobooks'
import { AudiobookData } from '../../models/audiobooks'
import { useNavigate } from 'react-router'

const emptyForm: AudiobookData = {
  title: '',
  author: '',
  narrator: '',
  length: '',
  description: '',
  cover_url: '',
}

function AddAudiobookForm() {
  const [formData, setFormData] = useState<AudiobookData>(emptyForm)

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const addNewAudiobook = useMutation({
    mutationFn: (audiobook: AudiobookData) => addAudiobook(audiobook),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audiobooks'] })
      navigate('/')
    },
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const newValue = e.currentTarget.value
    const propertyName = e.currentTarget.name
    setFormData({ ...formData, [propertyName]: newValue })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    addNewAudiobook.mutate(formData)
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="audiobook-form">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          onChange={handleChange}
          type="text"
          value={formData.title}
          name={'title'}
          placeholder={'Enter audiobook title'}
          required
        />
        <label htmlFor="author">Author</label>
        <input
          id="author"
          onChange={handleChange}
          type="text"
          value={formData.author}
          name={'author'}
          placeholder={'Enter author name'}
          required
        />
        <label htmlFor="narrator">Narrator</label>
        <input
          id="narrator"
          onChange={handleChange}
          type="text"
          value={formData.narrator}
          name={'narrator'}
          placeholder={'Enter narrator name'}
          required
        />
        <label htmlFor="length">Length</label>
        <input
          id="length"
          onChange={handleChange}
          type="text"
          value={formData.length}
          name={'length'}
          placeholder={'e.g. 9h 15m'}
          required
        />
        <label htmlFor="description">Description (optional)</label>
        <textarea
          id="description"
          onChange={handleChange}
          value={formData.description ?? ''}
          name={'description'}
          placeholder={'Enter a short description'}
        />
        <label htmlFor="cover_url">Cover image URL (optional)</label>
        <input
          id="cover_url"
          onChange={handleChange}
          type="url"
          value={formData.cover_url ?? ''}
          name={'cover_url'}
          placeholder={'https://...'}
        />
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Add audiobook
          </button>
        </div>
      </form>
    </>
  )
}

export default AddAudiobookForm
