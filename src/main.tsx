import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Router from './Router'
import { TodoProvider } from './contexts/todos/TodoProvider'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TodoProvider>
      <Router />
    </TodoProvider>
  </StrictMode>,
)
