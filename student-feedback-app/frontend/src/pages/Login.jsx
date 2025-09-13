import React, { useState, useContext } from 'react'
import api from '../api/api'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      nav(res.data.user.role === 'admin' ? '/admin' : '/student');
    }catch(err){ alert(err.response?.data?.message || 'Error') }
  }
  return (
    <form onSubmit={submit} className="card">
      <h3>Login</h3>
      <label>Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} />
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  )
}
