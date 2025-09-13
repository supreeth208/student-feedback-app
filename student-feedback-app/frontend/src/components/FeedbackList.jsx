import React from 'react'

export default function FeedbackList({ feedbacks, onEdit, onDelete }){
  return (
    <div>
      {feedbacks.map(f => (
        <div key={f._id} className="card small">
          <div><strong>{f.course?.name}</strong> ({f.rating}/5)</div>
          <div>{f.message}</div>
          <div className="muted">{new Date(f.createdAt).toLocaleString()}</div>
          <div>
            <button onClick={()=>onEdit(f)}>Edit</button>
            <button onClick={()=>onDelete(f._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
