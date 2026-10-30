import { getAudiobooks } from '../apis/audiobooks'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'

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
        <h3>Great stories, no page-turning required.</h3>
        <Link to="/audiobooks/add" className="button">
          Add audiobook
        </Link>
        <ul>
          {audiobooks.map((audiobook) => (
            <li key={audiobook.id}>
              {audiobook.cover_url && (
                <img
                  className="cover"
                  src={audiobook.cover_url}
                  alt={`Cover of ${audiobook.title} by ${audiobook.author}`}
                />
              )}
              <h3>
                <Link to={`/audiobooks/${audiobook.id}`}>
                  {audiobook.title}
                </Link>
              </h3>
              <p>{audiobook.author}</p>
              <p>Narrated by {audiobook.narrator}</p>
              <p>Length: {audiobook.length}</p>
              {audiobook.description && <p>{audiobook.description}</p>}
            </li>
          ))}
        </ul>
      </header>
    </>
  )
}

export default Home
