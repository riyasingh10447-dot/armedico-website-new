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
  author?: {
    name: string;
    profileImage?: string;
  };
}

export default function NewsList({
  category,
}: {
  category: string;
}) {
  const [news, setNews] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/article?type=NEWS`
        );

        const data = await res.json();

        let filtered = data;

        if (category !== "All News") {
          filtered = filtered.filter(
            (item: Article) => item.category === category
          );
        }

        setNews(filtered);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, [category]);

  if (loading) {
    return (
      <p className="text-center text-slate-500 py-20">
        Loading News...
      </p>
    );
  }

  if (news.length === 0) {
    return (
      <p className="text-center text-slate-500 py-20">
        No News Found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {news.map((article) => (
        <div
          key={article.id}
          className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col"
        >
          <div className="h-48 w-full overflow-hidden bg-slate-100">
            {article.imageUrl ? (
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400 text-xs uppercase tracking-widest font-medium">
                No Preview
              </div>
            )}
          </div>

          <div className="p-6 flex flex-col flex-1">
            <span className="text-red-600 text-[10px] font-bold uppercase tracking-widest mb-3 block">
              NEWS
            </span>

            <h3 className="text-lg font-bold text-slate-900 mb-4 leading-tight hover:text-red-600 transition-colors">
              {article.title}
            </h3>

            {article.author && (
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200">
                  <img
                    src={
                      article.author.profileImage ||
                      `https://ui-avatars.com/api/?name=${article.author.name}`
                    }
                    alt={article.author.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold">
                    {article.author.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}

            <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">
              {article.body
                ?.replace(/<[^>]*>?/gm, "")
                .slice(0, 120)}
              ...
            </p>

            <Link
              href={`/news/${article.slug}`}
              className="text-teal-600 font-bold text-xs uppercase tracking-widest ml-auto"
            >
              Read News →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}