import { useReducer } from 'react';
import { TodoContext } from './TodoContext';
import { todoReducer, type TodoState } from '../../reducers/todoReducer';
import type { Todo } from '@/types/todo';

const initialState: TodoState = { todos: [] };

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const addTodo = (payload: Todo) => {
    dispatch({ type: 'ADD_TODO', payload });
  }
  const setTodos = (payload: Todo[]) => {
    dispatch({ type: 'SET_TODOS', payload });
  }
  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE_TODO', id });
  }
  const deleteTodo = (id: string) => {
    dispatch({ type: 'DELETE_TODO', id });
  }

  return (
    <TodoContext.Provider 
      value={{ 
        ...state, 
        dispatch,
        addTodo,
        setTodos,
        toggleTodo,
        deleteTodo
      }}>
      {children}
    </TodoContext.Provider>
  );
};
