import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { getAudiobookById } from '../apis/audiobooks'
import EditAudiobookForm from './EditAudiobookForm'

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
    <div className="mx-auto w-[90%] max-w-2xl pb-20">
      <h2 className="mb-8 text-center text-[28px] font-medium leading-tight">
        Edit {audiobook.title}
      </h2>
      <EditAudiobookForm audiobook={audiobook} />
    </div>
  )
}

export default EditAudiobook
