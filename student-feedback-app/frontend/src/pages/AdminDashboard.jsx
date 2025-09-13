import React, { useState, useEffect } from 'react'
import api from '../api/api'
import { Link } from 'react-router-dom'

export default function AdminDashboard(){
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const fetch = async ()=>{ const r = await api.get('/admin/dashboard'); setStats(r.data); const s = await api.get('/admin/students'); setStudents(s.data); }
  useEffect(()=>{ fetch() },[]);
  const toggle = async (id)=>{ await api.post('/admin/students/'+id+'/block'); fetch(); }
  const del = async (id)=>{ if(!confirm('Delete user?')) return; await api.delete('/admin/students/'+id); fetch(); }
  const exportCSV = ()=>{ window.location = 'http://localhost:5000/api/admin/feedback/export'; }
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="card">
        <div>Total feedback: {stats?.totalFeedback}</div>
        <div>Total students: {stats?.totalStudents}</div>
        <div><Link to="/admin/courses">Manage courses</Link></div>
        <button onClick={exportCSV}>Export feedback CSV</button>
      </div>
      <h3>Students</h3>
      {students.map(s=> (
        <div key={s._id} className="card small">
          <div>{s.name} — {s.email} {s.blocked && '(blocked)'}</div>
          <div>
            <button onClick={()=>toggle(s._id)}>{s.blocked? 'Unblock':'Block'}</button>
            <button onClick={()=>del(s._1d)}>Delete</button>
          </div>
        </div>
      ))}
      <h3>Ratings per course</h3>
      {stats?.ratings?.map(r=> (
        <div key={r.courseName} className="card small">{r.courseName} — Average: {Number(r.avgRating).toFixed(2)} ({r.count})</div>
      ))}
    </div>
  )
}
