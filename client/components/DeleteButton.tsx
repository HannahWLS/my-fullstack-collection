import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Audiobook } from '../../models/audiobooks'
import { deleteAudiobook } from '../apis/audiobooks'

interface Props {
  audiobook: Audiobook
}

function DeleteButton(props: Props) {
  const queryClient = useQueryClient()

  const deleteAudiobookMutation = useMutation({
    mutationFn: (id: number) => deleteAudiobook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audiobooks'] })
    },
  })
  const handleDelete = async (id: number) => {
    console.log(`Deleting audiobook with id: ${id}`)
    await deleteAudiobookMutation.mutate(id)
  }
  return (
    <>
      <button onClick={() => handleDelete(props.audiobook.id)}>Delete</button>
    </>
  )
}

export default DeleteButton
