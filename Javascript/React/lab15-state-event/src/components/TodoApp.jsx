import { useState } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "active" | "done"

  function handleAdd(e) {
    e.preventDefault();
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      done: false,
    };

    setTodos((prev) => [...prev, newTodo]); // Immutable add
    setText("");
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    ); // Immutable update
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id)); // Immutable remove
  }

  // Filter before mapping
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "done") return todo.done;
    return true;
  });

  const remainingCount = todos.filter((todo) => !todo.done).length;

  return (
    <section>
      <h2>To-Do List</h2>

      <form onSubmit={handleAdd}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
        />
        <button type="submit">Add</button>
      </form>

      {/* Filter buttons */}
      <div style={{ display: "flex", gap: "8px", margin: "12px 0" }}>
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            style={{ fontWeight: filter === f ? "bold" : "normal", textTransform: "capitalize" }}
          >
            {f}
          </button>
        ))}
      </div>

      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => handleToggle(todo.id)}
            />
            <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
              {todo.text}
            </span>
            <button type="button" onClick={() => handleDelete(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>{remainingCount} {remainingCount === 1 ? "task" : "tasks"} remaining</p>
    </section>
  );
}