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
      <div className="mx-auto max-w-[1800px] px-[5%]">
        <ul className="mb-20 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          {audiobooks.map((audiobook) => (
            <li key={audiobook.id}>
              {/* The card is a plain div. "relative" lets the link's stretched
                  ::after layer cover the whole card, so all of it is clickable */}
              <div className="relative grid h-full min-w-0 grid-cols-1 gap-x-7 gap-y-2 rounded-xl border border-[#BA2CFF] bg-[#F2E7E7] p-6 text-[#435047] transition-all duration-200 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#435047] hover:-translate-y-1 hover:bg-[#F7E1F0] hover:shadow-lg sm:grid-cols-[138px_minmax(0,1fr)] sm:[&>.cover]:row-span-6 sm:[&>:not(.cover)]:col-start-2">
                {audiobook.cover_url && (
                  <img
                    className="cover h-[202px] w-[138px] shrink-0 rounded-md object-cover shadow-lg"
                    src={audiobook.cover_url}
                    alt={`Cover of ${audiobook.title} by ${audiobook.author}`}
                  />
                )}

                <h2 className="text-[20px] font-medium leading-tight">
                  {audiobook.title}
                </h2>

                <p className="text-[11px] font-bold uppercase tracking-[1.5px]">
                  {audiobook.author}
                </p>

                {/* Icons are decorative (aria-hidden), so the sr-only text
                    gives screen reader users the "Narrated by"/"Length" labels */}
                <div className="flex flex-col gap-1 text-[11px] leading-tight text-[#5F635D]">
                  <p className="flex items-center gap-1.5">
                    {/* Headphones icon */}
                    <svg
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                    </svg>
                    <span className="sr-only">Narrated by </span>
                    {audiobook.narrator}
                  </p>
                  <p className="flex items-center gap-1.5">
                    {/* Clock icon */}
                    <svg
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    <span className="sr-only">Length </span>
                    {audiobook.length}
                  </p>
                </div>

                {audiobook.description && (
                  <p className="line-clamp-5 text-[13px] leading-relaxed">
                    {audiobook.description}
                  </p>
                )}
                {/* The only link in the card. after:absolute after:inset-0
                    stretches its click area over the whole card */}
                <Link
                  to={`/audiobooks/${audiobook.id}`}
                  className="group mt-3 text-[12px] font-bold uppercase tracking-[1.5px] text-[#435047] underline outline-none after:absolute after:inset-0 after:rounded-xl hover:text-[#BA2CFF]"
                >
                  Edit / Delete
                  <span className="sr-only"> {audiobook.title}</span>
                  {/* Decorative arrow: aria-hidden so screen readers skip it.
                      inline-block keeps the underline off it */}
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Home
