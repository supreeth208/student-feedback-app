import React, { useState, useEffect } from 'react'
import FeedbackForm from '../components/FeedbackForm'
import FeedbackList from '../components/FeedbackList'
import api from '../api/api'

export default function StudentDashboard(){
  const [feedbacks, setFeedbacks] = useState([]);
  const [page, setPage] = useState(1);
  const fetch = async ()=>{ const r = await api.get('/feedback/me?page='+page+'&limit=10'); setFeedbacks(r.data.feedbacks); }
  useEffect(()=>{ fetch() }, [page]);
  const remove = async (id)=>{ if(!confirm('Delete?')) return; await api.delete('/feedback/'+id); fetch(); }
  const edit = async (f)=>{ const newMsg = prompt('Edit message', f.message); if(newMsg===null) return; await api.put('/feedback/'+f._id, { message: newMsg }); fetch(); }
  return (
    <div>
      <h2>Student Dashboard</h2>
      <FeedbackForm onSaved={fetch} />
      <h3>Your Feedback</h3>
      <FeedbackList feedbacks={feedbacks} onDelete={remove} onEdit={edit} />
    </div>
  )
}
