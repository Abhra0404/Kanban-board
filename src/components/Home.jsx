import { useState } from 'react'

import { accentFor } from '../data/accents'
import { INBOX_ID } from '../data/initialData'

function countTasks(board) {
  let count = 0
  for (const col of Object.values(board.data.columns)) {
    count += col.taskIds.length
  }
  return count
}

function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export default function Home({ boards, onOpen, onCreate, onRename, onDelete }) {
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')

  const submit = () => {
    if (!name.trim()) {
      setCreating(false)
      return
    }
    onCreate(name)
    setName('')
    setCreating(false)
  }

  return (
    <div className="min-h-screen w-full bg-[#F8F5F2]">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        {/* Hero */}
        <section className="overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 sm:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#84A98C]/15 px-3 py-1 text-xs font-semibold text-[#6F9479]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#84A98C]" />
                Flow Kanban
              </span>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#1F2937] sm:text-4xl">
                Plan calmly.
                <br />
                Ship steadily.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                A quiet little Kanban app for your projects. Capture ideas in the
                Inbox, drag them into lists, and watch things move. Everything is
                saved in your browser — no account, no fuss.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 text-xs text-[#6B7280]">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-3 py-1">
                  <Dot /> Drag &amp; drop
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-3 py-1">
                  <Dot /> Multiple boards
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-3 py-1">
                  <Dot /> Saved locally
                </span>
              </div>
            </div>

            <div className="relative hidden shrink-0 sm:block">
              <Illustration />
            </div>
          </div>
        </section>

        {/* Boards */}
        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#1F2937]">
                Your boards
              </h2>
              <p className="text-xs text-[#6B7280]">
                Open an existing board or start a new one.
              </p>
            </div>
            {!creating && (
              <button
                onClick={() => setCreating(true)}
                className="rounded-full bg-[#84A98C] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6F9479]"
              >
                + New board
              </button>
            )}
          </div>

          {creating && (
            <div className="mt-4 flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:flex-row sm:items-center">
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') submit()
                  if (e.key === 'Escape') {
                    setName('')
                    setCreating(false)
                  }
                }}
                placeholder="Board name (e.g. Personal, Work, Launch plan)"
                className="flex-1 rounded-xl bg-[#F1F5F9] px-3 py-2 text-sm text-[#1F2937] outline-none placeholder:text-[#6B7280] focus:ring-2 focus:ring-[#84A98C]/60"
              />
              <div className="flex items-center gap-2">
                <button
                  onClick={submit}
                  className="rounded-full bg-[#84A98C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6F9479]"
                >
                  Create
                </button>
                <button
                  onClick={() => {
                    setName('')
                    setCreating(false)
                  }}
                  className="rounded-full px-3 py-2 text-sm font-medium text-[#6B7280] hover:bg-black/5 hover:text-[#1F2937]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board, i) => (
              <BoardCard
                key={board.id}
                board={board}
                accent={accentFor(i)}
                onOpen={() => onOpen(board.id)}
                onRename={(next) => onRename(board.id, next)}
                onDelete={() => {
                  if (
                    window.confirm(
                      `Delete board "${board.name}"? This can't be undone.`,
                    )
                  ) {
                    onDelete(board.id)
                  }
                }}
              />
            ))}

            <button
              onClick={() => setCreating(true)}
              className="flex min-h-[140px] items-center justify-center rounded-2xl border border-dashed border-[#d1d5db] bg-white/60 p-6 text-sm font-medium text-[#6B7280] transition-colors hover:border-[#84A98C] hover:bg-white hover:text-[#1F2937]"
            >
              + New board
            </button>
          </div>
        </section>

        <footer className="mt-12 text-center text-xs text-[#6B7280]">
          Built with React, Tailwind &amp; dnd-kit · Data stays on your device
        </footer>
      </div>
    </div>
  )
}

function BoardCard({ board, accent, onOpen, onRename, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(board.name)

  const inboxCount =
    board.data.columns[INBOX_ID]?.taskIds.length ?? 0
  const totalCount = countTasks(board)
  const otherColumns = board.data.columnOrder.filter((id) => id !== INBOX_ID)

  const commit = () => {
    setEditing(false)
    if (draft.trim() && draft !== board.name) onRename(draft)
    else setDraft(board.name)
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className={`h-1.5 w-full ${accent.stripe}`} />
      <button
        onClick={onOpen}
        className="flex flex-1 flex-col items-start gap-2 px-5 pt-4 pb-2 text-left"
      >
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation()
              if (e.key === 'Enter') commit()
              if (e.key === 'Escape') {
                setDraft(board.name)
                setEditing(false)
              }
            }}
            className="w-full rounded-md bg-[#F1F5F9] px-2 py-1 text-base font-semibold text-[#1F2937] outline-none ring-2 ring-[#84A98C]/60"
          />
        ) : (
          <h3 className="text-base font-semibold tracking-tight text-[#1F2937]">
            {board.name}
          </h3>
        )}
        <p className="text-xs text-[#6B7280]">
          {totalCount} {totalCount === 1 ? 'card' : 'cards'} · {otherColumns.length}{' '}
          {otherColumns.length === 1 ? 'list' : 'lists'}
          {board.createdAt ? ` · created ${formatDate(board.createdAt)}` : ''}
        </p>
        <div className="mt-2 flex items-center gap-2 text-[11px] text-[#6B7280]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#A7C7E7]/25 px-2 py-0.5 font-medium text-[#1F2937]">
            Inbox {inboxCount}
          </span>
          {otherColumns.slice(0, 2).map((id) => {
            const col = board.data.columns[id]
            if (!col) return null
            return (
              <span
                key={id}
                className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-2 py-0.5"
              >
                {col.title} {col.taskIds.length}
              </span>
            )
          })}
          {otherColumns.length > 2 && (
            <span className="text-[#6B7280]">
              +{otherColumns.length - 2}
            </span>
          )}
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-[#F1F5F9] px-5 py-2.5">
        <button
          onClick={onOpen}
          className="text-xs font-semibold text-[#6F9479] hover:text-[#527a5b]"
        >
          Open board →
        </button>
        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setDraft(board.name)
              setEditing(true)
            }}
            className="rounded-full p-1.5 text-[#6B7280] hover:bg-[#F1F5F9] hover:text-[#1F2937]"
            title="Rename"
            aria-label="Rename board"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="rounded-full p-1.5 text-[#6B7280] hover:bg-[#F1F5F9] hover:text-rose-500"
            title="Delete"
            aria-label="Delete board"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-[#84A98C]" />
}

function Illustration() {
  return (
    <div className="relative h-40 w-56">
      <div className="absolute left-0 top-2 h-32 w-20 rounded-2xl bg-[#F1F5F9] shadow-sm ring-1 ring-black/5">
        <div className="mx-2 mt-2 h-1 rounded-full bg-[#84A98C]" />
        <div className="mx-2 mt-3 h-6 rounded-lg bg-white shadow-sm" />
        <div className="mx-2 mt-2 h-6 rounded-lg bg-white shadow-sm" />
      </div>
      <div className="absolute left-20 top-0 h-36 w-20 rotate-2 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <div className="mx-2 mt-2 h-1 rounded-full bg-[#A7C7E7]" />
        <div className="mx-2 mt-3 h-6 rounded-lg bg-[#F1F5F9]" />
        <div className="mx-2 mt-2 h-6 rounded-lg bg-[#F1F5F9]" />
        <div className="mx-2 mt-2 h-6 rounded-lg bg-[#F1F5F9]" />
      </div>
      <div className="absolute left-40 top-4 h-28 w-16 -rotate-3 rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <div className="mx-2 mt-2 h-1 rounded-full bg-[#E8C4A2]" />
        <div className="mx-2 mt-3 h-6 rounded-lg bg-[#F1F5F9]" />
      </div>
    </div>
  )
}
