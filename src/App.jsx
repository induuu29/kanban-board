import { useState } from 'react'
import './App.css'
import CreateTask from './kanban/CreateTask'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      < CreateTask />
    </>
  )
}

export default App
