import { useEffect, useState } from "react";

function Inter5() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
      });
  }, []);

  function deleteTodo(id) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  return (
    <div className="container">
      <div>

        <h2>Total : {total}</h2>
        <h2>Completed : {completed}</h2>
        <h2>Pending : {pending}</h2>

        {todos.slice(0, 10).map((todo) => (
          <div className="card" key={todo.id}>
            <h3>{todo.title}</h3>

            <p>
              {todo.completed ? "✅ Completed" : "❌ Pending"}
            </p>

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Inter5;