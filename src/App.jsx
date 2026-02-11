import { useState, useEffect } from "react";
import "./App.css";
import {ToastContainer, toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// function Appp() {
//   return <h1>My To-Do App</h1>;
// }

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");


  // functions
  // to add tasks
  const addTask = () => {
  if (!title || !deadline) return;

  const newTask = {
    id: Date.now(),
    title,
    completed: false,
    deadline,
  };

  setTasks([...tasks, newTask]);
  setTitle("");
  setDeadline("");
  };

  // toggle completed state
  const toggleComplete = (id) =>{
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
       )
    );
  };

  // delete tasks
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  };

  // to update tasks
  const updateTask = (id) => {
    const newTitle = prompt("Update Task");
    if (!newTitle) return;

    setTasks(
      tasks.map((task) => task.id === id ? { ...task, title: newTitle } : task )
    );
  };

  // to start edit
  const startEdit = (task) => {
    setEditingTaskId(task.id);
    setEditedTitle(task.title);
  }

  //  save edited task
  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) => 
        task.id === id ? { ...task, title: editedTitle } : task
      )
    );
    setEditingTaskId(null);
    setEditedTitle("");
  };

  // cancel edit
  const cancelEdit = () => {
    setEditingTaskId(null);
    setEditedTitle("");
  };



  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach((task) => {
        if (!task.completed && new Date(task.deadline) < now) {
          toast.error(`Dealine missed: ${task.title}`);
        }
      });

    }, 60000);
    return () =>clearInterval(interval);
  }, [tasks]);


  return (
    <div className="app">
      <div className="card">
        <h1>To-Do App</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Task name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div className="task-left">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                />

                {editingTaskId === task.id ? (
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                  />
                ) : (
                  <span className={task.completed ? "completed" : ""}>
                    {task.title}
                  </span>
                )}
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                {editingTaskId === task.id ? (
                  <>
                    <button onClick={() => saveEdit(task.id)}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(task)}>Edit</button>
                    <button onClick={() => deleteTask(task.id)}>Delete</button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>


        <ToastContainer />
      </div>
    </div>
  );
}


export default App;