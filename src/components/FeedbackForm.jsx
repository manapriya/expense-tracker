// src/components/FeedbackForm.jsx
import React, { useState } from "react";
import { submitFeedback } from "../api/feedbackApi";

export default function FeedbackForm() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState("");

  const send = async (e) => {
    e.preventDefault();
    if (!message) return alert("Write feedback");
    setStatus("Sending...");
    const res = await submitFeedback({ name, email, message, rating });
    if (res) {
      setStatus("Thanks for feedback!");
      setMessage(""); setName(""); setEmail(""); setRating(5);
      setTimeout(()=>setStatus(""),2000);
    } else {
      setStatus("Failed to send");
    }
  };

  return (
    <div className="card">
      <h3>Feedback</h3>
      <form onSubmit={send}>
        <div style={{marginBottom:8}}>
          <input placeholder="Your name (optional)" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div style={{marginBottom:8}}>
          <input placeholder="Email (optional)" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div style={{marginBottom:8}}>
          <textarea rows={3} placeholder="Tell us what you think" value={message} onChange={e=>setMessage(e.target.value)} style={{width:"100%", padding:8}} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Rating: </label>
          <select value={rating} onChange={e=>setRating(Number(e.target.value))}>
            {[5,4,3,2,1].map(v => <option key={v} value={v}>{v} ★</option>)}
          </select>
        </div>
        <div className="form-actions">
          <button className="btn" type="submit">Send Feedback</button>
        </div>
        {status && <div style={{marginTop:8, color:"#94a3b8"}}>{status}</div>}
      </form>
    </div>
  );
}
