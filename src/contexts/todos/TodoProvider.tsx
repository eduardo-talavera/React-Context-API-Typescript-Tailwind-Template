import { useReducer } from 'react';
import { TodoContext } from './TodoContext';
import { todoReducer, type TodoState } from '../../reducers/todoReducer';

const initialState: TodoState = { todos: [] };

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  return (
    <TodoContext.Provider value={{ ...state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};
