# Kanban

A minimal, calm Kanban board built with React, Vite, and Tailwind CSS. Organize work across multiple boards, drag tasks between columns, and keep an always-available Inbox for quick capture. Everything persists locally in your browser — no account, no backend.

## Features

- **Multiple boards** — create, rename, and delete boards from the Home screen.
- **Drag & drop** — move tasks between columns (and the Inbox) powered by [`@dnd-kit`](https://dndkit.com/).
- **Inbox** — a dedicated quick-capture lane on every board.
- **Custom columns** — add, rename, and reorder columns to match your workflow.
- **Accent colors** — tasks and columns pick up soft accent colors for visual grouping.
- **URL-routed boards** — each board has its own hash URL, so the browser Back button works as expected.
- **Local-first** — state is saved to `localStorage`; your data never leaves the device.
- **Keyboard accessible** — drag-and-drop works with keyboard sensors.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [`@dnd-kit/core`](https://dndkit.com/) + `@dnd-kit/sortable`

## Getting Started

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the URL printed by Vite (typically <http://localhost:5173>).

### Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Build a production bundle to `dist/` |
| `npm run preview` | Preview the production build         |
| `npm run lint`    | Run ESLint across the project        |

## Project Structure

```
src/
  App.jsx              # Top-level state, board routing
  main.jsx             # React entry point
  index.css            # Tailwind + global styles
  components/
    Home.jsx           # Board list / landing page
    Board.jsx          # Single board view, DnD context
    Column.jsx         # Column with sortable tasks
    Inbox.jsx          # Quick-capture inbox lane
    TaskCard.jsx       # Draggable task card
    AddColumn.jsx      # Inline "add column" control
    AddTask.jsx        # Inline "add task" control
  data/
    initialData.js     # Storage key + default store shape
    accents.js         # Accent color palette
  hooks/
    useLocalStorage.js # Tiny localStorage-backed useState
```

## Data & Persistence

All board state lives in `localStorage` under a single key defined in [src/data/initialData.js](src/data/initialData.js). Clearing site data will reset the app to a fresh default board.

## Color Palette

| Role             | Color       | Hex       |
| ---------------- | ----------- | --------- |
| Background       | Warm beige  | `#F8F5F2` |
| Column           | Light cream | `#FFFFFF` |
| Card             | Soft grey   | `#F1F5F9` |
| Primary Accent   | Sage green  | `#84A98C` |
| Secondary Accent | Muted blue  | `#A7C7E7` |
| Text             | Dark grey   | `#1F2937` |
| Muted Text       | Light grey  | `#6B7280` |
| Role             | Color       | Hex       |
| ---------------- | ----------- | --------- |
| Background       | Warm beige  | `#F8F5F2` |
| Column           | Light cream | `#FFFFFF` |
| Card             | Soft grey   | `#F1F5F9` |
| Primary Accent   | Sage green  | `#84A98C` |
| Secondary Accent | Muted blue  | `#A7C7E7` |
| Text             | Dark grey   | `#1F2937` |
| Muted Text       | Light grey  | `#6B7280` |
