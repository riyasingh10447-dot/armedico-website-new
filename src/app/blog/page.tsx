"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Search,
  Clock,
  User,
  Tag,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Heart,
  Activity,
} from "lucide-react";

import BlogList from "@/components/blog/BlogList";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const CATEGORIES = [
  {
    label: "All Posts",
    value: "all",
    icon: <BookOpen className="w-4 h-4" />,
  },
  {
    label: "Elder Care",
    value: "elder-care",
    icon: <Heart className="w-4 h-4" />,
  },
  {
    label: "Clinical Research",
    value: "clinical-research",
    icon: <Activity className="w-4 h-4" />,
  },
  {
    label: "Technology",
    value: "technology",
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    label: "Wellness",
    value: "wellness",
    icon: <Heart className="w-4 h-4" />,
  },
];

const FEATURED_POST = {
  slug: "early-dementia-screening-outcomes",
  title:
    "Why Early Dementia Screening Changes Long-Term Patient Outcomes",
  excerpt:
    "New longitudinal data from 12 countries shows intervention windows are narrower than previously understood.",
  image: "/Patient-Care.jpeg",
  author: "Dr. Shashank Shourabh",
  date: "May 12, 2026",
  readTime: 8,
  tags: ["elder-care", "clinical-research"],
  category: "Elder Care",
};

const BLOG_POSTS = [
  {
    slug: "gut-brain-axis-elder-cognition",
    title:
      "The Gut-Brain Axis: What Recent Trials Reveal About Elder Cognition",
    excerpt:
      "Emerging research links microbiome diversity to cognitive resilience.",
    image: "/Prescription-Interface.jpeg",
    author: "Dr. Srinjeeta Garg",
    date: "May 9, 2026",
    readTime: 5,
    category: "Clinical Research",
    tags: ["clinical-research"],
  },
  {
    slug: "home-monitoring-readmissions",
    title:
      "Home Monitoring Systems That Actually Reduce Hospital Readmissions",
    excerpt:
      "Structured remote monitoring cuts readmissions significantly.",
    image: "/Admin-Dashboard.jpeg",
    author: "Ashwini",
    date: "May 6, 2026",
    readTime: 6,
    category: "Technology",
    tags: ["technology"],
  },
];

function FeaturedCard({ post }: { post: typeof FEATURED_POST }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="grid md:grid-cols-2">
          <div className="relative h-64 md:h-full min-h-[280px] overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="p-8 md:p-10 flex flex-col justify-center">
            <span className="text-teal-600 text-xs font-bold uppercase tracking-widest mb-3">
              {post.category}
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight mb-4">
              {post.title}
            </h2>

            <p className="text-slate-500 text-base leading-relaxed mb-6">
              {post.excerpt}
            </p>

            <div className="flex items-center gap-4 text-sm text-slate-400 mb-6">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" /> {post.author}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {post.readTime} min read
              </span>
            </div>

            <span className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm">
              Read Article <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function BlogCard({ post }: { post: (typeof BLOG_POSTS)[0] }) {
  return (
    <motion.div variants={fadeInUp}>
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <article className="h-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
          
          <div className="relative h-48 overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="p-5">
            <h3 className="font-bold text-slate-800 text-[16px] leading-snug mb-2">
              {post.title}
            </h3>

            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> {post.author}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {post.readTime} min
              </span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      activeCategory === "all" ||
      post.tags.includes(activeCategory);

    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 pt-20 pb-24 px-6">
        
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          
          <span className="inline-block bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            ARmedico Knowledge Hub
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
            Medical Insights,
            <span className="text-teal-400">
              {" "}Simplified for Everyone
            </span>
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Evidence-based articles on elder care, clinical research,
            and health management.
          </p>

          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />

            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border border-white/20 text-white placeholder:text-slate-400 pl-12 pr-4 py-3.5 rounded-full"
            />
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat.value
                    ? "bg-teal-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">

        {/* FEATURED */}
        {activeCategory === "all" && searchQuery === "" && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <FeaturedCard post={FEATURED_POST} />
          </motion.div>
        )}

        {/* BLOG CARDS */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Tag className="w-12 h-12 text-slate-300 mx-auto mb-4" />

              <p className="text-slate-400 text-lg font-medium">
                No articles found
              </p>
            </div>
          )}
        </motion.div>

        {/* BLOG LIST COMPONENT */}
        <section className="pt-10">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            More Articles
          </h2>

          <BlogList />
        </section>
      </div>
    </div>
  );
}