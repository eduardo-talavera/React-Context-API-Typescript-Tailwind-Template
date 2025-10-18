import { useTodos } from '@/contexts/todos/useTodos';

export const TodoList = () => {
  const { todos, dispatch } = useTodos();

  if (todos.length === 0) return <p>No hay tareas aún.</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              marginRight: '1rem',
            }}
          >
            {todo.title}
          </span>
          <button onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}>
            {todo.completed ? 'Desmarcar' : 'Completar'}
          </button>
          <button
            onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
            style={{ marginLeft: '0.5rem' }}
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
};
