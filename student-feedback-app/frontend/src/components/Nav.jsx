import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'

export default function Nav(){
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();
  const doLogout = () =>{ logout(); nav('/login'); }
  return (
    <nav className="nav">
      <div className="nav-left"><Link to="/">FeedbackApp</Link></div>
      <div className="nav-right">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
        {user && (
          <>
            {user.role === 'student' && <Link to="/student">Dashboard</Link>}
            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
            <Link to="/profile">Profile</Link>
            <button onClick={doLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  )
}
