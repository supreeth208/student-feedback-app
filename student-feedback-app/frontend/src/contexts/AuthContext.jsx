import React, { createContext, useState, useEffect } from 'react'
import api from '../api/api'
export const AuthContext = createContext();
export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  useEffect(()=>{ const raw = localStorage.getItem('user'); if(raw) setUser(JSON.parse(raw)); },[]);
  const login = (token,userInfo)=>{ localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(userInfo)); setUser(userInfo); }
  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); }
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
