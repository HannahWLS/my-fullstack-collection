import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { getAudiobookById } from '../apis/audiobooks'
import EditAudiobookForm from './EditAudiobookForm'
import DeleteButton from './DeleteButton'

// The edit PAGE: works out which book from the URL, fetches it,
// then hands it to the form and the delete button as a prop.
function EditAudiobook() {
  const params = useParams()
  const id = Number(params.id)

  const {
    data: audiobook,
    isPending,
    error,
  } = useQuery({
    queryKey: ['audiobooks', id],
    queryFn: () => getAudiobookById(id),
  })

  if (isPending) return <p>Loading...</p>
  if (error) return <p>Something went wrong when loading this audiobook</p>

  return (
    <>
      <h2>Edit audiobook</h2>
      <EditAudiobookForm audiobook={audiobook} />
      <DeleteButton audiobook={audiobook} />
    </>
  )
}

export default EditAudiobook
