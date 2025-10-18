export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'TOGGLE_TODO'; id: string } 
  | { type: 'DELETE_TODO'; id: string }
  | { type: 'SET_TODOS'; payload: Todo[] };

