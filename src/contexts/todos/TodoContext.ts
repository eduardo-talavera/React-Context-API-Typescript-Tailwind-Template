import { createContext } from 'react';
import { type TodoAction } from '@/types/todo';
import { type TodoState } from '@/reducers/todoReducer';

export interface TodoContextProps extends TodoState {
  dispatch: React.Dispatch<TodoAction>;
}

export const TodoContext = createContext<TodoContextProps | undefined>(undefined);
