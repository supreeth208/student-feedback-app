import React, { useState, useEffect, useContext } from 'react'
import api from '../api/api'
import { AuthContext } from '../contexts/AuthContext'

export default function Profile(){
  const { user, login } = useContext(AuthContext);
  const [form, setForm] = useState({ name:'', email:'', phone:'', dob:'', address:'', avatar:'' });
  useEffect(()=>{ if(user){ api.get('/auth/me').then(r=>setForm({ ...r.data, dob: r.data.dob ? new Date(r.data.dob).toISOString().slice(0,10) : '' })) } },[user]);
  const submit = async (e)=>{ e.preventDefault(); const r = await api.put('/auth/me', form); login(localStorage.getItem('token'), r.data); alert('Saved'); }
  const changePassword = async ()=>{ const current = prompt('Current password'); if(!current) return; const next = prompt('New password'); if(!next) return; await api.put('/auth/me/change-password', { currentPassword: current, newPassword: next }); alert('Password changed'); }
  return (
    <form onSubmit={submit} className="card">
      <h3>Profile</h3>
      <label>Name</label>
      <input value={form.name||''} onChange={e=>setForm({...form, name:e.target.value})} />
      <label>Email (read-only)</label>
      <input value={form.email||''} readOnly />
      <label>Phone</label>
      <input value={form.phone||''} onChange={e=>setForm({...form, phone:e.target.value})} />
      <label>Date of Birth</label>
      <input type="date" value={form.dob||''} onChange={e=>setForm({...form, dob:e.target.value})} />
      <label>Address</label>
      <input value={form.address||''} onChange={e=>setForm({...form, address:e.target.value})} />
      <label>Avatar URL</label>
      <input value={form.avatar||''} onChange={e=>setForm({...form, avatar:e.target.value})} />
      <div>
        <button type="submit">Save</button>
        <button type="button" onClick={changePassword}>Change password</button>
      </div>
    </form>
  )
}
