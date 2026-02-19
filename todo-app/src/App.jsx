import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    const trimmed = task.trim();
    if (!trimmed) return;

    const updatedTodos = [...todos, trimmed].sort((a, b) =>
      a.localeCompare(b)
    );

    setTodos(updatedTodos);
    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTask(index)}> Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
