import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addAudiobook } from '../apis/audiobooks'
import { AudiobookData } from '../../models/audiobooks'

function EditAudiobookForm() {
  const [formData, setFormData] = useState<AudiobookData>({
    title: '',
    author: '',
    narrator: '',
    length: '',
    description: null,
    cover_url: null,
  })

  const queryClient = useQueryClient()

  const addNewAudiobook = useMutation({
    mutationFn: (audiobook: AudiobookData) => addAudiobook(audiobook),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audiobooks'] })
    },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.currentTarget.value
    const propertyName = e.currentTarget.name
    setFormData({ ...formData, [propertyName]: newValue })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await addNewAudiobook.mutate(formData)
    setFormData({
      title: '',
      author: '',
      narrator: '',
      length: '',
      description: null,
      cover_url: null,
    })
  }

  return (
    <>
      <header className="header">
        <h2>WILL BE EDIT + DELETE</h2>
      </header>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          onChange={handleChange}
          type="text"
          value={formData.title}
          name={'title'}
          placeholder={'Enter audiobook title'}
        />
        <label htmlFor="author">Author</label>
        <input
          id="author"
          onChange={handleChange}
          type="text"
          value={formData.author}
          name={'author'}
          placeholder={'Enter author name'}
        />
        <button type="submit">Add Audiobook</button>
      </form>
    </>
  )
}

export default EditAudiobookForm
