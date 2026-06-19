"use client";

import React from "react";
import NewsList from "@/components/news/newslist";

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-white font-sans antialiased">
      
      
{/* Hero Section */}
<section className="relative w-full h-[350px] flex items-center justify-center overflow-hidden">
  <div className="absolute inset-0">
    <img
      src="https://images.pexels.com/photos/6129688/pexels-photo-6129688.jpeg"
      alt="Healthcare News"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/50"></div>
  </div>

  <div className="relative z-10 text-center text-white px-6 max-w-4xl">
    <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
      Healthcare News & Updates
    </h1>

    <p className="text-lg md:text-xl text-slate-200">
      Stay updated with the latest healthcare news, medical research and
      industry developments.
    </p>
  </div>
</section>


      {/* News Listing */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <NewsList category="All News" />
      </section>
    </main>
  );
}