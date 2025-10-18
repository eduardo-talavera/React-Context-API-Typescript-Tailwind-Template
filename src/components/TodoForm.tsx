import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useTodos } from '@/contexts/todos/useTodos';
import { type Todo } from '@/types/todo';
import { toast } from 'react-toastify';

export const TodoForm = () => {
  const { addTodo } = useTodos();
  const [todo, setTodo] = useState<Omit<Todo, 'id' | 'completed'>>({
    title: '',
    description: ''
  });

  const handleChange = ({ target: { name, value } }: ChangeEvent<HTMLInputElement>) => {
    setTodo({ ...todo, [name]:value })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!todo.title.trim() || !todo.description.trim()) 
        return toast.error('El titulo y la descripción son obligatorios');

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: todo.title,
      description: todo.description,
      completed: false,
    };

    addTodo(newTodo);
    setTodo({
      title: '',
      description: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2 mb-10">
      <input
        value={todo.title}
        name='title'
        onChange={handleChange}
        placeholder="Titulo de la tarea..."
        className="border border-slate-300  px-2 py-1 rounded"
      />
      <input
        value={todo.description}
        name='description'
        onChange={handleChange}
        placeholder="Descripción de la tarea..."
        className="border border-slate-300  px-2 py-1 rounded"
      />
      <button 
        type="submit"
        className="bg-blue-600 text-white px-3 py-1 rounded cursor-pointer"
      >
        Agregar
      </button>
    </form>
  );
};
