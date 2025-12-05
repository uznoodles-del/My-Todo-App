import { useState } from "react";
import { FaTrash } from "react-icons/fa";

export default function MyTodos() {
  const [todos, setTodos] = useState([]);
  const [value, setValue] = useState("");

  const addTodo = () => {
    if (!value.trim()) return;
    setTodos([...todos, { id: Date.now(), text: value }]);
    setValue("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="p-4 max-w-md mx-auto shadow rounded bg-white">
      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border p-2 flex-1 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Write your todo..."
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-200"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2 ">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-gray-100 p-2 rounded shadow"
          >
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)} className="text-red-600 hover:text-red-800 hover:scale-110 transition-transform duration-200 ">
              <FaTrash />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
