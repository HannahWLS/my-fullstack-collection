import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { updateAudiobook } from '../apis/audiobooks'
import { Audiobook, AudiobookData } from '../../models/audiobooks'
import DeleteButton from './DeleteButton'

// The edit FORM: only rendered once EditAudiobook has loaded the book,
// so the book is already available on the first render.
interface Props {
  audiobook: Audiobook
}

function EditAudiobookForm(props: Props) {
  // Start the form with the audiobook's current details
  const [formData, setFormData] = useState<AudiobookData>({
    title: props.audiobook.title ?? '',
    author: props.audiobook.author ?? '',
    narrator: props.audiobook.narrator ?? '',
    length: props.audiobook.length ?? '',
    description: props.audiobook.description ?? '',
    cover_url: props.audiobook.cover_url ?? '',
  })

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const editAudiobook = useMutation({
    mutationFn: (audiobook: AudiobookData) =>
      updateAudiobook(props.audiobook.id, audiobook),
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
    editAudiobook.mutate(formData)
  }

  return (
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
          Save changes
        </button>
        <DeleteButton audiobook={props.audiobook} />
      </div>
    </form>
  )
}

export default EditAudiobookForm
