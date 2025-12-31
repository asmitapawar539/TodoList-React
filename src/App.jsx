import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './Components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const handleAdd = () => {
    if (!todo.trim()) return; // avoid adding empty todos
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    const id = e.target.name
    const updatedTodos = todos.map(item =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    )
    setTodos(updatedTodos)
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  const handleEdit = (id) => {
    const toEdit = todos.find(item => item.id === id)
    setTodo(toEdit.todo)
    setTodos(todos.filter(item => item.id !== id))
  }

  return (
    <>
      <Navbar />
      <div className="container bg-violet-200 mx-auto my-3 py-2 rounded-xl w-[94%] p-8 min-h-[80vh]">
        <div className="addtodo">
          <h1 className='text-xl font-bold m-3'>Add a Todo</h1>
          <input type="text" onChange={handleChange} value={todo} className='w-80' />
          <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 p-3 m-5 py-1 text-white rounded-md mx-8 font-bold'>Add</button>
        </div>
        <h1 className='text-xl font-bold'>Your Todos</h1>
        <div className="todos">
          {todos.map(item => (
            <div key={item.id} className="todo flex justify-between my-3">
              <input
                name={item.id}
                onChange={handleCheckbox}
                type="checkbox"
                checked={item.isCompleted}
              />
              <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              <div className="buttons">
                <button onClick={() => handleEdit(item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-1 font-bold'>Edit</button>
                <button onClick={() => handleDelete(item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-1 font-bold'>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
