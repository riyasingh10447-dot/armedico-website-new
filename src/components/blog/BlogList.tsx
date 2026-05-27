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
}

export default function BlogList() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/article`
        );

        const data = await res.json();

        setArticles(data);
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <p className="text-center text-lg text-gray-500 mt-10">
        Loading articles...
      </p>
    );
  }

  if (articles.length === 0) {
    return (
      <p className="text-center text-lg text-gray-500 mt-10">
        No articles found.
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <div
          key={article.id}
          className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col"
        >
          {/* IMAGE */}
          <div className="relative w-full h-56 bg-gray-100 overflow-hidden">
            {article.imageUrl ? (
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full text-gray-400 italic">
                No Image Available
              </div>
            )}
          </div>

          {/* CONTENT */}
          <div className="p-6 flex flex-col flex-grow">
            {/* TITLE */}
            <h2 className="text-2xl font-serif text-[#1a1a1a] mb-4 line-clamp-2">
              {article.title}
            </h2>

            {/* BODY */}
            <p className="text-gray-700 leading-relaxed flex-grow mb-6">
              {article.body
                ? article.body
                    .replace(/<[^>]*>?/gm, "")
                    .replace(/&nbsp;/g, " ")
                    .slice(0, 120)
                : ""}
              ...
            </p>

            {/* BUTTON */}
            <div className="mt-auto">
              <Link
                href={`/blog/${article.slug}`}
                className="inline-block border border-[#B88D3B] text-[#B88D3B] px-6 py-3 font-serif hover:bg-[#B88D3B] hover:text-white transition duration-300"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}