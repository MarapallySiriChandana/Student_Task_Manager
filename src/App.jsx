import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  function addTask() {

    if(taskInput.trim() === "") {
    return;
    }

    if(editIndex !== null) {

    const updatedTasks = [...tasks];

    updatedTasks[editIndex] = taskInput;

    setTasks(updatedTasks);

    setEditIndex(null);

   } else {

    setTasks([...tasks, taskInput]);

   }

   setTaskInput("");
  }
  function deleteTask(indexToDelete) {
    setTasks(
    tasks.filter((task, index) => index !== indexToDelete)
  );
  }
  function editTask(index) {
     setTaskInput(tasks[index]);
     setEditIndex(index);

  }
  return(
    <div className="container">
      <h1>Student Task Manager</h1>
      <p className="subtitle"> Manage your daily tasks efficiently</p>
      <p>Total Tasks: {tasks.length}</p>
        <div className="input-section">
        <input
           type="text"
           placeholder="Enter Task"
           value={taskInput}
           onChange={(event) => setTaskInput(event.target.value)}
         />

        <button onClick={addTask}>
           {editIndex !== null ? "Save Changes" : "Add Task"}
        </button>
    </div>
    {tasks.length === 0 && (
       <p className="empty-message">
          No tasks yet. Add your first task!
       </p>
     )}
      <ul>
         {tasks.map((task, index) => (
          <li key={index}>
              <span>{task}</span>
          <div className="button-group">
           <button onClick={() => editTask(index)}>
               Edit
           </button>

            <button onClick={() => deleteTask(index)}>
              Delete
             </button>
           </div>
          </li>
         ))}
       </ul>
    </div>
  )
}

export default App
