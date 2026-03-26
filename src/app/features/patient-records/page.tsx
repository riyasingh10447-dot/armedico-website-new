"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { 
  Search, Lock, Clock, UploadCloud, Activity, UserCheck,
  FolderOpen, ShieldAlert, ChevronRight, Plus, Minus,
  ArrowRight, Layout, Smartphone, FileText, CheckCircle2
} from "lucide-react";

// --- ANIMATION VARIANTS (Copied exactly from Home Page) ---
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

export default function PatientRecordsPage() {
  const [activeFeature, setActiveFeature] = useState("timeline");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleComingSoon = () => {
    alert("Our Mobile App is coming soon! Stay tuned.");
  };

  // --- DATA ---
  const faqs = [
    {
      q: "How secure is the patient data stored on ARmedico?",
      a: "We use bank-grade 256-bit AES encryption to protect all data. Records are stored securely in the cloud with role-based access, ensuring only authorized staff can view sensitive information."
    },
    {
      q: "Can I upload old physical reports and X-rays?",
      a: "Yes, you can upload photos or PDFs of prescriptions, lab reports, and X-rays directly using the Digital Document Vault from your phone or computer."
    },
    {
      q: "Is ARmedico compliant with India's ABDM mission?",
      a: "Yes, ARmedico is designed to support ABHA (Ayushman Bharat Health Account) integration, enabling secure health ID creation and seamless record sharing."
    },
    {
      q: "Can I find a patient if they forget their ID?",
      a: "Yes, you can quickly find patients using their Mobile Number, Name, or even a partial UHID through the search system."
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

  const recordFeatures = [
    {
      id: "timeline",
      title: "Visual Health Timeline",
      desc: "View a patient’s complete medical journey in a clear, chronological timeline.",
      icon: <Clock className="w-5 h-5" />,
      image: "/visual.webp"
    },
    {
      id: "documents",
      title: "Digital Document Vault",
      desc: "Store X-rays, lab reports, and past prescriptions securely in one centralized record.",
      icon: <FolderOpen className="w-5 h-5" />,
      image: "/digital.webp"
    },
    {
      id: "vitals",
      title: "Vitals Tracking",
      desc: "Track BP, sugar levels, weight, and pulse with clear visual trends over time.",
      icon: <Activity className="w-5 h-5" />,
      image: "/vitals.webp"
    }
  ];

  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      {/* ================= HERO SECTION (Home Page Style) ================= */}
      <section className="relative min-h-[550px] md:h-[85vh] flex items-center overflow-hidden py-12 md:py-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/herobg.jpg"
            alt="ARmedico Patient Records"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* LEFT TEXT */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInLeft}
              className="space-y-4 md:space-y-6 text-center md:text-left"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1 md:mb-2">
                Smart Patient Management
              </span>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Every Patient Detail.<br />
                <span className="text-teal-400">One Secure Place.</span>
              </h1>

              <p className="text-sm md:text-lg text-slate-200 leading-relaxed max-w-lg mx-auto md:mx-0 border-l-4 border-teal-500 pl-4 text-left">
                 Manage complete patient records, medical history, and treatment data securely, all in one centralized system.
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4 pt-2">
                <Link href="https://dashboard.armedico.com/signup">
                  <button className="px-5 py-2.5 md:px-6 md:py-3 bg-teal-500 hover:bg-teal-400 text-white text-sm md:text-base font-bold rounded-full transition-all shadow-lg flex items-center gap-2">
                    Start for Free
                  </button>
                </Link>

                <button
                  onClick={handleComingSoon}
                  className="px-5 py-2.5 md:px-6 md:py-3 bg-white/10 hover:bg-white/20 text-white text-sm md:text-base backdrop-blur-md border border-white/30 font-bold rounded-full transition-all flex items-center gap-2"
                >
                  <Smartphone size={16} className="md:w-[18px]" />
                  Download App
                </button>
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInRight}
              className="hidden md:flex justify-end items-center relative h-[450px] lg:h-[550px]"
            >
              <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl border border-slate-700 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500 w-full max-w-lg">
                  <div className="bg-slate-800 rounded-xl overflow-hidden relative aspect-[4/3]">
                      <Image src="/patient record.png" alt="Patient Records Interface" fill className="object-cover opacity-90" />
                      
                      <div className="absolute top-6 left-6 bg-white p-3 rounded-xl shadow-xl max-w-[200px] animate-slide-in-left">
                          <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 shrink-0">
                                  <UserCheck className="w-4 h-4" />
                              </div>
                              <div>
                                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Patient Found</p>
                                  <p className="text-xs font-extrabold text-slate-800 truncate">John Doe</p>
                              </div>
                          </div>
                      </div>

                      <div className="absolute bottom-6 right-6 bg-white p-3 rounded-xl shadow-xl max-w-[200px] animate-slide-in-right delay-100">
                          <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                                  <Activity className="w-4 h-4" />
                              </div>
                              <div>
                                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Vitals Alert</p>
                                  <p className="text-xs font-extrabold text-slate-800">BP: 120/80</p>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= FEATURE DEEP DIVE (Home Page Card Style) ================= */}
      <section className="py-12 md:py-16 bg-slate-50 relative" id="features">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpScroll}
            className="text-center mb-10 md:mb-12"
          >
            <span className="text-teal-600 font-bold uppercase tracking-widest text-[10px] md:text-xs bg-teal-50 px-3 py-1 rounded-full">Record Features</span>
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mt-3 md:mt-4 mb-3 md:mb-4">Core Record Solutions</h2>
            <div className="h-1 w-12 md:w-16 bg-teal-500 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <FeatureCategoryCard
              icon={<Search className="text-white" size={20} />}
              color="bg-teal-600"
              title="Lightning Fast Search"
              desc="Find any patient instantly by Name, Phone Number, or Patient ID with no delays."
              items={["Search by Mobile No.", "Search by UHID", "Search by Name"]}
            />
            <FeatureCategoryCard
              icon={<Lock className="text-white" size={20} />}
              color="bg-purple-600"
              title="Bank-Grade Security"
              desc="Your data is encrypted and securely stored in the cloud. Access is restricted."
              items={["256-bit Encryption", "Role-based Access", "Daily Auto-Backups"]}
            />
            <FeatureCategoryCard
              icon={<UploadCloud className="text-white" size={20} />}
              color="bg-blue-600"
              title="Paperless Storage"
              desc="Upload prescriptions, lab reports, and X-rays directly from any device."
              items={["Unlimited Storage", "PDF & Image Support", "Easy Retrieval"]}
            />
          </motion.div>
        </div>
      </section>

      {/* ================= INTERACTIVE PREVIEW SECTION (Teal styling) ================= */}
      <section className="py-12 md:py-20 bg-white overflow-hidden border-y border-slate-100">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
                
                {/* Left Controls */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInLeft}
                  className="w-full lg:w-1/3 space-y-4 md:space-y-6"
                >
                    <span className="text-teal-600 font-bold uppercase tracking-widest text-[10px] md:text-xs bg-teal-50 px-3 py-1 rounded-full">Interactive View</span>
                    <h2 className="text-2xl md:text-4xl font-bold text-slate-900">Complete Data at Your Fingertips</h2>
                    <p className="text-sm md:text-base text-slate-600 leading-relaxed">Easily view and understand a patient’s complete medical history through structured and intuitive formats.</p>
                    
                    <div className="grid grid-cols-1 gap-3 pt-2">
                        {recordFeatures.map((feat) => (
                            <button
                                key={feat.id}
                                onClick={() => setActiveFeature(feat.id)}
                                className={`w-full flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-xl text-left transition-all duration-300 active:scale-[0.98] border ${
                                    activeFeature === feat.id 
                                    ? "bg-teal-50 border-teal-200 shadow-md" 
                                    : "bg-white border-slate-100 hover:border-teal-100"
                                }`}
                            >
                                <div className={`mt-1 p-2 rounded-lg shrink-0 ${activeFeature === feat.id ? "bg-teal-500 text-white" : "bg-slate-100 text-slate-400"}`}>
                                    {React.cloneElement(feat.icon as React.ReactElement)}
                                </div>
                                <div>
                                    <h4 className={`font-bold text-xs md:text-sm mb-1 ${activeFeature === feat.id ? "text-teal-800" : "text-slate-700"}`}>{feat.title}</h4>
                                    <p className={`text-[10px] md:text-xs leading-relaxed ${activeFeature === feat.id ? "text-teal-600" : "text-slate-500"}`}>
                                        {feat.desc}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Right Interactive Image */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInRight}
                  className="lg:w-2/3 w-full"
                >
                    <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-xl md:shadow-2xl border-2 md:border-4 border-white bg-slate-900 group">
                        <Image 
                            src={recordFeatures.find(f => f.id === activeFeature)?.image || "/visual.webp"} 
                            alt={activeFeature} 
                            fill 
                            className="object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 via-slate-900/20 to-transparent"></div>
                        
                        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                            <span className="inline-block px-2 py-0.5 md:px-3 md:py-1 bg-teal-500 text-white text-[10px] font-bold rounded-md mb-1 md:mb-2 uppercase tracking-wider">
                                Active View
                            </span>
                            <h3 className="text-lg md:text-2xl font-bold text-white">
                                {recordFeatures.find(f => f.id === activeFeature)?.title} Mode
                            </h3>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
      </section>

      {/* ================= ABDM COMPLIANCE (Blended with Home's who-we-are style) ================= */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row items-center gap-8 md:gap-10 bg-white p-6 md:p-12 rounded-2xl md:rounded-3xl shadow-xl border border-slate-100"
          >
            <motion.div variants={fadeInUpScroll} className="md:w-1/2 w-full space-y-4">
              <div className="flex items-center gap-2 mb-1 md:mb-2 text-teal-600 font-bold uppercase tracking-widest text-[10px] md:text-xs bg-teal-50 px-3 py-1 rounded-full w-fit">
                  <ShieldAlert className="w-3.5 h-3.5 md:w-4 md:h-4"/> ABDM Compliant
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mt-2">
                Ready for India's <br /> Digital Health Mission
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                ARmedico is designed to support ABHA (Ayushman Bharat Health Account) integration, enabling secure health ID creation and seamless record sharing with patient consent.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 md:pt-6 border-t border-slate-100 mt-4 md:mt-6">
                  <div>
                      <h4 className="text-2xl md:text-3xl font-bold text-teal-500 mb-1">100%</h4>
                      <p className="text-slate-500 text-[10px] md:text-sm font-medium">Consent Based Sharing</p>
                  </div>
                  <div>
                      <h4 className="text-2xl md:text-3xl font-bold text-purple-500 mb-1">HIPAA</h4>
                      <p className="text-slate-500 text-[10px] md:text-sm font-medium">Security Standards</p>
                  </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUpScroll} className="md:w-1/2 w-full">
              <div className="relative h-[220px] md:h-[300px] w-full rounded-xl md:rounded-2xl overflow-hidden shadow-lg border-2 md:border-4 border-white">
                <Image
                  src="/aboutus.png" 
                  alt="Compliance"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-teal-900/30"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpScroll}
              className="text-center mb-8 md:mb-10"
            >
              <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-3 md:mb-4">Common Questions</h2>
              <div className="h-1 w-12 md:w-16 bg-teal-500 mx-auto rounded-full"></div>
            </motion.div>

            <div className="space-y-3 md:space-y-4">
                {faqs.map((faq, idx) => (
                    <motion.div 
                      key={idx} 
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={fadeInUpScroll}
                      className={`border rounded-xl md:rounded-2xl bg-white transition-all duration-300 ${openFaqIndex === idx ? "border-teal-500 shadow-md" : "border-slate-200 hover:border-teal-300"}`}
                    >
                        <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between p-4 md:p-6 text-left focus:outline-none">
                            <span className={`font-bold text-sm md:text-lg pr-4 ${openFaqIndex === idx ? "text-teal-700" : "text-slate-800"}`}>
                                {faq.q}
                            </span>
                            {openFaqIndex === idx ? <Minus className="text-teal-500 w-4 h-4 md:w-5 md:h-5 shrink-0"/> : <Plus className="text-slate-400 w-4 h-4 md:w-5 md:h-5 shrink-0"/>}
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${openFaqIndex === idx ? "max-h-52 opacity-100" : "max-h-0 opacity-0"}`}>
                          <div className="p-4 md:p-6 pt-0 text-xs md:text-base text-slate-600 leading-relaxed border-t border-slate-50">{faq.a}</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ================= CTA SECTION (Home Page Copy) ================= */}
      <section className="py-12 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="CTA" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-slate-900" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">Ready to <span className="text-teal-400">Organize Patient Records?</span></h2>
          <p className="text-sm md:text-lg text-slate-300 mb-6 md:mb-8 max-w-2xl mx-auto">Join the digital revolution. Safe, secure, and smart patient record management is just a click away.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="https://dashboard.armedico.com/signup" className="w-full sm:w-auto">
              <button className="w-full px-6 py-3 md:px-8 md:py-4 bg-teal-500 hover:bg-teal-400 text-white text-sm md:text-base font-bold rounded-full flex items-center justify-center gap-2 transition-all">
                <FileText size={18} className="md:w-5 md:h-5" /> Start Managing Records
              </button>
            </Link>
            <button onClick={handleComingSoon} className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 border border-slate-600 hover:border-white text-white text-sm md:text-base rounded-full flex items-center justify-center gap-2 transition-all">
              <Smartphone size={16} className="md:w-[18px]" /> Mobile App
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}

// Reusable Feature Card (Adapted to include description for this page)
function FeatureCategoryCard({ icon, color, title, desc, items }: any) {
  let textClass = color.replace('bg-', 'text-');
  return (
    <motion.div variants={fadeInUpScroll} className="bg-white p-6 md:p-8 rounded-2xl shadow-md border-t-4 border-slate-100 hover:border-t-teal-500 transition-all duration-300 group">
      <div className={`${color} w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6`}>{icon}</div>
      <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-slate-900 group-hover:text-teal-700 transition-colors">{title}</h3>
      <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
        {desc}
      </p>
      <ul className="space-y-2 md:space-y-3 mb-2 text-[11px] md:text-sm text-slate-600">
        {items.map((item: string, i: number) => (
          <li key={i} className="flex items-center gap-2 md:gap-3 font-medium">
            <CheckCircle2 size={14} className={`${textClass} shrink-0`} /> {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}