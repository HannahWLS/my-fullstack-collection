import { Link, Outlet } from 'react-router'

function App() {
  return (
    <>
      {/* Shared header: shows on every page. Title + tagline on the left,
          Add button on the right (stacks underneath on small screens) */}
      <header className="mx-auto flex max-w-[1800px] flex-col gap-8 px-[5%] pb-20 pt-16 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-serif text-6xl leading-none text-[#435047] md:text-7xl">
            <Link to="/" className="outline-offset-4">
              Audio <span className="text-[#BA2CFF]">Club</span>
            </Link>
          </h1>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[1.8px] text-[#435047]">
            Great stories, no page-turning required.
          </p>
        </div>

        <Link
          to="/audiobooks/add"
          className="inline-flex items-center gap-3 self-start rounded-lg bg-[#435047] px-7 py-4 text-lg font-semibold uppercase tracking-[1.5px] text-white shadow-md transition-colors hover:bg-[#BA2CFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#435047]"
        >
          {/* Decorative plus icon: the link text already says what it does */}
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add audiobook
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mx-auto max-w-[1800px] px-[5%] pb-10 text-center text-xs text-[#5F635D]">
        <p>Claude Code used for CSS</p>
      </footer>
    </>
  )
}

export default App
