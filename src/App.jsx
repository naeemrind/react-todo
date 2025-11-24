import { useRef, useState } from "react"
import "./App.css"

function App() {
  const titleRef = useRef()
  const descriptionRef = useRef()
  const [todoList, setTodoList] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newTodo = {
      title: titleRef.current.value,
      description: descriptionRef.current.value
    }
    
    todoList.push(newTodo)
    setTodoList([...todoList])
    
    titleRef.current.value = ""
    descriptionRef.current.value = ""
  }

  const removeTodo = (idx) => {
    console.log("removing todo at index:", idx)
    todoList.splice(idx, 1)
    setTodoList([...todoList])
  }

  const updateTodo = (idx) => {
    console.log("editing todo at index:", idx)
    const newTitle = prompt("Enter new title:", todoList[idx].title)
    const newDesc = prompt("Enter new description:", todoList[idx].description)
    
    if (newTitle !== null && newTitle !== "") {
      if (newDesc !== null && newDesc !== "") {
        todoList[idx].title = newTitle
        todoList[idx].description = newDesc
        setTodoList([...todoList])
      }
    }
  }

  return (
    <>
      <h1>Todo App</h1>

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="enter title" 
          ref={titleRef} 
        />
        <input 
          type="text" 
          placeholder="enter description" 
          ref={descriptionRef} 
        />
        <button type="submit">Add Task</button>
      </form>

      <div className="parent">
        {todoList.length === 0 ? (
          <h1>No todo found</h1>
        ) : (
          todoList.map((todo, idx) => {
            return (
              <div key={idx} className="children">
                <h1>title: {todo.title}</h1>
                <h1>desc: {todo.description}</h1>
                <button onClick={() => removeTodo(idx)} className="deleteBtn">Delete</button>
                <button onClick={() => updateTodo(idx)} className="editBtn">Edit</button>
              </div>
            )
          })
        )}
      </div>
    </>
  )
}

export default App