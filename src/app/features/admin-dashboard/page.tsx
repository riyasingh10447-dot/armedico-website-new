"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { 
  BarChart3, Users, Settings, DollarSign, CalendarCheck, 
  Briefcase, PieChart, ArrowRight, Download, Bell, 
  Plus, Minus, CheckCircle2
} from "lucide-react";

// --- ANIMATION VARIANTS (Matched to Home Page) ---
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

export default function AdminDashboardPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // --- FAQ DATA ---
  const faqs = [
    {
      q: "Can I limit what my staff can see in the dashboard?",
      a: "Yes, role-based access control allows you to define specific permissions. For example, receptionists can manage appointments but cannot view revenue reports or clinical data."
    },
    {
      q: "Can I export data for my CA or tax filing?",
      a: "Absolutely. You can generate and export GST-compliant financial reports, expense sheets, and daily settlement data in Excel, PDF, or CSV formats with just one click."
    },
    {
      q: "Is there an activity log to track staff changes?",
      a: "Yes, the Admin Dashboard includes a comprehensive audit trail. You can track which staff member created, updated, or deleted records along with timestamps."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // --- MOCK DASHBOARD WIDGETS DATA ---
  const stats = [
    { label: "Today's Revenue", value: "₹24,500", trend: "+12%", icon: <DollarSign className="w-5 h-5 text-teal-600"/>, bg: "bg-teal-50", color: "text-teal-600" },
    { label: "Active Patients", value: "142", trend: "+5%", icon: <Users className="w-5 h-5 text-blue-600"/>, bg: "bg-blue-50", color: "text-blue-600" },
    { label: "Appointments", value: "38", trend: "Full", icon: <CalendarCheck className="w-5 h-5 text-purple-600"/>, bg: "bg-purple-50", color: "text-purple-600" },
    { label: "Staff Present", value: "8/10", trend: "2 Leave", icon: <Briefcase className="w-5 h-5 text-orange-600"/>, bg: "bg-orange-50", color: "text-orange-600" },
  ];

  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      {/* SEO SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      {/* ================= HERO SECTION (Home Page Theme) ================= */}
      <section className="relative min-h-[600px] lg:h-[85vh] flex items-center overflow-hidden pt-20 lg:pt-0">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="AR Medico Background" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* LEFT TEXT */}
            <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="space-y-6">
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-bold tracking-widest uppercase mb-2">
                <Settings className="w-3 h-3" /> Super Admin Control
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Run Your Practice on <br />
                <span className="text-teal-400">Autopilot.</span>
              </h1>

              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-lg border-l-4 border-teal-500 pl-4">
                Manage multiple clinics, track revenue, control staff access, and analyze performance from one centralized digital dashboard.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="https://dashboard.armedico.com/signup">
                  <button className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center justify-center gap-2">
                    Get Started <ArrowRight size={18} />
                  </button>
                </Link>

                <Link href="#features">
                  <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 font-bold rounded-full transition-all flex items-center justify-center gap-2">
                    Explore Features
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* RIGHT IMAGE: Simulated Dashboard inside the tilted frame (Mobile Visibilty Fixed) */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="flex justify-center md:justify-end items-center relative h-auto md:h-[450px] lg:h-[550px] mt-10 md:mt-0 w-full pb-16 md:pb-0">
                <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl border border-slate-700 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500 w-full max-w-sm md:max-w-lg">
                    <div className="relative rounded-xl bg-white overflow-hidden flex flex-col h-full">
                        <div className="w-full h-1 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500"></div>
                        <div className="flex items-center justify-between p-3 border-b border-slate-100 bg-slate-50">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono font-bold tracking-wider uppercase">admin.armedico.com</div>
                        </div>
                        
                        {/* Mock Content */}
                        <div className="p-4 flex-1 flex flex-col h-auto">
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                {stats.map((stat, i) => (
                                    <div key={i} className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className={`p-2 rounded-lg ${stat.bg}`}>{stat.icon}</div>
                                            <span className={`text-[10px] font-bold ${stat.color} bg-slate-50 px-2 py-1 rounded-md border border-slate-100`}>{stat.trend}</span>
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
                                        <p className="text-lg md:text-xl font-extrabold text-slate-800">{stat.value}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex-1 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 text-sm font-medium py-3">
                                <BarChart3 className="w-5 h-5 mr-2 opacity-50" /> Analytics Render View
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================= KEY MANAGEMENT FEATURES ================= */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center mb-12">
                <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-50 px-3 py-1 rounded-full">Admin Tools</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">Complete Control Over Your Clinic</h2>
                <div className="h-1 w-16 bg-teal-500 mx-auto rounded-full"></div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Feature 1 */}
                <FeatureCategoryCard
                  icon={<Users className="w-6 h-6 text-white" />}
                  color="bg-blue-600"
                  title="Staff & Role Management"
                  desc="Create accounts for receptionists, nurses, and assistant doctors, and control their access."
                  items={["Custom Permissions", "Activity Logs"]}
                />

                {/* Feature 2 */}
                <FeatureCategoryCard
                  icon={<PieChart className="w-6 h-6 text-white" />}
                  color="bg-teal-600"
                  title="Financial Reports"
                  desc="Track revenue daily, weekly, or monthly and export GST-ready financial reports."
                  items={["Daily Settlements", "Expense Tracking"]}
                />

                {/* Feature 3 */}
                <FeatureCategoryCard
                  icon={<Briefcase className="w-6 h-6 text-white" />}
                  color="bg-purple-600"
                  title="Multi-Clinic Support"
                  desc="Manage multiple clinics from a single login and switch between them instantly."
                  items={["Unified Database", "Location Analytics"]}
                />

            </motion.div>
        </div>
      </section>

      {/* ================= ANALYTICS PREVIEW ================= */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="lg:w-1/3">
                    <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-50 px-3 py-1 rounded-full border border-teal-100">Insights</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">Data that drives decisions.</h2>
                    <p className="text-slate-600 leading-relaxed mb-8">
                        Analyze patient footfall, peak hours, and treatment trends with real-time insights from your dashboard.
                    </p>
                    
                    <div className="space-y-4">
                        <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-teal-200 hover:shadow-md transition-all flex items-center gap-4">
                            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                                <Download className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800">Export Data</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">Export reports in Excel, PDF, or CSV formats for easy analysis and sharing. </p>
                            </div>
                        </div>
                        <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-purple-200 hover:shadow-md transition-all flex items-center gap-4">
                            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                                <Bell className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800">Smart Alerts</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">Get real-time alerts for low stock, cancellations, and important updates. </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInRight} className="lg:w-2/3 w-full">
                    <div className="relative aspect-video w-full bg-slate-900 rounded-2xl overflow-hidden p-4 md:p-8 flex items-end justify-between shadow-2xl border-4 border-white">
                         <div className="absolute inset-0 opacity-20">
                             <Image src="/herobg.jpg" alt="Graph BG" fill className="object-cover" />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                         </div>
                         
                         {/* CSS Bars for Graph */}
                         <div className="relative z-10 w-full flex items-end justify-between h-4/5 gap-2">
                             {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                 <div key={i} className="w-full bg-teal-500 rounded-t-lg relative group transition-all duration-500 hover:bg-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.3)]" style={{height: `${h}%`}}>
                                     <div className="absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-[10px] md:text-xs font-bold px-2 md:px-3 py-1 md:py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                                         {h*10} Patients
                                     </div>
                                 </div>
                             ))}
                         </div>
                    </div>
                </motion.div>

            </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Administration FAQs</h2>
              <div className="h-1 w-16 bg-teal-500 mx-auto rounded-full"></div>
            </motion.div>

            <div className="space-y-4">
                {faqs.map((faq, idx) => (
                    <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className={`border rounded-2xl bg-white transition-all duration-300 ${openFaqIndex === idx ? "border-teal-500 shadow-md" : "border-slate-200 hover:border-teal-300"}`}>
                        <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                            <span className={`font-bold text-lg flex items-center gap-3 ${openFaqIndex === idx ? "text-slate-900" : "text-slate-800"}`}>
                                <span className="text-teal-500 font-serif italic text-xl">Q.</span> {faq.q}
                            </span>
                            <span className="p-1 rounded-full bg-slate-50 border border-slate-200 text-slate-400 shrink-0">
                                {openFaqIndex === idx ? <Minus className="w-5 h-5"/> : <Plus className="w-5 h-5"/>}
                            </span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${openFaqIndex === idx ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                          <div className="p-6 pt-0 pl-14 text-slate-600 leading-relaxed border-t border-transparent">{faq.a}</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="CTA" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-slate-900" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Take charge of <span className="text-teal-400">your clinic.</span></h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">Manage operations, staff, and performance from one powerful dashboard.</p>
          
          <div className="flex justify-center gap-4">
            <Link href="https://dashboard.armedico.com/signup">
              <button className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full flex items-center gap-2 transition-all shadow-lg">
                Start for Free <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

// Reusable Feature Card
function FeatureCategoryCard({ icon, color, title, desc, items }: any) {
  let textClass = color.replace('bg-', 'text-');
  return (
    <motion.div variants={fadeInUpScroll} className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-slate-100 hover:border-t-teal-500 transition-all duration-300 group">
      <div className={`${color} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-teal-700 transition-colors">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6">
        {desc}
      </p>
      <ul className="space-y-3 mb-2 text-sm text-slate-600">
        {items.map((item: string, i: number) => (
          <li key={i} className="flex items-center gap-3 font-medium">
            <CheckCircle2 size={16} className={textClass} /> {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}