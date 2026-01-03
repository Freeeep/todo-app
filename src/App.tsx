import { useState } from 'react'
import './App.css'

type Todo = {
  id: number
  text: string
  completed: boolean
}

function App() {

const [todos, setTodos] = useState<Todo[]>([])
const [inputValue, setInputValue] = useState('')

const addTodo = () => {
  if (inputValue.trim() === '') return

  const newTodo : Todo = {
    id: Date.now(),
    text: inputValue,
    completed: false
  }

  setTodos([...todos, newTodo])
  setInputValue('')
}

const deleteTodo = (id : number) => {
  setTodos(todos.filter(todo => todo.id !== id))

}

const toggleTodo = (id: number) => {
  setTodos(todos.map(todo =>
    todo.id === id
    ? {...todo, completed: !todo.completed}
    : todo
  ))
}

  return (
    <div className="">
      <h1>My Todo List</h1>

      <input
      type = "text"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      className='border border-gray-300 rounded p-1 focus:ring-2 focus:ring-gray-500 focus:outline-none'/>
      <button onClick={addTodo} className='ml-2'>Add</button>
      {todos.length === 0 ?(
        <p>No todos yet. Add one above!</p>
      ):
        <ul>
          {todos.map(todo => (
            <li key={todo.id}>
              <span onClick={() => toggleTodo(todo.id)}
                style={{textDecoration: todo.completed ? 'line-through' : 'none'}}
                >
              {todo.text}
              </span>
              <button onClick={ () => deleteTodo(todo.id)} className='delete-btn'>Delete</button>
            </li>
          ))}

        </ul>
      }
    </div>
  )
}

export default App
