# 💫 Creatorverse

A full-stack CRUD app for keeping track of your favorite content creators — built for the CodePath WEB103 prework.

Live at: _add your deployed link here_

## Features

### Required Features

- [x] Uses a logical component structure in React to create the frontend of the app
- [x] Displays at least five content creators on the homepage of the app
- [x] Each content creator item includes the creator's name, a link to their channel/page, and a short description of their content
- [x] API calls use the async/await design pattern via Supabase's JS client
- [x] Clicking on a content creator item takes the user to their details page with a unique URL
- [x] The user can edit a content creator to change their name, url, or description
- [x] The user can delete a content creator
- [x] The user can add a new content creator (name, url, description), and it appears in the displayed list

### Stretch Features

- [x] Custom bespoke styling (in place of Pico CSS) — a dark "constellation" theme with Fraunces/Inter/JetBrains Mono type
- [x] Content creators are displayed as cards instead of a list
- [x] Each card shows an image of the creator when an image URL is provided (falls back to initials in a gradient "orbit" ring)

## Tech stack

- **Frontend:** React + Vite, React Router
- **Backend / database:** Supabase (Postgres)
- **Styling:** Hand-written CSS with CSS custom properties (no UI framework)

## Project structure

```
src/
  client.js              # Supabase client setup
  App.jsx                # Route definitions + page chrome
  layout.css             # Shared layout & design-system styles
  components/
    CreatorCard.jsx       # Card shown in the grid on the homepage
    CreatorForm.jsx        # Shared form used by Add + Edit pages
  pages/
    ShowCreators.jsx      # Homepage — lists all creators
    ViewCreator.jsx        # Single creator detail page
    AddCreator.jsx          # Add a new creator
    EditCreator.jsx          # Edit an existing creator
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In the Table Editor, create a table called `creators` with these columns (in addition to the default `id`):
   - `name` — `text`
   - `url` — `text`
   - `description` — `text`
   - `imageurl` — `text`, nullable (lowercase, since Postgres lowercases unquoted identifiers)
3. Turn off Row Level Security for local development, or add policies that allow the operations you need.
4. Copy your Project URL and anon public API key from **Settings → API**.

### 3. Connect the app to Supabase

Open `src/client.js` and replace the placeholders:

```js
const URL = 'https://your-project-ref.supabase.co'
const API_KEY = 'your-public-anon-key'
```

### 4. Run the app

```bash
npm run dev
```

Visit the printed local URL (typically `http://localhost:5173`).

## Available scripts

- `npm run dev` — start the local dev server
- `npm run build` — build for production
- `npm run preview` — preview the production build locally
