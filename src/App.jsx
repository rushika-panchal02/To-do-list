import { useState, useEffect } from 'react'
import ToDOInput from './ToDoInput'
import './App.css'
import TodoList from './ToDoList';

function App() {

  const [filter, setFilter] = useState("all");


  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // function addTask(task) {
  //   if (task.trim() === "") return;
  //   setTasks([...tasks, task]);
  // }



  function addTask(task) {
  if (task.trim() === "") return;

  const newTask = {
    id: Date.now(),
    text: task,
    completed: false
  };

  setTasks([...tasks, newTask]);


}

  function deleteTask(id) {
  const updatedTasks = tasks.filter(task => task.id !== id);
  setTasks(updatedTasks);

}

function toggleTask(id) {
  const updatedTasks = tasks.map(task =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );
  setTasks(updatedTasks);
}


function updateTask(id, newText) {
  if (newText.trim() === "") return;

  setTasks(
    tasks.map(task =>
      task.id === id
        ? { ...task, text: newText }
        : task
    )
  );
}


function clearCompleted() {
  setTasks(tasks.filter(task => !task.completed));
}


const filteredTasks = tasks.filter(task => {
  if (filter === "active") return !task.completed;
  if (filter === "completed") return task.completed;
  return true; // "all"
});

const remainingTasks = tasks.filter(task => !task.completed).length;


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);



  return (
    <div className='app'>
      <ToDOInput addTask={addTask}/>

      <div className="filters">
    <button
      className={filter === "all" ? "active" : ""}
      onClick={() => setFilter("all")}
    >
      All
    </button>

    <button
      className={filter === "active" ? "active" : ""}
      onClick={() => setFilter("active")}
    >
      Active
    </button>

    <button
      className={filter === "completed" ? "active" : ""}
      onClick={() => setFilter("completed")}
    >
      Completed
    </button>

    <button className="clear" onClick={clearCompleted}>Delete All</button>
  </div>

  


    <div className={`remaining-tasks ${remainingTasks === 0 ? "completed" : ""}`}>
  {remainingTasks > 0
    ? `${remainingTasks} task${remainingTasks !== 1 ? "s" : ""} left`
    : "All tasks completed 🎉"}
</div>



      <TodoList tasks={filteredTasks} deleteTask={deleteTask} toggleTask={toggleTask} updateTask={updateTask}/>

    </div>
  )
}

export default App
