import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import TodoApp from './components/Todolist.tsx'
import CourseApp from './components/Course.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    
    <TodoApp/>
    <CourseApp/>
  </StrictMode>,
)
