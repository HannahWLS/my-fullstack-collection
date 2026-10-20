import { getAudiobooks } from '../apis/audiobooks'
import { useQuery } from '@tanstack/react-query'
import AddAudiobook from './AddAudiobook'
import DeleteButton from './DeleteButton'

// const audiobooks = [
//   { id: 1, title: 'The Witch', author: 'Freida McFadden' },
//   { id: 2, title: 'Heart the Lover', author: 'Lily King' },
//   { id: 3, title: 'Daisy Jones and the Six', author: 'Taylor Jenkins Reid' },
// ]

function Home() {
  const {
    data: audiobooks,
    isPending,
    error,
  } = useQuery({ queryKey: ['audiobooks'], queryFn: () => getAudiobooks() })
  if (isPending) return <p>Loading...</p>
  if (error) return <p>Something went wrong when loading audiobooks</p>

  return (
    <>
      <header className="header">
        <h2>Home</h2>
        <AddAudiobook />
        <ul>
          {audiobooks.map((audiobook) => (
            <li key={audiobook.id}>
              {audiobook.title + ' ' + '(' + audiobook.author + ')'}
              <DeleteButton audiobook={audiobook} />
            </li>
          ))}
        </ul>
      </header>
    </>
  )
}

export default Home
