import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'

import TaskCard from './TaskCard'
import AddTask from './AddTask'

export default function Column({
  column,
  tasks,
  accent,
  onAddTask,
  onDeleteTask,
  onRenameColumn,
  onDeleteColumn,
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleDraft, setTitleDraft] = useState(column.title)

  const commitTitle = () => {
    setEditingTitle(false)
    if (titleDraft.trim() && titleDraft !== column.title) {
      onRenameColumn(titleDraft)
    } else {
      setTitleDraft(column.title)
    }
  }

  return (
    <div
      className={`flex h-fit w-[280px] shrink-0 flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow ${
        isOver ? 'ring-2 ring-[#84A98C]/60' : ''
      }`}
    >
      <div className={`h-1 w-full ${accent.stripe}`} />
      <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
        {editingTitle ? (
          <input
            autoFocus
            value={titleDraft}
            onChange={(e) => setTitleDraft(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitTitle()
              if (e.key === 'Escape') {
                setTitleDraft(column.title)
                setEditingTitle(false)
              }
            }}
            className="w-full rounded-md bg-[#F1F5F9] px-2 py-1 text-sm font-semibold text-[#1F2937] outline-none ring-2 ring-[#84A98C]/60"
          />
        ) : (
          <button
            onClick={() => setEditingTitle(true)}
            className="flex-1 truncate text-left text-sm font-semibold tracking-tight text-[#1F2937]"
            title="Click to rename"
          >
            {column.title}
            <span className="ml-2 inline-flex items-center rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#6B7280]">
              {tasks.length}
            </span>
          </button>
        )}
        <button
          onClick={() => {
            if (
              tasks.length === 0 ||
              window.confirm(`Delete list "${column.title}" and its cards?`)
            ) {
              onDeleteColumn()
            }
          }}
          className="rounded p-1 text-[#6B7280] hover:bg-[#F1F5F9] hover:text-rose-500"
          aria-label="Delete list"
          title="Delete list"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
          </svg>
        </button>
      </header>

      <div
        ref={setNodeRef}
        className="flex flex-col gap-2 px-3 pt-1 min-h-[16px]"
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
      </div>

      <div className="px-3 pb-3 pt-2">
        <AddTask onAdd={onAddTask} />
      </div>
    </div>
  )
}
