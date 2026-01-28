import { useState } from "react";


function TodoList({ tasks, deleteTask, toggleTask, updateTask }) {

  const [editingId, setEditingId] = useState(null);
const [editingText, setEditingText] = useState("");

  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
  <input
    type="checkbox"
    checked={task.completed}
    onChange={() => toggleTask(task.id)}
  />

  {editingId === task.id ? (
    <>
<input
  type="text"
  value={editingText}
  onChange={(e) => setEditingText(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && editingText.trim()) {
      updateTask(task.id, editingText);
      setEditingId(null);
    }
  }}
/>

      <button onClick={() => {
        updateTask(task.id, editingText);
        setEditingId(null);
      }} disabled={!editingText.trim()}>Save</button>
      <button onClick={() => setEditingId(null)}>Cancel</button>
    </>
  ) : (
    <>
          <span
        style={{
          textDecoration: task.completed ? "line-through" : "none"
        }}
      >
        {task.text}
      </span>
      {!task.completed && (
       <button onClick={() => {
        setEditingId(task.id);
        setEditingText(task.text);
      }}>Edit</button>)}
    </> 
  )}

  <button onClick={() => deleteTask(task.id)}>Delete</button>
</li>

      ))}
    </ul>
  );
}


export default TodoList;
