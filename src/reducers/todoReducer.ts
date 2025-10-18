import type { Todo, TodoAction } from '../types/todo';

export interface TodoState {
  todos: Todo[];
}

export const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'SET_TODOS':
      return { todos: action.payload };

    case 'ADD_TODO':
      return { todos: [...state.todos, action.payload] };

    case 'TOGGLE_TODO':
      return {
        todos: state.todos.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };

    case 'DELETE_TODO':
      return { todos: state.todos.filter((t) => t.id !== action.payload) };

    default:
      return state;
  }
};
