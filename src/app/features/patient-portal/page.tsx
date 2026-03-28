"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { 
  Smartphone, Calendar, Video, FileHeart, BellRing, QrCode, 
  MessageCircle, Download, Star, ShieldCheck, 
  Plus, Minus, ArrowRight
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

export default function PatientPortalPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // --- FAQ DATA ---
  const faqs = [
    {
      q: "How do patients log in to their account?",
      a: "Patients can easily log in using their registered email address. A secure login link or verification code is sent to their email, ensuring safe and hassle-free access without remembering passwords."
    },
    {
      q: "Can patients view their past prescriptions and lab reports?",
      a: "Yes. All prescriptions and uploaded reports are automatically stored in the patient's Health Vault, where they can view or download them anytime."
    },
    {
      q: "Is the video consultation secure and private?",
      a: "Yes. All video consultations are end-to-end encrypted and follow healthcare-grade privacy standards, ensuring complete confidentiality of doctor-patient interactions."
    },
    {
      q: "Can patients book follow-up appointments through the app?",
      a: "Yes. Patients can view available time slots and book, reschedule, or cancel follow-up appointments directly through the app—without needing to call the clinic."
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

  // --- MOCK APP FEATURES ---
  const appFeatures = [
    {
      title: "Instant Appointments",
      desc: "Patients can book, reschedule, or cancel appointments based on real-time availability, reducing the need for phone calls.",
      icon: <Calendar className="w-6 h-6 text-pink-600"/>,
      color: "bg-pink-50"
    },
    {
      title: "Tele-Consultation",
      desc: "Integrated HD video consultations for follow-ups, with secure payments handled before the session.",
      icon: <Video className="w-6 h-6 text-violet-600"/>,
      color: "bg-violet-50"
    },
    {
      title: "Health Vault",
      desc: "Patients get automatic access to their digital prescriptions and lab reports instantly after the visit.",
      icon: <FileHeart className="w-6 h-6 text-teal-600"/>,
      color: "bg-teal-50"
    },
    {
      title: "Medication Reminders",
      desc: "Automated reminders help patients take medicines on time, improving treatment adherence.",
      icon: <BellRing className="w-6 h-6 text-orange-600"/>,
      color: "bg-orange-50"
    }
  ];

  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      {/* SEO SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      {/* ================= HERO SECTION (Home Page Theme) ================= */}
      <section className="relative min-h-[600px] lg:h-[85vh] flex items-center overflow-hidden py-20 lg:py-0">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="ARmedico Background" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* LEFT TEXT */}
            <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="space-y-6">
              
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
                Your Clinic in <br/>
                <span className="text-teal-400">Their Pocket.</span>
              </h1>

              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-xl border-l-4 border-teal-500 pl-4">
                Go beyond treatment and stay connected with your patients. Offer a branded mobile app for booking appointments, accessing records, and consulting online.
              </p>

              <div className="pt-6 flex items-center gap-2 text-sm text-slate-300">
                <div className="flex">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                </div>
                <span className="font-medium">4.9/5 Rating by Patients</span>
              </div>
            </motion.div>

            {/* RIGHT VISUAL: Phone Mockups (Mobile Visibilty Fixed) */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="flex justify-center items-center relative h-[500px] md:h-[550px] mt-12 md:mt-0 w-full transform scale-[0.85] sm:scale-100 origin-top md:origin-center">
                <div className="relative w-[300px] h-[600px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden z-20 transform -rotate-2 hover:rotate-0 transition-all duration-500">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 z-30 rounded-b-xl"></div>
                    <Image src="/herobg.jpg" alt="App Screen 1" fill className="object-cover opacity-90" />
                    
                    {/* Floating Notification */}
                    <div className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-xl flex gap-3 items-center border border-slate-100 animate-slide-in-left">
                        <div className="p-2 bg-teal-100 rounded-full text-teal-600 shrink-0">
                            <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">Appointment Confirmed</p>
                            <p className="text-sm font-extrabold text-slate-900">Today, 5:00 PM</p>
                        </div>
                    </div>
                </div>
                
                {/* Second Phone behind */}
                <div className="absolute top-12 right-0 sm:right-4 lg:right-12 w-[260px] h-[540px] bg-slate-800 rounded-[2.5rem] border-8 border-slate-700 shadow-xl overflow-hidden z-10 transform rotate-[8deg] opacity-70">
                     <Image src="/herobg.jpg" alt="App Screen 2" fill className="object-cover opacity-50" />
                </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS (QR FLOW) ================= */}
      <section className="py-24 bg-white relative">
          <div className="container mx-auto px-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center mb-16">
                  <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-50 px-3 py-1 rounded-full">Onboarding</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">Seamless Access</h2>
                  <div className="h-1 w-16 bg-teal-500 mx-auto rounded-full mb-4"></div>
                  <p className="text-slate-500 mt-2 max-w-2xl mx-auto">A simple process that helps patients connect with your clinic in seconds, without complex sign-ups.</p>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-3 gap-8 relative">
                  {/* Connecting Line */}
                  <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-teal-200 via-blue-200 to-purple-200 border-t-2 border-dashed border-slate-200 z-0"></div>

                  <motion.div variants={fadeInUpScroll} className="relative z-10 flex flex-col items-center text-center group">
                      <div className="w-24 h-24 bg-white border-2 border-teal-100 rounded-full flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:border-teal-400 transition-all">
                          <QrCode className="w-10 h-10 text-teal-600" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">1. Receive Access</h4>
                      <p className="text-slate-500 text-sm px-4 leading-relaxed">Patients receive login credentials via email or SMS after registration.</p>
                  </motion.div>

                  <motion.div variants={fadeInUpScroll} className="relative z-10 flex flex-col items-center text-center group">
                      <div className="w-24 h-24 bg-white border-2 border-blue-100 rounded-full flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:border-blue-400 transition-all">
                          <Download className="w-10 h-10 text-blue-600" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">2. Auto-Login</h4>
                      <p className="text-slate-500 text-sm px-4 leading-relaxed">Patients log in instantly using their secure verification link or code.</p>
                  </motion.div>

                  <motion.div variants={fadeInUpScroll} className="relative z-10 flex flex-col items-center text-center group">
                      <div className="w-24 h-24 bg-white border-2 border-purple-100 rounded-full flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:border-purple-400 transition-all">
                          <MessageCircle className="w-10 h-10 text-purple-600" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">3. Connect</h4>
                      <p className="text-slate-500 text-sm px-4 leading-relaxed">Patients access prescriptions, chat with you, and book follow-ups with ease.</p>
                  </motion.div>
              </motion.div>
          </div>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="flex flex-col md:flex-row gap-12 items-center mb-16">
                <div className="md:w-1/2">
                    <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-100 px-3 py-1 rounded-full mb-4 inline-block">Patient Experience</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 mt-2">Empower your patients. <br/> Reduce your workload.</h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Let patients book appointments and access reports themselves, reducing reception workload and saving hours every day.
                    </p>
                </div>
                <div className="md:w-1/2 flex justify-start md:justify-end">
                    <a href="/medico.mp4" target="_blank" rel="noopener noreferrer">
                        <button className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full shadow-lg transition-all flex items-center gap-2">
                           Watch Live Demo <ArrowRight size={18} />
                        </button>
                    </a>
                </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {appFeatures.map((feat, i) => (
                    <motion.div key={i} variants={fadeInUpScroll} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group active:scale-[0.98]">
                        <div className={`w-14 h-14 ${feat.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            {feat.icon}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* ================= TELEMEDICINE HIGHLIGHT ================= */}
   <section className="py-14 md:py-20 bg-white overflow-hidden border-y border-slate-100">
  <div className="container mx-auto px-4 md:px-6">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUpScroll}
      className="bg-slate-900 rounded-2xl md:rounded-3xl p-6 md:p-12 lg:p-16 relative overflow-hidden text-white shadow-2xl flex items-center justify-center"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-20 md:opacity-30">
        <Image src="/herobg.jpg" alt="Video Call" fill className="object-cover" />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-slate-900 via-slate-900/95 to-transparent z-10"></div>

      {/* Subtle Glow (smaller on mobile) */}
      <div className="absolute right-0 top-0 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-teal-500/10 blur-3xl rounded-full"></div>

      {/* Content */}
      <div className="relative z-20 max-w-xl md:max-w-2xl mx-auto text-center">
        
        {/* Badge */}
        <div className="flex items-center justify-center gap-2 text-teal-400 font-semibold mb-3 md:mb-4 uppercase text-[10px] md:text-xs tracking-widest bg-teal-900/30 w-fit px-3 py-1 rounded-full border border-teal-500/30 mx-auto">
          <Video className="w-3 h-3 md:w-4 md:h-4" />
          Built-in Telemedicine
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">
          Consult Patients from Anywhere.
        </h2>

        {/* Description */}
        <p className="text-slate-300 text-sm sm:text-base md:text-lg mb-6 md:mb-8 leading-relaxed px-2 md:px-0">
          Expand your practice beyond your city with secure HD video consultations and seamless payment collection before the session begins.
        </p>

        {/* Features */}
        <div className="space-y-3 md:space-y-4">
          
          <div className="flex items-start md:items-center gap-3 md:gap-4 justify-center text-left max-w-md mx-auto">
            <div className="p-2 bg-slate-800 border border-slate-700 rounded-lg shrink-0">
              <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-teal-400" />
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Payments settled directly to your bank account (T+1).
            </p>
          </div>

          <div className="flex items-start md:items-center gap-3 md:gap-4 justify-center text-left max-w-md mx-auto">
            <div className="p-2 bg-slate-800 border border-slate-700 rounded-lg shrink-0">
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Share reports, images, and notes instantly during consultations.
            </p>
          </div>

        </div>

        {/* CTA */}
        <Link href="https://dashboard.armedico.com/signup">
          <button className="mt-8 md:mt-10 px-6 md:px-8 py-3 md:py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold text-sm md:text-base rounded-full transition-all shadow-lg flex items-center gap-2 mx-auto">
            Start Online Consultations <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
          </button>
        </Link>

      </div>
    </motion.div>
  </div>
</section>

      

      {/* ================= FAQ SECTION ================= */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Patient Portal FAQs</h2>
              <div className="h-1 w-16 bg-teal-500 mx-auto rounded-full"></div>
            </motion.div>

            <div className="space-y-4">
                {faqs.map((faq, idx) => (
                    <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className={`border rounded-2xl bg-white transition-all duration-300 ${openFaqIndex === idx ? "border-teal-500 shadow-md" : "border-slate-100 hover:border-slate-300"}`}>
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
          <Image src="/herobg.jpg" alt="CTA Background" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-slate-900" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Modernize Your <span className="text-teal-400">Patient Experience Today.</span></h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">Offer your patients a seamless app experience for bookings, records, and communication—all included with your ARmedico plan.</p>
        </div>
      </section>

    </main>
  );
}