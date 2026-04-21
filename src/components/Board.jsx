import { useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'

import Column from './Column'
import Inbox from './Inbox'
import TaskCard from './TaskCard'
import AddColumn from './AddColumn'
import { INBOX_ID } from '../data/initialData'
import { accentFor } from '../data/accents'

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`
}

export default function Board({ board, onRename, onUpdateData }) {
  const data = board.data
  const [activeTaskId, setActiveTaskId] = useState(null)
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(board.name)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const setData = (updater) => onUpdateData(updater)

  const activeTask = activeTaskId ? data.tasks[activeTaskId] : null

  const taskColumnMap = useMemo(() => {
    const map = {}
    for (const col of Object.values(data.columns)) {
      for (const tid of col.taskIds) map[tid] = col.id
    }
    return map
  }, [data.columns])

  const findContainer = (id) => {
    if (!id) return null
    if (data.columns[id]) return id
    return taskColumnMap[id] ?? null
  }

  const handleDragStart = (event) => setActiveTaskId(event.active.id)

  const handleDragOver = (event) => {
    const { active, over } = event
    if (!over) return
    const activeId = active.id
    const overId = over.id
    if (activeId === overId) return

    const activeCol = findContainer(activeId)
    const overCol = findContainer(overId)
    if (!activeCol || !overCol || activeCol === overCol) return

    setData((prev) => {
      const activeCols = prev.columns[activeCol]
      const overCols = prev.columns[overCol]
      const activeItems = [...activeCols.taskIds]
      const overItems = [...overCols.taskIds]
      const activeIndex = activeItems.indexOf(activeId)
      if (activeIndex === -1) return prev

      let newIndex
      if (prev.columns[overId]) {
        newIndex = overItems.length
      } else {
        const overIndex = overItems.indexOf(overId)
        newIndex = overIndex >= 0 ? overIndex : overItems.length
      }

      activeItems.splice(activeIndex, 1)
      overItems.splice(newIndex, 0, activeId)

      return {
        ...prev,
        columns: {
          ...prev.columns,
          [activeCol]: { ...activeCols, taskIds: activeItems },
          [overCol]: { ...overCols, taskIds: overItems },
        },
      }
    })
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveTaskId(null)
    if (!over) return
    const activeId = active.id
    const overId = over.id
    const activeCol = findContainer(activeId)
    const overCol = findContainer(overId)
    if (!activeCol || !overCol) return

    if (activeCol === overCol) {
      setData((prev) => {
        const col = prev.columns[activeCol]
        const oldIndex = col.taskIds.indexOf(activeId)
        const newIndex = prev.columns[overId]
          ? col.taskIds.length - 1
          : col.taskIds.indexOf(overId)
        if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex)
          return prev
        return {
          ...prev,
          columns: {
            ...prev.columns,
            [activeCol]: {
              ...col,
              taskIds: arrayMove(col.taskIds, oldIndex, newIndex),
            },
          },
        }
      })
    }
  }

  const handleDragCancel = () => setActiveTaskId(null)

  const addTask = (columnId, content) => {
    const trimmed = content.trim()
    if (!trimmed) return
    const id = uid('task')
    setData((prev) => ({
      ...prev,
      tasks: { ...prev.tasks, [id]: { id, content: trimmed } },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          taskIds: [...prev.columns[columnId].taskIds, id],
        },
      },
    }))
  }

  const deleteTask = (taskId) => {
    setData((prev) => {
      const colId = Object.values(prev.columns).find((c) =>
        c.taskIds.includes(taskId),
      )?.id
      if (!colId) return prev
      const { [taskId]: _removed, ...restTasks } = prev.tasks
      return {
        ...prev,
        tasks: restTasks,
        columns: {
          ...prev.columns,
          [colId]: {
            ...prev.columns[colId],
            taskIds: prev.columns[colId].taskIds.filter((t) => t !== taskId),
          },
        },
      }
    })
  }

  const addColumn = (title) => {
    const trimmed = title.trim()
    if (!trimmed) return
    const id = uid('col')
    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [id]: { id, title: trimmed, taskIds: [] },
      },
      columnOrder: [...prev.columnOrder, id],
    }))
  }

  const renameColumn = (columnId, title) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [columnId]: { ...prev.columns[columnId], title: trimmed },
      },
    }))
  }

  const deleteColumn = (columnId) => {
    if (columnId === INBOX_ID) return
    setData((prev) => {
      const col = prev.columns[columnId]
      if (!col) return prev
      const remainingTasks = { ...prev.tasks }
      for (const tid of col.taskIds) delete remainingTasks[tid]
      const { [columnId]: _removed, ...restCols } = prev.columns
      return {
        ...prev,
        tasks: remainingTasks,
        columns: restCols,
        columnOrder: prev.columnOrder.filter((c) => c !== columnId),
      }
    })
  }

  const commitName = () => {
    setEditingName(false)
    if (nameDraft.trim() && nameDraft !== board.name) {
      onRename(nameDraft)
    } else {
      setNameDraft(board.name)
    }
  }

  const inboxColumn = data.columns[INBOX_ID]
  const inboxTasks = (inboxColumn?.taskIds ?? [])
    .map((tid) => data.tasks[tid])
    .filter(Boolean)
  const boardColumnIds = data.columnOrder.filter((id) => id !== INBOX_ID)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="flex h-screen w-full gap-4 overflow-hidden bg-[#F8F5F2] p-4">
        {inboxColumn && (
          <Inbox
            column={inboxColumn}
            tasks={inboxTasks}
            onAddTask={(content) => addTask(INBOX_ID, content)}
            onDeleteTask={deleteTask}
          />
        )}

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-3xl bg-white/40 shadow-sm ring-1 ring-black/5 backdrop-blur">
          <div className="flex items-center justify-between gap-3 border-b border-[#e5e7eb] bg-white/70 px-6 py-4 backdrop-blur">
            <div className="flex min-w-0 items-center gap-3">
              <div className="min-w-0">
                {editingName ? (
                  <input
                    autoFocus
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    onBlur={commitName}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') commitName()
                      if (e.key === 'Escape') {
                        setNameDraft(board.name)
                        setEditingName(false)
                      }
                    }}
                    className="w-full rounded-md bg-[#F1F5F9] px-2 py-1 text-base font-semibold text-[#1F2937] outline-none ring-2 ring-[#84A98C]/60"
                  />
                ) : (
                  <button
                    onClick={() => {
                      setNameDraft(board.name)
                      setEditingName(true)
                    }}
                    className="truncate text-left text-lg font-semibold tracking-tight text-[#1F2937] hover:text-[#6F9479]"
                    title="Click to rename board"
                  >
                    {board.name}
                  </button>
                )}
                <p className="text-xs text-[#6B7280]">
                  Capture ideas in the Inbox, then drag them into a list.
                </p>
              </div>
            </div>
          </div>

          <div className="board-scroll flex-1 overflow-x-auto overflow-y-hidden px-6 py-5">
            <div className="flex h-full items-start gap-4">
              {boardColumnIds.map((colId, index) => {
                const column = data.columns[colId]
                if (!column) return null
                const tasks = column.taskIds
                  .map((tid) => data.tasks[tid])
                  .filter(Boolean)
                return (
                  <Column
                    key={column.id}
                    column={column}
                    tasks={tasks}
                    accent={accentFor(index)}
                    onAddTask={(content) => addTask(column.id, content)}
                    onDeleteTask={deleteTask}
                    onRenameColumn={(title) => renameColumn(column.id, title)}
                    onDeleteColumn={() => deleteColumn(column.id)}
                  />
                )
              })}
              <AddColumn onAdd={addColumn} />
            </div>
          </div>
        </main>
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
        {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  )
}
