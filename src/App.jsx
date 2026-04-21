import { useEffect, useState } from 'react'

import Home from './components/Home'
import Board from './components/Board'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  STORAGE_KEY,
  defaultStore,
  createDefaultBoardData,
} from './data/initialData'


function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`
}

function readBoardIdFromHash() {
  const hash = typeof window !== 'undefined' ? window.location.hash : ''
  const match = hash.match(/^#\/board\/(.+)$/)
  return match ? decodeURIComponent(match[1]) : null
}

export default function App() {
  const [store, setStore] = useLocalStorage(STORAGE_KEY, defaultStore)
  const [activeBoardId, setActiveBoardId] = useState(() =>
    readBoardIdFromHash(),
  )

  // Sync activeBoardId <-> URL hash so the browser Back button navigates
  // between the Home page and an open board.
  useEffect(() => {
    const onHashChange = () => setActiveBoardId(readBoardIdFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openBoard = (id) => {
    if (!id) return
    const nextHash = `#/board/${encodeURIComponent(id)}`
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash
    } else {
      setActiveBoardId(id)
    }
  }

  const goHome = () => {
    if (window.location.hash) {
      // Let the browser back button take us here naturally; if called
      // programmatically just clear the hash.
      history.pushState(null, '', window.location.pathname + window.location.search)
      setActiveBoardId(null)
    } else {
      setActiveBoardId(null)
    }
  }

  const boards = store.boardOrder
    .map((id) => store.boards[id])
    .filter(Boolean)

  const activeBoard = activeBoardId ? store.boards[activeBoardId] : null

  const createBoard = (name) => {
    const trimmed = name.trim()
    if (!trimmed) return null
    const id = uid('board')
    setStore((prev) => ({
      ...prev,
      boards: {
        ...prev.boards,
        [id]: {
          id,
          name: trimmed,
          createdAt: Date.now(),
          data: createDefaultBoardData(),
        },
      },
      boardOrder: [...prev.boardOrder, id],
    }))
    return id
  }

  const renameBoard = (boardId, name) => {
    const trimmed = name.trim()
    if (!trimmed) return
    setStore((prev) => ({
      ...prev,
      boards: {
        ...prev.boards,
        [boardId]: { ...prev.boards[boardId], name: trimmed },
      },
    }))
  }

  const deleteBoard = (boardId) => {
    setStore((prev) => {
      const { [boardId]: _removed, ...restBoards } = prev.boards
      return {
        ...prev,
        boards: restBoards,
        boardOrder: prev.boardOrder.filter((id) => id !== boardId),
      }
    })
    if (activeBoardId === boardId) setActiveBoardId(null)
  }

  const updateBoardData = (boardId, updater) => {
    setStore((prev) => {
      const board = prev.boards[boardId]
      if (!board) return prev
      const nextData =
        typeof updater === 'function' ? updater(board.data) : updater
      return {
        ...prev,
        boards: {
          ...prev.boards,
          [boardId]: { ...board, data: nextData },
        },
      }
    })
  }

  if (!activeBoard) {
    return (
      <Home
        boards={boards}
        onOpen={openBoard}
        onCreate={(name) => {
          const id = createBoard(name)
          if (id) openBoard(id)
        }}
        onRename={renameBoard}
        onDelete={deleteBoard}
      />
    )
  }

  return (
    <Board
      board={activeBoard}
      onRename={(name) => renameBoard(activeBoard.id, name)}
      onUpdateData={(updater) => updateBoardData(activeBoard.id, updater)}
    />
  )
}
