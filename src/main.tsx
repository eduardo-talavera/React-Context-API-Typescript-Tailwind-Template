import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Router from './Router'
import { TodoProvider } from '@/contexts/todos/TodoProvider'
import { UiProvider } from '@/contexts/ui/UIProvider'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UiProvider>
      <TodoProvider>
        <Router />
      </TodoProvider>
    </UiProvider>
  </StrictMode>,
)
