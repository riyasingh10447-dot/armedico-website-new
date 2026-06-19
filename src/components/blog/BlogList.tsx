"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Article {
  id: number;
  title: string;
  body: string;
  slug: string;
  createdAt: string;
  imageUrl?: string;
  category?: string;
  // Yeh naya author object backend se aayega
  author?: {
    name: string;
    profileImage?: string;
  };
}

export default function BlogList({ category, search }: { category: string, search: string }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const res = await fetch(
  `${process.env.NEXT_PUBLIC_BACKEND_URL}/article?type=ARTICLE`
);
        const data = await res.json();
        let filtered = data;
        if (category !== "All Insights") {
          filtered = filtered.filter((a: Article) => a.category === category);
        }
        setArticles(filtered);
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, [category]);

  if (loading) return <p className="text-center text-slate-500 py-20">Loading...</p>;
  if (articles.length === 0) return <p className="text-center text-slate-500 py-20">No data found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <div
          key={article.id}
          className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col"
        >
          <div className="h-48 w-full overflow-hidden bg-slate-100">
            {article.imageUrl ? (
              <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400 text-xs uppercase tracking-widest font-medium">No Preview</div>
            )}
          </div>

          <div className="p-6 flex flex-col flex-1">
            <span className="text-teal-600 text-[10px] font-bold uppercase tracking-widest mb-3 block">
              {article.category || "General Health"}
            </span>
            
            <h3 className="text-lg font-bold text-slate-900 mb-4 leading-tight hover:text-teal-600 transition-colors">
              {article.title}
            </h3>

            {/* DYNAMIC AUTHOR SECTION */}
            {article.author && (
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex-shrink-0 border border-slate-100">
                  <img 
                    src={article.author.profileImage || `https://ui-avatars.com/api/?name=${article.author.name}&background=008080&color=fff`} 
                    alt={article.author.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900">{article.author.name}</span>
                  <span className="text-[10px] text-slate-500">
                    {new Date(article.createdAt).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>
            )}
            
            <p className="text-slate-600 text-sm mb-6 leading-relaxed flex-1 line-clamp-3">
              {article.body?.replace(/<[^>]*>?/gm, "").slice(0, 100)}...
            </p>

            <Link
  href={`/blog/${article.slug}`}
  className="group text-teal-600 font-bold text-xs uppercase tracking-widest flex items-center gap-2 mt-auto ml-auto"
>
  <span>Read More</span>
  <span className="transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
</Link>
          </div>
        </div>
      ))}
    </div>
  );
}