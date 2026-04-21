import { useState } from 'react'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'

import TaskCard from './TaskCard'

export default function Inbox({ column, tasks, onAddTask, onDeleteTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  const [adding, setAdding] = useState(false)
  const [value, setValue] = useState('')

  const submit = () => {
    if (!value.trim()) {
      setAdding(false)
      return
    }
    onAddTask(value)
    setValue('')
    setAdding(false)
  }

  return (
    <aside
      className={`flex h-full w-[280px] shrink-0 flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition-colors ${
        isOver ? 'bg-[#F1F5F9]' : ''
      }`}
    >
      <header className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-[#1F2937]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#A7C7E7]/40 text-[#1F2937]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-6l-2 3h-4l-2-3H2" />
              <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
            </svg>
          </span>
          <span>Inbox</span>
          <span className="ml-1 rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#6B7280]">
            {tasks.length}
          </span>
        </div>
      </header>

      <div className="px-4">
        {adding ? (
          <div className="flex flex-col gap-2 rounded-2xl bg-[#F1F5F9] p-3 ring-1 ring-black/5">
            <textarea
              autoFocus
              rows={2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  submit()
                }
                if (e.key === 'Escape') {
                  setValue('')
                  setAdding(false)
                }
              }}
              placeholder="What needs doing?"
              className="w-full resize-none bg-transparent text-sm text-[#1F2937] outline-none placeholder:text-[#6B7280]"
            />
            <div className="flex items-center gap-2">
              <button
                onClick={submit}
                className="rounded-full bg-[#84A98C] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#6F9479]"
              >
                Add card
              </button>
              <button
                onClick={() => {
                  setValue('')
                  setAdding(false)
                }}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-[#6B7280] hover:bg-black/5 hover:text-[#1F2937]"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="w-full rounded-2xl border border-dashed border-[#d1d5db] bg-white px-4 py-2.5 text-left text-sm font-medium text-[#6B7280] transition-colors hover:border-[#84A98C] hover:text-[#1F2937]"
          >
            + Add a card
          </button>
        )}
      </div>

      <div
        ref={setNodeRef}
        className="mt-3 flex flex-1 flex-col gap-2 overflow-y-auto px-4 pb-6"
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#e5e7eb] py-6 text-center text-xs text-[#6B7280]">
            Your inbox is empty
          </div>
        )}
      </div>
    </aside>
  )
}
