import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'
import CoursesManagement from './pages/CoursesManagement'
import ProtectedRoute from './components/ProtectedRoute'
import Nav from './components/Nav'

export default function App(){
  return (
    <div>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />

          <Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard/></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />

          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>} />
          <Route path="/admin/courses" element={<ProtectedRoute role="admin"><CoursesManagement/></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  )
}
