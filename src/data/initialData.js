export const STORAGE_KEY = 'kanban-store-v3'
export const INBOX_ID = 'col-inbox'

export function createDefaultBoardData() {
  return {
    tasks: {
      't-welcome-1': {
        id: 't-welcome-1',
        content: 'Welcome to your new board 👋',
      },
      't-welcome-2': {
        id: 't-welcome-2',
        content: 'Drag me into "To Do" →',
      },
    },
    columns: {
      [INBOX_ID]: {
        id: INBOX_ID,
        title: 'Inbox',
        taskIds: ['t-welcome-1', 't-welcome-2'],
      },
      'col-todo': { id: 'col-todo', title: 'To Do', taskIds: [] },
      'col-progress': { id: 'col-progress', title: 'In Progress', taskIds: [] },
      'col-done': { id: 'col-done', title: 'Done', taskIds: [] },
    },
    columnOrder: [INBOX_ID, 'col-todo', 'col-progress', 'col-done'],
  }
}

export const defaultStore = {
  boards: {
    'board-starter': {
      id: 'board-starter',
      name: 'My first board',
      createdAt: Date.now(),
      data: {
        tasks: {
          'task-1': { id: 'task-1', content: 'Design landing page hero' },
          'task-2': { id: 'task-2', content: 'Write project README' },
          'task-3': { id: 'task-3', content: 'Review pull request #42' },
          'task-4': { id: 'task-4', content: 'Fix auth redirect bug' },
          'task-5': { id: 'task-5', content: 'Ship v1.0 release' },
        },
        columns: {
          [INBOX_ID]: {
            id: INBOX_ID,
            title: 'Inbox',
            taskIds: ['task-1', 'task-2'],
          },
          'col-todo': { id: 'col-todo', title: 'To Do', taskIds: [] },
          'col-progress': {
            id: 'col-progress',
            title: 'In Progress',
            taskIds: ['task-3', 'task-4'],
          },
          'col-done': { id: 'col-done', title: 'Done', taskIds: ['task-5'] },
        },
        columnOrder: [INBOX_ID, 'col-todo', 'col-progress', 'col-done'],
      },
    },
  },
  boardOrder: ['board-starter'],
}
