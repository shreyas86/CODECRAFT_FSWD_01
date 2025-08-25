import React, { useState } from "react";
import axios from "axios";

const AddTodo = ({ onTodoAdded }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !message) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/mes/postmessage",
        { title, message },
        { headers: { Authorization: `Bearer ${token}` } }
      );

    //   onTodoAdded(res.data); // update parent list
      setTitle("");
      setMessage("");
      alert("list added")
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Error creating todo");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-xl p-6 max-w-md mx-auto mt-6"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Add Todo</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-3 border rounded-lg"
      />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-2 mb-3 border rounded-lg"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add Todo
      </button>
    </form>
  );
};

export default AddTodo;
