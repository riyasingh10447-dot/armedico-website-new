"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  FileText,
  Activity,
  ShieldCheck,
  Users,
  Timer,
  Database,
  FileDown,
  ArrowRight
} from "lucide-react";

// Applied exact Animation Variants from the source theme
const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInUpScroll: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function AnalyticsReportsPage() {
  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/herobg.jpg"
            alt="Medical Analytics Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center mt-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpScroll}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <span className="inline-block py-1 px-4 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-bold mb-6 tracking-widest uppercase flex items-center gap-2">
              Analytics & Reports
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
              Healthcare Analytics <br className="hidden md:block" />
              <span className="text-teal-400">
                That Drives Decisions
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto mb-10 text-center">
              Get a unified, real-time view of your entire clinic or hospital operations. Track performance, identify bottlenecks instantly, and make faster, data-driven decisions with powerful analytics dashboards.
            </p>

            {/* Trust Chips - Themed to match */}
            <div className="flex flex-wrap justify-center gap-3 text-[10px] md:text-xs font-bold uppercase tracking-wider text-teal-200 mt-4">
              <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                Secure & Encrypted
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                Role-based Access Control
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                Export PDF/CSV
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                Offline-ready Sync
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= QUICK STATS SECTION ================= */}
      {/* Changed from pt-6 pb-2 to py-8 to ensure exactly equal top and bottom padding */}
      <section className="py-8 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { label: "Records Processed", value: "10M+", icon: <Database className="w-6 h-6" /> },
              { label: "Report Generation", value: "< 2 sec", icon: <Timer className="w-6 h-6" /> },
              { label: "Ready Templates", value: "100+", icon: <FileDown className="w-6 h-6" /> },
              { label: "Healthcare Teams", value: "500+", icon: <Users className="w-6 h-6" /> },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUpScroll}
                className="p-0"
              >
                <div className="flex items-center justify-center gap-2 mb-1 text-teal-600">
                  {stat.icon}
                  <h4 className="text-2xl font-bold">{stat.value}</h4>
                </div>
                <p className="text-slate-400 font-bold uppercase tracking-wider text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= DASHBOARD PREVIEW SECTION ================= */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInLeft}
              className="md:w-1/2 w-full space-y-4"
            >
              <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-100 px-3 py-1 rounded-full w-fit">Data & Analytics</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
                A Complete View of Your <br/> Healthcare Operations
              </h2>

              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Get a unified, real-time view of your entire clinic or hospital operations. Track performance, identify bottlenecks instantly, and make faster, data-driven decisions with powerful analytics dashboards.
              </p>

              <ul className="space-y-3 mt-6 flex flex-col">
                <li className="flex w-fit max-w-md items-start gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                  <TrendingUp className="w-[18px] h-[18px] text-teal-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 mr-2">Predictive Insights</strong>
                    Identify patterns like repeat visits, high-risk cases, and follow-up needs.
                  </span>
                </li>
                <li className="flex w-fit max-w-md items-start gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                  <Activity className="w-[18px] h-[18px] text-teal-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 mr-2">Real-time Monitoring</strong>
                    Track OPD flow, patient wait times, and daily workload with live dashboards.
                  </span>
                </li>
                <li className="flex w-fit max-w-md items-start gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                  <ShieldCheck className="w-[18px] h-[18px] text-teal-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 mr-2">Privacy & Security</strong>
                    Built with encryption, role-based access, and audit-ready reporting.
                  </span>
                </li>
              </ul>
              
              {/* White box insertion from image_1.png */}
              <div className="mt-8 bg-white border border-slate-100 rounded-full px-6 py-4 shadow-sm inline-flex gap-2 items-center text-sm">
                <p className="font-semibold text-slate-900 shrink-0">Best for:</p>
                <p className="text-slate-600">OPD, IPD, billing management, and operational decision making.</p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInRight}
              className="md:w-1/2 w-full"
            >
              <div className="relative h-[450px] lg:h-[550px] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-900">
                {/* Top bar */}
                <div className="absolute top-0 w-full h-8 bg-slate-800 flex items-center px-4 gap-2 z-20">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <div className="ml-3 text-[10px] text-slate-400 font-mono">Analytics Preview</div>
                </div>

                <Image
                  src="/herobg.jpg"
                  alt="Analytics Dashboard Preview"
                  fill
                  className="object-cover opacity-80 mix-blend-overlay hover:scale-105 transition-transform duration-700 pt-8"
                />
                <div className="absolute inset-0 bg-teal-900/10"></div>
                
                {/* Bottom label overlay */}
                <div className="absolute bottom-6 right-6 z-20">
                  <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-3 border border-white/10 shadow-lg flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-teal-400" />
                    <p className="text-white font-bold text-xs uppercase tracking-wider">Dashboard Snapshot</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= REPORTING FEATURES GRID ================= */}
      <section className="py-12 md:py-20 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpScroll}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-50 px-3 py-1 rounded-full">Reporting</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">Comprehensive Tools</h2>
            <p className="text-slate-600 text-base leading-relaxed mt-4">
              Generate actionable, real-time reports for doctors, administrators, and management that are clear, structured, and ready to share or export instantly.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Feature 1 - Blue Theme */}
            <motion.div variants={fadeInUpScroll} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group cursor-pointer active:scale-[0.98]">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 text-blue-600 bg-blue-50 group-hover:bg-blue-500 group-hover:text-white">
                <FileText size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1">Clinical Insights</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">FOR DOCTORS</p>
              <ul className="text-slate-600 text-sm space-y-3 mb-4 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                  Track recovery timelines and follow up trends
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                  Identify repeat visits and adherence patterns
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                  Measure treatment effectiveness with real data
                </li>
              </ul>
            </motion.div>

            {/* Feature 2 - Teal Theme */}
            <motion.div variants={fadeInUpScroll} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group cursor-pointer active:scale-[0.98]">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 text-teal-600 bg-teal-50 group-hover:bg-teal-500 group-hover:text-white">
                <PieChart size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1">Operational Efficiency</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">FOR ADMINS</p>
              <ul className="text-slate-600 text-sm space-y-3 mb-4 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                  Monitor OPD and IPD load with peak hour insights
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                  Balance staff workload and improve efficiency
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                  Optimize equipment and room utilization
                </li>
              </ul>
            </motion.div>

            {/* Feature 3 - Purple Theme */}
            <motion.div variants={fadeInUpScroll} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group cursor-pointer active:scale-[0.98]">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 text-purple-600 bg-purple-50 group-hover:bg-purple-500 group-hover:text-white">
                <BarChart3 size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1">Financial Analytics</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">FOR MANAGEMENT</p>
              <ul className="text-slate-600 text-sm space-y-3 mb-4 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 shrink-0" />
                  Track billing cycles and payment collections
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 shrink-0" />
                  Analyze revenue trends with clear breakdowns
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 shrink-0" />
                  Monitor operational costs and profitability
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="CTA" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-slate-900" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpScroll}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stop Guessing. <span className="text-teal-400">Start Making Data Driven Decisions.</span>
            </h2>
            
            <p className="text-lg text-slate-300 mb-8">
              Bring AR Medico analytics into your daily workflow and make faster, smarter decisions backed by real data and insights.
            </p>
            
            <div className="flex flex-col items-center gap-4">
               <Link href="/medico.mp4">
                  <button className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center gap-2">
                    See AR Medico in Action <ArrowRight size={18} className="shrink-0" />
                  </button>
                </Link>
              <p className="text-xs text-slate-400 font-medium tracking-wide">
                NO SPAM. QUICK 10-MINUTE WALKTHROUGH.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}