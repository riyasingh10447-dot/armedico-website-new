"use client";

import React from "react";
import BlogList from "@/components/blog/BlogList"; 

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white font-sans antialiased">
      
      {/* 1. HERO SECTION - High Quality Medical Image */}
      <section className="relative w-full py-32 px-6 flex items-center justify-center overflow-hidden">
        {/* Professional Medical Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
            alt="Medical Professional Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Content - Short & Crisp */}
        <div className="relative z-10 max-w-7xl w-full text-center text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Healthcare Technology & Medical Insights Blog
          </h1>
          <p className="text-xl md:text-2xl font-light text-slate-200">
            
          </p>
        </div>
      </section>

      {/* 2. FEED CONTAINER */}
      <section className="max-w-7xl mx-auto px-6 py-20 bg-white">
        <BlogList category="All Insights" search="" />
      </section>
    </main>
  );
}