# Audio Club

_Great stories, no page-turning required._

Audio Club is a small full-stack app for keeping track of audiobooks: what the book is, who wrote it, who narrates it and how long it runs. You can add, edit and delete books, and each one shows as a card with its cover.

I built it during the Dev Academy Aotearoa bootcamp (Kārengo 2026) as the "my fullstack collection" challenge. The challenge was to choose a collection and build every layer myself: the database, the API and the React front end.

<!-- TODO (Hannah): add a sentence or two in your own words, e.g. why you chose audiobooks, or what you learned building it. -->

![The Audio Club home page, showing six audiobook cards](screenshots/home.png)

## What it does

- **Browse the collection:** every audiobook appears as a card with its cover, author, narrator, length and a short description. The grid shows one, two or three columns depending on screen width.
- **Add an audiobook:** a form for title, author, narrator and length. The description and cover image are optional. If you leave the cover blank, a placeholder cover is used.
- **Edit and delete:** click any card to open it in the same form, filled in. Save your changes, or delete the book after a confirmation prompt.
- **Accessible cards:** the whole card is clickable through one link, the icons are hidden from screen readers, and hidden labels read out "Narrated by" and "Length" instead.

| Edit an audiobook | Add an audiobook |
| --- | --- |
| ![Edit form filled in with Daisy Jones and the Six](screenshots/edit.png) | ![Empty add form](screenshots/add.png) |

## Tech

| Part | Tools |
| --- | --- |
| Client | React 18, TypeScript, Vite, React Router 7, TanStack Query 5, superagent |
| Styling | Tailwind CSS 4 (I used Claude Code to help with the CSS) |
| Server | Node, Express 4, TypeScript |
| Database | SQLite in development, PostgreSQL in production, through Knex (migrations and seeds) |

## Running it locally

You need Node.js installed.

```sh
git clone https://github.com/HannahWLS/my-fullstack-collection.git
cd my-fullstack-collection
npm install
npm run knex migrate:latest
npm run knex seed:run
npm run dev
```

Then open http://localhost:5173. The API runs on http://localhost:3000, and Vite passes `/api` requests to it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the client and the server together |
| `npm run build` | Builds the client and the server into `dist/` |
| `npm start` | Runs the built server |
| `npm run lint` | Checks the code with ESLint |
| `npm run format` | Formats the code with Prettier |

## How it's built

### 1. Folders

| Folder | What's in it |
| --- | --- |
| `client/` | The React app: pages and components, routes, and the API functions in `client/apis/` |
| `server/` | The Express server, the audiobook routes, the Knex database functions, migrations and the seed |
| `models/` | The `Audiobook` and `AudiobookData` types, shared by the client and the server |
| `public/images/` | Cover images, saved as compressed `.webp` files |

### 2. How a request flows

Here's what happens when you save a new audiobook:

```mermaid
flowchart LR
  form["AudiobookForm<br/>(React)"] --> mutation["useMutation<br/>(TanStack Query)"]
  mutation --> api["addAudiobook()<br/>client/apis"]
  api -->|"POST /api/v1/audiobooks"| route["Express route"]
  route --> db["addAudiobook()<br/>server/db"]
  db --> sqlite[("SQLite")]
  mutation -.->|"on success: refresh the list<br/>and go back home"| home["Home page"]
```

The Add and Edit pages share one `AudiobookForm` component. Each page passes in its own starting values, button label and save function. After any add, edit or delete, the app invalidates the `['audiobooks']` query, so the home page fetches the updated list.

### 3. API

Every route is under `/api/v1/audiobooks`. Requests and responses wrap the data in an `audiobook` or `audiobooks` key. Errors come back as plain text with a status code (400, 404 or 500).

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| `GET` | `/` | | `{ audiobooks: Audiobook[] }` |
| `GET` | `/:id` | | `{ audiobook: Audiobook }`, or 404 |
| `POST` | `/` | `{ audiobook: AudiobookData }` | 201 and `{ audiobook: Audiobook }` |
| `PUT` | `/:id` | `{ audiobook: AudiobookData }` | `{ audiobook: Audiobook }` |
| `DELETE` | `/:id` | | 200 |

### 4. Database

There's one table. The first migration created it with `title` and `author`, and a second migration added the other details.

```mermaid
erDiagram
  audiobooks {
    integer id PK
    string title
    string author
    string narrator "required, defaults to empty"
    string length "free text, e.g. 9h 15m"
    string description "optional"
    string cover_url "optional"
  }
```

## What I'd add next

- Sign-in, so only signed-in people can add, edit or delete. The routes already have TODO notes marking where an Auth0 check would go.
- Tests for the routes and components.
- Sorting and filtering, for example by author or length.
