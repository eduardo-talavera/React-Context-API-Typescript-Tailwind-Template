export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'TOGGLE_TODO'; payload: string } 
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'SET_TODOS'; payload: Todo[] };
