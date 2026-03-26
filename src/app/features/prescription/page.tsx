"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Zap,
  ShieldCheck,
  FileText,
  Activity,
  Database,
  BrainCircuit,
  Share2,
  Printer,
  History,
  AlertTriangle,
  Play,
  Plus,
  Minus,
  Quote,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// ================= ANIMATION VARIANTS =================
const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};
// ======================================================

export default function SmartPrescriptionPage() {
  const [activeTab, setActiveTab] = useState("templates");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // --- UPDATED FAQ DATA (Optimized for Doctors & SEO) ---
  const faqs = [
    {
      q: "Can I use my own clinic's letterhead for printing?",
      a: "Yes! ARmedico allows you to fully customize your prescription layout. You can upload your clinic's logo, header, and footer, and adjust margins to print perfectly on your existing stationery."
    },
    {
      q: "How does the Offline Mode work?",
      a: "Our platform uses Edge Intelligence, allowing you to create prescriptions and manage records without an active internet connection. Your data is stored locally and auto-syncs to the cloud once you're back online."
    },
    {
      q: "Is patient data encrypted and secure?",
      a: "Security is our priority. We use bank-grade 256-bit encryption and comply with HIPAA and Indian healthcare data laws to ensure all patient records remain private and protected."
    },
    {
      q: "Does the AI suggest dosages automatically?",
      a: "Yes, the Smart Prescription AI learns from your practice patterns and the built-in database of over 20,000 Indian medicines to suggest common dosages and frequencies."
    },
    {
      q: "Can I send digital prescriptions via WhatsApp?",
      a: "Absolutely. Once a prescription is finalized, you can instantly share a professional, secure PDF link with the patient via WhatsApp or SMS with just one click."
    },
    {
      q: "Can I create templates for different specialties?",
      a: "Yes, you can build custom templates for various conditions (e.g., Fever, Diabetes, Hypertension). This allows you to complete a full prescription in under 10 seconds."
    }
  ];

  // --- SEO FAQ SCHEMA (JSON-LD) ---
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

  const featuresList = [
    {
      title: "AI-Powered Auto-Fill",
      description: "Stop typing the same medicines again. Our AI predicts your next move based on patient history.",
      icon: <BrainCircuit className="w-6 h-6 text-purple-600" />
    },
    {
      title: "Drug Interaction Alerts",
      description: "Real-time safety checks that warn you if prescribed medicines react negatively with each other.",
      icon: <AlertTriangle className="w-6 h-6 text-orange-600" />
    },
    {
      title: "Custom Templates",
      description: "Create specialty-specific templates (Cardiology, Derma, etc.) and prescribe in 10 seconds.",
      icon: <FileText className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Digital & Printable",
      description: "Send prescriptions via WhatsApp/SMS instantly or print on your clinic's letterhead.",
      icon: <Printer className="w-6 h-6 text-teal-600" />
    }
  ];

  const testimonials = [
    {
      id: 1,
      text: "ARMedico has completely changed how fast I prescribe. I now finish notes before the patient even stands up.",
      name: "Dr. Rajesh Kumar",
      role: "Cardiologist, Delhi"
    },
    {
      id: 2,
      text: "The AI suggestions help me avoid prescription mistakes during busy OPD hours. Huge time saver.",
      name: "Dr. Anjali Mehta",
      role: "General Physician, Ahmedabad"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      {/* GOOGLE SEO SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* ================= HERO SECTION ================= */}
      <section className="relative flex items-center overflow-hidden py-12 md:py-20 bg-slate-900">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="ARmedico Background" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-900" />
        </div>
        <div className="container relative z-10 mx-auto px-2 md:px-6 text-white">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">

            <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="space-y-6 text-center md:text-left">
              <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[10px] md:text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
                #1 Rated Smart Prescription Tool
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Prescribe Faster <br />
                <span className="text-teal-400">Diagnose Better</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-lg mx-auto md:mx-0 border-l-0 md:border-l-4 border-teal-500 md:pl-4">
                Create error-free digital prescriptions with intelligent AI assistance. Designed for real-world clinics.
              </p>

              {/* Moblile buttons update: Removed w-full, reduced padding & gap */}
              <div className="flex flex-row flex-wrap gap-3 md:gap-4 pt-2 justify-center md:justify-start">
                <Link href="https://dashboard.armedico.com/signup" className="px-4 py-2.5 md:px-8 md:py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center justify-center gap-2 text-sm md:text-base w-auto">
                  Start Free Trial <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </Link>

                <a href="/medico.mp4" target="_blank" rel="noopener noreferrer" className="px-4 py-2.5 md:px-8 md:py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 font-bold rounded-full transition-all flex items-center justify-center gap-2 text-sm md:text-base w-auto">
                  <Play className="w-4 h-4 md:w-5 md:h-5" /> Watch Demo
                </a>
              </div>

              <div className="pt-4 space-y-1">
                <p className="text-xs text-slate-400">No credit card required • Setup in under 5 minutes</p>
                <p className="text-xs sm:text-sm text-slate-300">⭐ ⭐ ⭐ ⭐ ⭐ Trusted by <strong className="text-white">10,000+</strong> doctors</p>
              </div>
            </motion.div>

            {/* Image Section - Scaled down slightly to fit better */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="hidden md:flex justify-end items-center relative h-[400px] lg:h-[450px]">
              <div className="bg-slate-800 rounded-2xl p-2 shadow-2xl border border-slate-700 transform lg:-rotate-2 hover:rotate-0 transition-all duration-500 w-full max-w-md">
                <div className="bg-slate-900 rounded-xl overflow-hidden relative aspect-video md:aspect-[4/3]">
                  <Image src="/preshero.webp" alt="Smart Prescription Interface" fill priority className="object-cover opacity-90" />
                  <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-2xl animate-bounce-slow">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase">Status</p>
                        <p className="text-xs font-bold text-slate-800">Prescription Sent!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= COMPACT STATISTICS SECTION ================= */}
      <section className="relative z-20 -mt-6 md:-mt-16 mb-8 md:mb-12 px-4 md:px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl border border-slate-100 p-4 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-4 items-center">

              {/* Stat 1 */}
              <div className="text-center px-2 md:border-r border-slate-100 last:border-0">
                <h3 className="text-xl md:text-3xl font-black text-teal-500 mb-1">30s</h3>
                <p className="text-slate-500 text-[9px] md:text-xs font-bold uppercase tracking-wider">Avg. Time</p>
              </div>

              {/* Stat 2 */}
              <div className="text-center px-2 md:border-r border-slate-100 last:border-0 border-l border-slate-100 md:border-l-0">
                <h3 className="text-xl md:text-3xl font-black text-teal-500 mb-1">Always</h3>
                <p className="text-slate-500 text-[9px] md:text-xs font-bold uppercase tracking-wider">Legible</p>
              </div>

              {/* Stat 3 */}
              <div className="text-center px-2 md:border-r border-slate-100 last:border-0 border-t border-slate-100 md:border-t-0 pt-2 md:pt-0">
                <h3 className="text-xl md:text-3xl font-black text-teal-500 mb-1">20k+</h3>
                <p className="text-slate-500 text-[9px] md:text-xs font-bold uppercase tracking-wider">Medicines</p>
              </div>

              {/* Stat 4 */}
              <div className="text-center px-2 border-l border-t border-slate-100 md:border-l-0 md:border-t-0 pt-2 md:pt-0">
                <h3 className="text-xl md:text-3xl font-black text-teal-500 mb-1">AI Alerts</h3>
                <p className="text-slate-500 text-[9px] md:text-xs font-bold uppercase tracking-wider">Interaction</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= PROBLEM vs SOLUTION ================= */}
<section className="py-12 md:py-24 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-20">
      <h2 className="text-xs md:text-sm font-bold text-teal-600 uppercase tracking-widest mb-3">Why Upgrade?</h2>
      <h3 className="text-2xl md:text-4xl font-bold text-slate-900 mb-6">Upgrade from Paper to Smart Prescriptions</h3>
      <p className="text-slate-600 text-sm md:text-lg">Manual prescriptions are hard to track, easy to misread, and time-consuming. ARmedico brings clarity, speed, and built-in safety to your workflow.</p>
    </div>

    {/* Ensure grid items stretch to match the tallest sibling */}
    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
      
      {/* The Old Way Box */}
      <div className="bg-slate-50 p-8 md:p-12 rounded-2xl md:rounded-3xl border border-slate-100 relative group overflow-hidden flex flex-col h-full">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <History className="w-24 h-24 md:w-32 md:h-32 text-slate-400" />
        </div>
        <div className="relative z-10 flex flex-col h-full">
          <h4 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            <span className="p-2 bg-red-100 text-red-600 rounded-lg"><Activity className="w-5 h-5 md:w-6 md:h-6" /></span>
            The Old Way
          </h4>
          
          <ul className="space-y-5 flex-grow">
            <li className="flex items-start gap-3 text-sm md:text-base text-slate-600">
              <span className="text-red-500 text-xl font-bold leading-none">×</span> 
              <span>Hand-written errors increase patient risk. Handwritten prescriptions can be unclear or misinterpreted.</span>
            </li>
            <li className="flex items-start gap-3 text-sm md:text-base text-slate-600">
              <span className="text-red-500 text-xl font-bold leading-none">×</span> 
              <span>No structured access to patient medication history.</span>
            </li>
            <li className="flex items-start gap-3 text-sm md:text-base text-slate-600">
              <span className="text-red-500 text-xl font-bold leading-none">×</span> 
              <span>Time wasted on repetitive manual writing.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* The ARmedico Way Box */}
      <div className="bg-gradient-to-br from-teal-50 to-white p-8 md:p-12 rounded-2xl md:rounded-3xl border border-teal-100 shadow-xl relative group overflow-hidden flex flex-col h-full">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Zap className="w-24 h-24 md:w-32 md:h-32 text-teal-600" />
        </div>
        <div className="relative z-10 flex flex-col h-full">
          <h4 className="text-xl md:text-2xl font-bold text-teal-900 mb-8 flex items-center gap-3">
            <span className="p-2 bg-teal-100 text-teal-600 rounded-lg"><ShieldCheck className="w-5 h-5 md:w-6 md:h-6" /></span>
            The ARmedico Way
          </h4>
          
          <ul className="space-y-5 flex-grow">
            <li className="flex items-start gap-3 text-sm md:text-base text-slate-700 font-medium">
              <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
              <span>Digital patient records with prescription history.</span>
            </li>
            <li className="flex items-start gap-3 text-sm md:text-base text-slate-700 font-medium">
              <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
              <span>Built-in drug–drug and drug–food interaction alerts.</span>
            </li>
            <li className="flex items-start gap-3 text-sm md:text-base text-slate-700 font-medium">
              <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
              <span>Professional, structured, and branded prescriptions.</span>
            </li>
          </ul>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================= KEY FEATURES BENTO GRID ================= */}
      <section className="py-12 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="mb-8 md:mb-12 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-4">Everything You Need <br className="hidden md:block" /> for Smart Prescribing</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Large Feature */}
            <div className="md:col-span-2 bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 group">
              <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Medicine Interaction Checker</h3>
                  <p className="text-sm md:text-base text-slate-500">Get real-time alerts for drug–drug and drug–food interactions before finalizing prescriptions.</p>
                </div>
                <div className="p-3 bg-purple-100 text-purple-600 rounded-xl group-hover:scale-110 transition-transform self-start">
                  <Activity className="w-6 h-6 md:w-8 md:h-8" />
                </div>
              </div>
              <div className="h-48 md:h-72 bg-slate-50 rounded-xl md:rounded-2xl overflow-hidden relative">
                <Image
                  src="/medicine.png"
                  alt="Interaction Checker"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>

            {/* Tall Feature */}
            <div className="md:row-span-2 bg-slate-900 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white relative overflow-hidden group min-h-[300px] md:min-h-0">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-slate-900/90 z-10"></div>
              <Image src="/wp.webp" alt="Mobile App" fill className="object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" />
              <div className="relative z-20 h-full flex flex-col justify-end">
                <div className="p-2 md:p-3 bg-teal-500/20 backdrop-blur-md w-fit rounded-lg md:rounded-xl mb-3 md:mb-4 border border-teal-500/30">
                  <Share2 className="w-5 h-5 md:w-6 md:h-6 text-teal-400" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">Share via WhatsApp</h3>
                <p className="text-sm md:text-base text-slate-300">
                  Send digital prescriptions instantly to patients via WhatsApp — clear, secure, and easy to access anytime.</p>
              </div>
            </div>

            {/* Small Feature */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="p-2 md:p-3 bg-blue-100 text-blue-600 rounded-lg md:rounded-xl">
                  <Database className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-slate-800">20k+ Medicines Database</h3>
              </div>
              <p className="text-slate-500 text-xs md:text-sm">Access a comprehensive Indian drug database with brands, generics, dosages, and formulations.</p>
            </div>

            {/* Small Feature */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="p-2 md:p-3 bg-teal-100 text-teal-600 rounded-lg md:rounded-xl">
                  <Zap className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-slate-800">Quick Presets & Favorites</h3>
              </div>
              <p className="text-slate-500 text-xs md:text-sm">Save commonly used medicines and combinations for faster prescribing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE TABS / DEEP DIVE ================= */}
      <section className="py-12 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8 md:gap-12 items-center">
            <div className="lg:w-1/2 w-full text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 md:mb-6">Prescribe Faster. <br className="hidden md:block" /> Manage Smarter.</h2>
              <div className="space-y-3 md:space-y-4 text-left">
                {[
                  { id: "custom", label: "Custom Prescription Designs", desc: "Add your clinic logo, header, and footer to create professional, branded prescriptions." },
                  { id: "history", label: "Smart Patient History", desc: "Instantly access past visits, diagnoses, and prescriptions — with one-click repeat for faster consultations." },
                  { id: "billing", label: "Integrated Billing", desc: "Generate invoices directly from prescriptions — no extra steps, no manual entry." }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    // Buttons for Tabs: Reduced padding on mobile
                    className={`w-full text-left p-3 md:p-6 rounded-xl md:rounded-2xl transition-all duration-300 border ${activeTab === tab.id
                        ? "bg-teal-50 border-teal-200 shadow-md"
                        : "bg-white border-transparent hover:bg-slate-50"
                      }`}
                  >
                    <h4 className={`text-sm md:text-lg font-bold mb-1 ${activeTab === tab.id ? "text-teal-700" : "text-slate-700"}`}>{tab.label}</h4>
                    <p className="text-slate-500 text-xs md:text-sm">{tab.desc}</p>
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="relative aspect-square md:aspect-video bg-slate-100 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl border-4 border-slate-200">
                {/* Dynamic Image based on Tab */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="/template.webp"
                    alt={activeTab}
                    fill
                    className="object-cover transition-opacity duration-500"
                  />
                  {/* Overlay Text to simulate UI change */}
                  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-white/90 backdrop-blur px-4 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl shadow-lg">
                    <p className="font-bold text-slate-800 uppercase text-[10px] md:text-xs tracking-wider">Live Prescription Workflow</p>
                    <p className="text-teal-600 font-bold text-sm md:text-lg capitalize">{activeTab.replace('-', ' ')} Templates Mode Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS (UPDATED: LESS PADDING) ================= */}
      <section className="py-12 md:py-16 bg-slate-900 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0">
          <div className="absolute -top-32 -right-32 w-72 h-72 md:w-96 md:h-96 bg-teal-600/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 -left-32 w-72 h-72 md:w-96 md:h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            Trusted by Doctors across India
          </h2>
          <p className="text-sm md:text-base text-teal-200 max-w-2xl mx-auto mb-6 md:mb-8">
            Thousands of doctors rely on ARMedico every day to prescribe faster, safer, and smarter.
          </p>

          {/* Slider Container */}
          <div className="max-w-4xl mx-auto relative">
            <div className="overflow-hidden relative min-h-[300px] md:min-h-[250px] flex items-center justify-center">

              {testimonials.map((t, index) => (
                <div
                  key={t.id}
                  className={`absolute w-full px-2 transition-all duration-700 ease-in-out transform ${index === currentTestimonial
                      ? "opacity-100 translate-x-0 scale-100"
                      : "opacity-0 translate-x-10 scale-95"
                    }`}
                >
                  {/* Card Content */}
                  <div className="bg-white/10 backdrop-blur-md p-6 md:p-14 rounded-2xl md:rounded-3xl border border-teal-700/50 max-w-3xl mx-auto">
                    <div className="flex justify-center mb-4 md:mb-6">
                      <Quote className="w-8 h-8 md:w-10 md:h-10 text-teal-400 opacity-50" />
                    </div>
                    <p className="text-teal-50 text-base md:text-2xl leading-relaxed font-light mb-6 md:mb-8 italic">
                      "{t.text}"
                    </p>
                    <div className="flex flex-col items-center">
                      <div className="flex gap-1 mb-1 md:mb-2">
                        {[1, 2, 3, 4, 5].map(i => (
                          <span key={i} className="text-yellow-400 text-xs md:text-sm">★</span>
                        ))}
                      </div>
                      <h5 className="text-white font-bold text-sm md:text-lg">{t.name}</h5>
                      <p className="text-teal-300 text-xs md:text-sm">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="flex justify-center items-center gap-3 md:gap-4 mt-4 md:mt-8">
              <button
                onClick={() => setCurrentTestimonial(prev => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                className="p-1.5 md:p-2 rounded-full bg-teal-800 text-teal-200 hover:bg-teal-700 transition"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${i === currentTestimonial ? "w-6 md:w-8 bg-teal-400" : "w-1.5 md:w-2 bg-teal-700"
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentTestimonial(prev => (prev + 1) % testimonials.length)}
                className="p-1.5 md:p-2 rounded-full bg-teal-800 text-teal-200 hover:bg-teal-700 transition"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>

          <p className="text-center text-teal-200 text-xs md:text-sm mt-6 md:mt-8">
            ⭐ 4.9/5 average rating • Used by <strong>10,000+</strong> doctors across India
          </p>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-sm md:text-base text-slate-500 mt-2">Everything you need to know about the Prescription module.</p>
          </div>

          <div className="space-y-3 md:space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`border rounded-lg md:rounded-xl transition-all duration-300 ${openFaqIndex === idx ? "border-teal-500 shadow-md bg-teal-50/30" : "border-slate-200 hover:border-teal-300"
                  }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-3 md:p-5 text-left focus:outline-none"
                >
                  <span className={`font-bold text-sm md:text-lg flex items-center gap-2 md:gap-3 pr-4 ${openFaqIndex === idx ? "text-teal-700" : "text-slate-800"
                    }`}>
                    <span className="text-teal-500 font-serif italic">Q.</span> {faq.q}
                  </span>
                  <span className={`p-1 rounded-full border transition-all flex-shrink-0 ${openFaqIndex === idx ? "rotate-180 bg-teal-500 text-white border-teal-500" : "bg-slate-100 text-slate-500 border-slate-200"
                    }`}>
                    {openFaqIndex === idx ? <Minus className="w-4 h-4 md:w-5 md:h-5" /> : <Plus className="w-4 h-4 md:w-5 md:h-5" />}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaqIndex === idx ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="p-3 pt-0 pl-8 md:p-5 md:pt-0 md:pl-10 text-xs md:text-base text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA FOOTER ================= */}
      <section className="py-12 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-3xl md:rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-70">
              <Image src="/herobg.jpg" alt="BG" fill className="object-cover" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-4 md:space-y-8">
              <h2 className="text-2xl md:text-5xl font-bold text-white leading-tight">Ready to modernize your clinic?</h2>
              <p className="text-teal-100 text-xs md:text-lg px-2">Join 10,000+ doctors who trust ARmedico for their daily practice. No credit card required for trial.</p>

              {/* Mobile buttons update: Removed w-full, adjusted padding and flex wrap */}
              <div className="flex flex-row flex-wrap justify-center gap-2 md:gap-4 mt-6">
                {/* Primary Button - Mobile Friendly Size */}
                <Link
                  href="https://dashboard.armedico.com/signup"
                  className="px-4 py-2 text-[13px] md:px-10 md:py-4 md:text-lg bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center gap-1.5 hover:scale-105 w-auto"
                >
                  Start Free Trial
                </Link>

                {/* Secondary Button - Mobile Friendly Size */}
                <Link
                  href="/contact"
                  className="px-4 py-2 text-[13px] md:px-10 md:py-4 md:text-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 font-bold rounded-full transition-all flex items-center gap-1.5 hover:scale-105 w-auto"
                >
                  Talk To Us
                </Link>
              </div>

              <p className="text-[10px] md:text-sm text-teal-200/80 mt-4">Full access to Prescription module • No hidden fees</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}