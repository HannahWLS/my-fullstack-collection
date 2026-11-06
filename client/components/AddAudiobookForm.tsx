import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { addAudiobook } from '../apis/audiobooks'
import { AudiobookData } from '../../models/audiobooks'
import AudiobookForm from './AudiobookForm'

const emptyForm: AudiobookData = {
  title: '',
  author: '',
  narrator: '',
  length: '',
  description: '',
  cover_url: '',
}

function AddAudiobookForm() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const addNewAudiobook = useMutation({
    mutationFn: (audiobook: AudiobookData) => addAudiobook(audiobook),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audiobooks'] })
      navigate('/')
    },
  })

  return (
    <AudiobookForm
      initialValues={emptyForm}
      submitLabel="Add audiobook"
      onSubmit={(audiobook) => addNewAudiobook.mutate(audiobook)}
    />
  )
}

export default AddAudiobookForm
