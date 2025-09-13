import React, { useState, useEffect } from 'react'
import api from '../api/api'

export default function CoursesManagement(){
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ code:'', name:'', description:'' });
  const fetch = async ()=>{ const r = await api.get('/courses'); setCourses(r.data); }
  useEffect(()=>{ fetch() },[]);
  const add = async (e)=>{ e.preventDefault(); await api.post('/courses', form); setForm({code:'',name:'',description:''}); fetch(); }
  const remove = async (id)=>{ if(!confirm('Delete course?')) return; await api.delete('/courses/'+id); fetch(); }
  return (
    <div>
      <h3>Courses</h3>
      <form onSubmit={add} className="card">
        <input placeholder="Code" value={form.code} onChange={e=>setForm({...form, code:e.target.value})} />
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <button type="submit">Add</button>
      </form>
      <div>
        {courses.map(c=> (
          <div key={c._id} className="card small">
            <div>{c.name} ({c.code})</div>
            <div>{c.description}</div>
            <div><button onClick={()=>remove(c._id)}>Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  )
}
