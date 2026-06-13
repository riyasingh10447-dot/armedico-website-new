"use client";
import { useState } from "react";

export default function CommentForm() {
  // 1. FormData state (Name, Email, Comment ke liye)
  const [formData, setFormData] = useState({ name: "", email: "", comment: "" });
  
  // 2. Comments list state (Object store karegi)
  const [comments, setComments] = useState<{name: string, comment: string}[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) return;
    
    // Naya comment add karein
    setComments([{ name: formData.name, comment: formData.comment }, ...comments]);
    
    // Form clear karein
    setFormData({ name: "", email: "", comment: "" });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="mb-8 space-y-3">
        <input 
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full border rounded-xl p-3 text-sm focus:border-teal-500 outline-none"
          required
        />
        <input 
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full border rounded-xl p-3 text-sm focus:border-teal-500 outline-none"
        />
        <textarea 
          value={formData.comment}
          onChange={(e) => setFormData({...formData, comment: e.target.value})}
          className="w-full border rounded-xl p-3 text-sm focus:border-teal-500 outline-none h-24" 
          placeholder="Share your professional insight..."
          required
        />
        <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded-xl font-bold hover:bg-teal-700 transition">
          Post Comment
        </button>
      </form>

      {/* COMMENTS LIST */}
      <div className="space-y-4">
        {comments.map((c, index) => (
          <div key={index} className="border-b pb-3 border-slate-100">
            <p className="text-sm font-bold text-teal-700 uppercase">{c.name}</p>
            <p className="text-sm text-slate-600 mt-1">{c.comment}</p>
          </div>
        ))}
      </div>
    </>
  );
}