import React from 'react'

import { Routes, Route, useLocation } from 'react-router-dom'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import Navbar from './components/navbar'
import Login from './components/login'
import Signup from './components/signup'
import ProtectedRoute from '../Protectroute/protect'
import Profile from './components/Profile'

const App = () => {
  const location =useLocation()

  const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";
  return (
    <div>
  {!hideNavbar && <Navbar />}   
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/add" element={<ProtectedRoute><AddTodo /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/" element={<ProtectedRoute><TodoList /></ProtectedRoute>} />
      </Routes>
    </div>
  )
}

export default App
