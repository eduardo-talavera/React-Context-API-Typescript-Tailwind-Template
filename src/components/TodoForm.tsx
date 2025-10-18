import { useState } from 'react';
import { useTodos } from '@/contexts/todos/useTodos';
import { type Todo } from '@/types/todo';

export const TodoForm = () => {
  const { dispatch } = useTodos();
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    dispatch({ type: 'ADD_TODO', payload: newTodo });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nueva tarea..."
      />
      <button type="submit">Agregar</button>
    </form>
  );
};
