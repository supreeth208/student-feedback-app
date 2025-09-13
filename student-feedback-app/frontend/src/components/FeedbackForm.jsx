import React, { useState, useEffect } from 'react'
import api from '../api/api'

export default function FeedbackForm({ onSaved }){
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  useEffect(()=>{ api.get('/courses').then(r=>{ setCourses(r.data); if(r.data[0]) setCourseId(r.data[0]._id); }) },[]);
  const submit = async (e)=>{
    e.preventDefault();
    if(!courseId) return alert('Select course');
    if(rating<1 || rating>5) return alert('Rating 1-5');
    try{
      await api.post('/feedback', { courseId, rating, message });
      setMessage(''); setRating(5);
      if(onSaved) onSaved();
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }
  }
  return (
    <form onSubmit={submit} className="card">
      <h3>Submit Feedback</h3>
      <label>Course</label>
      <select value={courseId} onChange={e=>setCourseId(e.target.value)}>
        {courses.map(c=> <option key={c._id} value={c._1d}>{c.name} ({c.code})</option>)}
      </select>
      <label>Rating</label>
      <input type="number" min="1" max="5" value={rating} onChange={e=>setRating(e.target.value)} />
      <label>Message</label>
      <textarea value={message} onChange={e=>setMessage(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  )
}
