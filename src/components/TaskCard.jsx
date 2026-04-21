import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

export default function TaskCard({ task, onDelete, isOverlay = false }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: isOverlay })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const base =
    'group relative rounded-2xl bg-[#F1F5F9] px-3.5 py-2.5 text-sm text-[#1F2937] shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md'

  if (isOverlay) {
    return (
      <div className={`${base} cursor-grabbing rotate-1 scale-[1.02] shadow-xl ring-2 ring-[#84A98C]/60`}>
        <p className="whitespace-pre-wrap break-words pr-6">{task.content}</p>
      </div>
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`${base} cursor-grab touch-none active:cursor-grabbing ${
        isDragging ? 'opacity-40' : ''
      }`}
    >
      <p className="whitespace-pre-wrap break-words pr-6">{task.content}</p>
      {onDelete && (
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="absolute right-1.5 top-1.5 rounded-md p-1 text-[#6B7280] opacity-0 transition-opacity hover:bg-black/5 hover:text-rose-500 group-hover:opacity-100"
          aria-label="Delete task"
          title="Delete task"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
