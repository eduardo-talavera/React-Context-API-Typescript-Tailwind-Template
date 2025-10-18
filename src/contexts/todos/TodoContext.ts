import { createContext } from 'react';
import { type Todo, type TodoAction } from '@/types/todo';
import { type TodoState } from '@/reducers/todoReducer';

export interface TodoContextProps extends TodoState {
  dispatch: React.Dispatch<TodoAction>;
  addTodo: (payload: Todo) => void;
  setTodos: (payload: Todo[]) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

export const TodoContext = createContext<TodoContextProps | undefined>(undefined);
