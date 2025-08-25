import React, { useEffect, useState } from "react";
import axios from "axios";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/mes/getmessage", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTodos(res.data);
      setError("");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError("Failed to load todos. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this todo?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/mes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Error deleting todo");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600 animate-pulse">Loading todos...</p>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Todo List
      </h2>
      {error && (
        <p className="text-red-600 bg-red-100 px-4 py-2 rounded-lg mb-4 text-center">
          {error}
        </p>
      )}
      {todos.length === 0 ? (
        <p className="text-gray-500 text-center">No todos yet</p>
      ) : (
        <ul className="space-y-4">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center bg-white shadow-lg hover:shadow-xl transition duration-200 p-5 rounded-xl"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {todo.title}
                </h3>
                <p className="text-gray-600">{todo.message}</p>
              </div>
              <button
                onClick={() => handleDelete(todo._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-full font-medium shadow hover:bg-red-600 transition duration-200"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
