import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Audiobook } from '../../models/audiobooks'
import { deleteAudiobook } from '../apis/audiobooks'
import { useNavigate } from 'react-router'

interface Props {
  audiobook: Audiobook
}

function DeleteButton(props: Props) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const deleteAudiobookMutation = useMutation({
    mutationFn: (id: number) => deleteAudiobook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audiobooks'] })
      navigate('/')
    },
  })

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this audiobook?')) {
      deleteAudiobookMutation.mutate(id)
    }
  }

  return (
    <>
      <button
        type="button"
        className="btn-danger"
        onClick={() => handleDelete(props.audiobook.id)}
      >
        Delete audiobook
      </button>
    </>
  )
}

export default DeleteButton
