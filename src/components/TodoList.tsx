import { useTodos } from '@/contexts/todos/useTodos';
import { useNavigate } from 'react-router-dom';

export const TodoList = () => {
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const navigate = useNavigate();

  if (todos.length === 0) return <p>No hay tareas aún.</p>;

  return (
    <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5'>
      {todos.map((todo) => (
        <li 
          key={todo.id} 
          className='bg-white p-5 rounded shadow-md'
        >
          <span
            className={`mr-5 cursor-pointer ${todo.completed ? 'line-through text-gray-400' : ''}`}
            onClick={() => navigate(`/${todo.id}`)}
          >
            {todo.title}
          </span>
         <div className='mt-5'>
          <button className='cursor-pointer text-slate-500' onClick={() => toggleTodo(todo.id)}>
              {todo.completed ? 'Desmarcar' : 'Completar'}
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700 cursor-pointer ml-5"
            >
              Eliminar
            </button>
         </div>
        </li>
      ))}
    </ul>
  );
};
