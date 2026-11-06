import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { updateAudiobook } from '../apis/audiobooks'
import { Audiobook, AudiobookData } from '../../models/audiobooks'
import AudiobookForm from './AudiobookForm'
import DeleteButton from './DeleteButton'

interface Props {
  audiobook: Audiobook
}

function EditAudiobookForm(props: Props) {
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

  return (
    <>
      <AudiobookForm
        initialValues={{
          title: props.audiobook.title,
          author: props.audiobook.author,
          narrator: props.audiobook.narrator,
          length: props.audiobook.length,
          description: props.audiobook.description ?? '',
          cover_url: props.audiobook.cover_url ?? '',
        }}
        // The text on the submit button
        submitLabel="Save changes"

        onSubmit={(audiobook) => editAudiobook.mutate(audiobook)}
      />

      {/* Delete now sits outside the form  */}
      <div className="mt-4">
        <DeleteButton audiobook={props.audiobook} />
      </div>
    </>
  )
}

export default EditAudiobookForm
