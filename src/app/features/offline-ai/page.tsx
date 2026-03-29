"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  WifiOff, Database, ShieldCheck, Zap, CloudLightning, 
  CheckCircle2, AlertTriangle, ArrowRight, Play, 
  Lock, BrainCircuit, Mic, Activity, RefreshCw, Plus, Minus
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

export default function OfflineFeaturePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const problemSolution = {
    oldWay: [
      "Your clinic stops working during internet outages.",
      "Slow loading interrupts patient consultations.",
      "Risk of data loss with unstable connectivity.",
      "Fully dependent on high-speed internet to function."
    ],
    newWay: [
      "Practice without interruptions, generate prescriptions anytime.",
      "Patient data is stored instantly on your device for offline access.",
      "AI-powered assistance works even without internet.",
      "Data automatically syncs and stays consistent across devices."
    ]
  };

  const faqs = [
    {
      q: "Does ARmedico work without internet?",
      a: "Yes. ARmedico runs directly on your device, so you can write prescriptions, access patient records, and continue consultations even without an internet connection."
    },
    {
      q: "How secure is my patient data when stored locally?",
      a: "Your patient data is protected with bank-level AES-256 encryption and stored securely on your device. It never leaves your system without proper security, ensuring complete privacy."
    },
    {
      q: "How does the cloud synchronization process work?",
      a: "All your data automatically syncs to the cloud in the background, keeping everything updated across devices without any manual effort."
    },
    {
      q: "Is voice prescribing available in offline mode?",
      a: "Yes. You can dictate prescriptions even without internet, allowing you to work faster without typing."
    }
  ];

  // --- SEO FAQ SCHEMA ---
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

  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      {/* SEO FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      {/* ================= HERO SECTION (Mobile Gaps Fixed) ================= */}
      <section className="relative h-auto md:min-h-[600px] md:h-[85vh] flex items-center overflow-hidden pt-28 pb-8 md:py-0">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="Healthcare Technology Background" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-white">
          <div className="grid md:grid-cols-2 gap-4 md:gap-8 items-center">
            
            {/* LEFT CONTENT */}
            <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="space-y-6">
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[10px] md:text-xs font-bold tracking-widest uppercase mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                Offline-First Edge AI • Secure Auto-Sync
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
                No Internet? <br />
                <span className="text-teal-400">Zero Interruptions.</span>
              </h1>

              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-xl border-l-4 border-teal-500 pl-4">
                Experience the world's most resilient prescription platform. Manage patient records, write smart prescriptions, and handle billing entirely offline.
                <span className="block font-semibold text-white mt-2">
                  No loading. No downtime. Just uninterrupted care.
                </span>
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="https://dashboard.armedico.com/signup">
                  <button className="px-6 py-3 md:px-8 md:py-4 text-sm md:text-base bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center justify-center gap-2">
                    Deploy Offline Mode <ArrowRight size={18} />
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* RIGHT IMAGE (Reduced top margin on mobile to fix gap) */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="flex justify-center md:justify-end items-center relative h-[300px] sm:h-[380px] md:h-[450px] lg:h-[550px] mt-4 md:mt-0 w-full">
              <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl border border-slate-700 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500 w-full max-w-sm md:max-w-lg">
                <div className="bg-slate-800 rounded-xl overflow-hidden relative aspect-[4/3]">
                  <Image
                    src="/offline.jpeg"
                    alt="ARmedico Offline Auto Sync Interface"
                    fill
                    className="object-cover opacity-90"
                    priority
                  />
                  {/* Floating Notification */}
                  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-white p-2 md:p-3 rounded-xl shadow-xl flex gap-2 md:gap-3 items-center border border-slate-100 animate-slide-in-left">
                      <div className="p-2 bg-green-100 rounded-full text-green-600 shrink-0">
                          <RefreshCw className="w-3 h-3 md:w-4 md:h-4" />
                      </div>
                      <div className="min-w-0">
                          <p className="text-[8px] md:text-[10px] uppercase tracking-wider font-bold text-slate-500 truncate">Sync Status</p>
                          <p className="text-xs md:text-sm font-extrabold text-slate-900 truncate">Stored Locally</p>
                      </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================= STATISTICS SECTION (Mobile 2x2 Grid Fixed) ================= */}
      <section className="py-12 bg-teal-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0 items-center text-center"
          >
            <motion.div variants={fadeInUpScroll} className="px-2 border-r border-teal-700/50">
              <h3 className="text-3xl md:text-4xl font-bold mb-1">Instant</h3>
              <p className="text-teal-200 text-[10px] md:text-xs font-bold uppercase tracking-widest">Response Time</p>
            </motion.div>
            
            <motion.div variants={fadeInUpScroll} className="px-2 md:border-r border-teal-700/50">
              <h3 className="text-3xl md:text-4xl font-bold mb-1">AES-256</h3>
              <p className="text-teal-200 text-[10px] md:text-xs font-bold uppercase tracking-widest">Bank-Level Security</p>
            </motion.div>
            
            <motion.div variants={fadeInUpScroll} className="px-2 border-r border-teal-700/50 md:border-r">
              <h3 className="text-3xl md:text-4xl font-bold mb-1">Auto</h3>
              <p className="text-teal-200 text-[10px] md:text-xs font-bold uppercase tracking-widest">Sync When Online</p>
            </motion.div>
            
            <motion.div variants={fadeInUpScroll} className="px-2">
              <h3 className="text-3xl md:text-4xl font-bold mb-1">Always</h3>
              <p className="text-teal-200 text-[10px] md:text-xs font-bold uppercase tracking-widest">Available</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= CORE OFFLINE AI FEATURES ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h3 className="text-[#0fa984] font-bold tracking-[0.2em] uppercase text-[10px] md:text-[11px] mb-3">The Next Frontier</h3>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6">Power That Works — Even Without Internet</h2>
            <p className="text-slate-500 text-sm md:text-lg leading-relaxed">Most software stops when the internet fails. ARmedico continues running—handling patients, prescriptions, and billing without interruption.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { title: "Smart Prescription Assistance", desc: "Get real-time medicine suggestions and safety alerts while prescribing.", icon: <BrainCircuit className="w-6 h-6" />, color: "bg-teal-50 text-teal-600 hover:bg-teal-500 hover:text-white" },
              { title: "Voice-to-Prescription", desc: "Dictate prescriptions instantly, no typing, no delays.", icon: <Mic className="w-6 h-6" />, color: "bg-blue-50 text-blue-600 hover:bg-blue-500 hover:text-white" },
              { title: "Runs Without Internet", desc: "Your clinic keeps working smoothly even during network issues.", icon: <Zap className="w-6 h-6" />, color: "bg-purple-50 text-purple-600 hover:bg-purple-500 hover:text-white" },
              { title: "Early Risk Alerts", desc: "Identify potential health risks early using patient history insights.", icon: <Activity className="w-6 h-6" />, color: "bg-teal-50 text-teal-600 hover:bg-teal-500 hover:text-white" }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUpScroll} className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition-all duration-300 group active:scale-[0.98]">
                <div className={`w-12 h-12 md:w-14 md:h-14 ${item.color} rounded-xl flex items-center justify-center mb-4 md:mb-6 transition-colors duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">{item.title}</h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= PRIVACY FIRST SECTION ================= */}
      <section className="py-16 md:py-20 bg-slate-900 overflow-hidden border-y border-slate-800">
          <div className="container mx-auto px-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="relative overflow-hidden text-white flex flex-col md:flex-row items-center gap-8 md:gap-12">
                  <div className="w-full md:w-1/3 flex justify-center relative">
                      <ShieldCheck className="w-32 h-32 md:w-48 md:h-48 text-teal-500 opacity-20" />
                      <Lock className="w-12 h-12 md:w-16 md:h-16 text-teal-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  
                  <div className="w-full md:w-2/3 max-w-2xl text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-2 text-teal-400 font-bold mb-4 uppercase text-[10px] md:text-xs tracking-widest w-full md:w-fit rounded-full">
                          <Lock className="w-3 h-3 md:w-4 md:h-4" /> Bank-Level Security
                      </div>
                      <h2 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">Your Patient Data Never Leaves Your Clinic.</h2>
                      <p className="text-sm md:text-lg text-slate-300 mb-6 md:mb-8 leading-relaxed">
                          All processing happens directly on your device, ensuring sensitive patient data stays private, secure, and protected at all times. No external exposure, just complete control.
                      </p>
                      
                      <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 md:gap-4">
                        <span className="px-4 py-2.5 bg-slate-800 rounded-full text-[10px] md:text-xs font-bold border border-slate-700 uppercase tracking-wider text-teal-400">No Internet Data Exposure</span>
                        <span className="px-4 py-2.5 bg-slate-800 rounded-full text-[10px] md:text-xs font-bold border border-slate-700 uppercase tracking-wider text-teal-400">AES-256 ENCRYPTED STORAGE</span>
                      </div>
                  </div>
              </motion.div>
          </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Seamless Sync. Zero Interruptions.</h2>
          </motion.div>
          
          <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start gap-12 md:gap-8 max-w-5xl mx-auto">
            {/* Background Connecting Line - Hidden on Mobile */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-slate-200 z-0"></div>
            
            {[
              { step: "01", title: "Secure Local Setup", desc: "On first login, your clinic data is securely stored on your device, so you are always ready to work, even without internet.", icon: <RefreshCw size={32} strokeWidth={1.5} /> },
              { step: "02", title: "Work Offline", desc: "Continue consultations, write prescriptions, and manage billing smoothly even when your internet is down.", icon: <WifiOff size={32} strokeWidth={1.5} /> },
              { step: "03", title: "Cloud Backup", desc: "Once internet is back, all your data automatically syncs securely to the cloud without any manual effort.", icon: <CloudLightning size={32} strokeWidth={1.5} /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative z-10 w-full flex flex-col items-center text-center group px-4 md:px-0"
              >
                <div className="relative inline-block mb-6 md:mb-8">
                  {/* Floating Circle Icon */}
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-white shadow-lg rounded-full flex items-center justify-center mx-auto text-teal-600 group-hover:scale-110 transition-transform duration-300 relative z-10">
                    {item.icon}
                  </div>
                  {/* Overlapping Step Number Pill */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-[10px] md:text-xs font-bold px-3 py-1 md:px-4 md:py-1 rounded-full z-20 shadow-md tracking-widest">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-slate-900 w-full text-center">{item.title}</h3>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed w-full max-w-[250px] md:max-w-[280px] mx-auto text-center">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROBLEM vs SOLUTION ================= */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
                
                {/* Traditional Cloud Software */}
                <motion.div variants={fadeInLeft} className="bg-slate-50 p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden h-full">
                    <h4 className="text-lg md:text-2xl font-bold text-slate-800 mb-6 md:mb-8 flex items-center gap-3">
                        <span className="p-2 bg-white text-red-500 rounded-lg shadow-sm border border-slate-100"><AlertTriangle className="w-5 h-5 md:w-6 md:h-6"/></span>
                        Traditional Cloud Software
                    </h4>
                    <ul className="space-y-4 md:space-y-6">
                      {problemSolution.oldWay.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 md:gap-4 text-xs md:text-base text-slate-600 font-medium">
                          <span className="text-red-500 text-lg md:text-xl font-bold mt-[-2px]">×</span> {item}
                        </li>
                      ))}
                    </ul>
                </motion.div>

                {/* ARmedico Edge-Core */}
                <motion.div variants={fadeInRight} className="bg-gradient-to-br from-[#023b35] to-[#041d24] p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] shadow-xl relative overflow-hidden h-full text-white">
                    <h4 className="text-lg md:text-2xl font-bold text-teal-400 mb-6 md:mb-8 flex items-center gap-3">
                        <span className="p-2 bg-teal-500 text-white rounded-lg shadow-sm"><CheckCircle2 className="w-5 h-5 md:w-6 md:h-6"/></span>
                        ARmedico Edge-Core
                    </h4>
                    <ul className="space-y-4 md:space-y-6">
                        {problemSolution.newWay.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 md:gap-4 text-xs md:text-base text-teal-800 font-medium">
                            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-teal-600 mt-0.5 flex-shrink-0" /> {item}
                          </li>
                        ))}
                    </ul>
                </motion.div>

            </motion.div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-2">Expert Technical Insights</h2>
              <p className="text-sm md:text-base text-slate-500">Everything you need to know about our Offline-First architecture.</p>
            </motion.div>

            <div className="space-y-3 md:space-y-4">
                {faqs.map((faq, idx) => (
                    <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className={`border rounded-xl md:rounded-2xl bg-white transition-all duration-300 ${openFaqIndex === idx ? "border-teal-500 shadow-md" : "border-slate-100 hover:border-slate-300"}`}>
                        <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between p-4 md:p-6 text-left focus:outline-none">
                            <span className={`font-bold text-sm md:text-lg flex items-center gap-2 md:gap-3 pr-4 ${openFaqIndex === idx ? "text-slate-900" : "text-slate-800"}`}>
                                <span className="text-teal-500 font-serif italic text-lg md:text-xl">Q.</span> {faq.q}
                            </span>
                            <span className="p-1 rounded-full bg-slate-50 border border-slate-200 text-slate-400 shrink-0">
                                {openFaqIndex === idx ? <Minus className="w-4 h-4 md:w-5 md:h-5"/> : <Plus className="w-4 h-4 md:w-5 md:h-5"/>}
                            </span>
                        </button>
                        
                        <div className={`overflow-hidden transition-all duration-300 ${openFaqIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                          <div className="p-4 md:p-6 pt-0 pl-8 md:pl-14 text-xs md:text-base text-slate-600 leading-relaxed border-t border-transparent">{faq.a}</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ================= CTA SECTION (Dark Modern Tech Theme) ================= */}
      <section className="py-20 relative overflow-hidden bg-slate-900 border-t border-slate-800">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="CTA Background" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-slate-900/90" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="max-w-3xl mx-auto space-y-4 md:space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Upgrade to India’s Fastest <br className="hidden md:block" /> <span className="text-teal-400">Offline-Ready Platform.</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 px-2">
              Join 500+ clinics already managing patients, prescriptions, and billing seamlessly with ARmedico anytime, anywhere.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 md:gap-4 mt-6 md:mt-8">
              <Link href="https://dashboard.armedico.com/signup" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center justify-center gap-2 text-sm md:text-base whitespace-nowrap">
                  Get Started for Free <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 font-bold rounded-full transition-all shadow-lg flex items-center justify-center gap-2 text-sm md:text-base whitespace-nowrap"
              >
                Talk To Us
              </Link>
            </div>
            
            <p className="text-[10px] md:text-sm text-slate-400 mt-4 md:mt-6">Full access to Prescription module • No hidden fees</p>
          </motion.div>
        </div>
      </section>

    </main>
  );
}