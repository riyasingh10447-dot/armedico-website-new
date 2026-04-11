"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { 
  Eye, BrainCircuit, Stethoscope, Video, BarChart3, 
  ShieldCheck, Globe2, Network, GraduationCap, CheckCircle2, 
  XCircle, ArrowRight, ArrowDown
} from "lucide-react";

import teamData from "./team.json";

// ==================== 1. TYPE DEFINITIONS ====================
interface MemberPhotoProps {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
}

// ==================== 2. CUSTOM IMAGE COMPONENT ====================
const MemberPhoto = ({ src, fallback, alt, className }: MemberPhotoProps) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image 
      src={imgSrc} 
      alt={alt}
      fill
      className={className}
      sizes="(max-width: 768px) 100vw, 200px"
      onError={() => {
        setImgSrc(fallback);
      }}
    />
  );
};

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ==================== 3. ULTRA MODERN FLOATING TEAM CARD ====================
const TeamCard = ({ member, fallbackImg }: { member: any, fallbackImg: string }) => {
  // Roles ko separate karna: First line for Qualification (green), Rest for individual lines
  const roles = Array.isArray(member.role) ? member.role : [member.role];
  const qualification = roles[0] || "";
  const designations = roles.slice(1); // Baaki saare points ek array me aa gaye

  // ✅ नया लॉजिक: लड़कियों के लिए फीमेल फोटो, और लड़कों (male) के लिए हमेशा 'teamplaceholder.jpeg'
  const finalFallback = member.gender === "female" ? "/female-placeholder.png" : "/teamplaceholder.jpeg";
  
  // अगर JSON में इमेज खाली ("") है, तो सीधा सही प्लेसहोल्डर लगाओ
  const displayImage = member.image || finalFallback;

  return (
    <Link href={`/about/${member.slug}`} className="block h-full outline-none">
      <motion.div 
        variants={itemVariants}
        className="group flex flex-col text-center bg-white rounded-[20px] border border-slate-100/60 shadow-[0_8px_24px_rgba(149,157,165,0.1)] hover:shadow-[0_20px_40px_rgba(20,184,166,0.12)] hover:-translate-y-2 transition-all duration-400 ease-out h-full overflow-hidden"
      >
        {/* Top Green Strip */}
        <div className="h-28 w-full bg-gradient-to-br from-teal-500 to-emerald-400 relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
        </div>

        {/* Profile Image Enhance */}
        <div className="flex justify-center -mt-14 z-10 relative shrink-0">
          <div className="relative w-28 h-28 rounded-full overflow-hidden border-[4px] border-white bg-white shadow-lg transition-transform duration-500 ease-out group-hover:scale-110">
            <MemberPhoto 
              src={displayImage}
              fallback={finalFallback}
              alt={member.name}
              className="object-cover object-top w-full h-full"
            />
          </div>
        </div>

        {/* Spacing: Card Padding 24px */}
        <div className="px-6 pb-6 pt-4 flex flex-col flex-1 items-center">
          
          <h3 className="text-[18px] md:text-[20px] font-bold text-slate-800 mb-1 group-hover:text-teal-600 transition-colors duration-300">
            {member.name}
          </h3>

          <span className="text-[14px] font-semibold text-teal-600 tracking-wide mb-2">
            {qualification}
          </span>

         {/* ✅ Naya Design: Line spacing kam ki aur max-height ke sath scroll laga diya */}
          {designations.length > 0 && (
            <div className="text-[12px] font-medium text-slate-500 leading-snug mt-1 mb-4 shrink-0 w-full space-y-0.5 max-h-[100px] overflow-y-auto pr-1">
              {designations.map((line: string, index: number) => (
                <span key={index} className="block w-full border-b border-slate-50/50 pb-0.5">{line}</span>
              ))}
            </div>
          )}

          {/* View Profile बटन */}
          <div className="mt-auto w-full flex justify-center shrink-0 pb-1">
            <span className="inline-flex items-center justify-center px-5 py-2 text-[12px] md:text-[13px] font-bold text-teal-600 bg-teal-50/50 border border-teal-100 rounded-full group-hover:bg-teal-500 group-hover:text-white transition-all duration-300 shadow-sm">
              View Profile 
              <span className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>

        </div>
      </motion.div>
    </Link>
  );
};


// ==================== DATA CONFIGURATION ====================
const CORE_OBJECTIVES = [
  {
    title: "Smart Prescription Engine",
    description: "Create digital prescriptions with built-in safety checks, including drug-drug and drug–food interaction alerts.",
    icon: <BrainCircuit size={32} />, 
  },
  {
    title: "Patient Management System",
    description: "Manage patient records, medical history and treatment data in a structured and accessible way.",
    icon: <Eye size={32} />, 
  },
  {
    title: "Digital Prescription Workflow",
    description: "Generate, store, print and share prescriptions securely with real-time access across devices.",
    icon: <Stethoscope size={32} />, 
  },
  {
    title: "Multi-Role Access Control",
    description: "Role-based dashboards for hospitals, clinics, doctors and receptionists.",
    icon: <Globe2 size={32} />, 
  },
  {
    title: "Custom Prescription Templates",
    description: "Create personalized layouts with headers, branding and clinical structure.",
    icon: <BarChart3 size={32} />, 
  },
  {
    title: "Smart Prescription Intelligence",
    description: "Detect drug-drug interaction, contraindication, drug hypersensitivity, food interaction related issues in real-time to improve patient safety.",
    icon: <Network size={32} />, 
  },
  {
    title: "Secure & Scalable Architecture",
    description: "Built with modern backend systems ensuring confidentiality, data security, encryption data integrity and performance.",
    icon: <GraduationCap size={32} />, 
  },
  {
    title: "Voice-to-Prescription",
    description: "Converts dictations of patient-related data and info into structured prescriptions with minimal typing.",
    icon: <Video size={32} />, 
  },
  {
    title: "Offline-First System",
    description: "Continue working without internet. Sync data automatically when back online.",
    icon: <ShieldCheck size={32} />, 
  }
];

// ==================== COMPONENT ====================

export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-800 overflow-x-hidden">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="/herobg.jpg" 
            alt="AI & ARmedico Lab" 
            fill 
            className="object-cover scale-105" 
            priority 
          />
          <div className="absolute inset-0 bg-slate-900/90" />
        </div>

        <div className="relative z-10 text-center px-4 md:px-6 max-w-4xl mx-auto mt-0 md:-mt-10">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
          >
            <motion.span variants={itemVariants} className="inline-block py-1 px-4 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 text-xs md:text-sm font-bold tracking-widest mb-4 md:mb-6">
             SMART PRESCRIPTION SYSTEM
            </motion.span>
            
            <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
             Smart Prescription <br className="hidden md:block" />
              <span className="text-teal-400">AI-Driven Care</span>
            </motion.h1>
          </motion.div>
        </div>
      </section>

     {/* ==================== STATS SECTION ==================== */}
      <section className="relative z-20 -mt-12 md:-mt-20 mx-4 md:mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-4 sm:p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 divide-x divide-slate-100 text-center"
        >
          {[
            { label: "Access Control", value: "Multi-Role" },
            { label: "Prescription System", value: "Real-Time" },
            { label: "Interaction Checks", value: "AI-Based" },
            { label: "Access Control", value: "Secure" },
          ].map((stat, idx) => (
            <div key={idx} className="p-2">
              <h3 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-teal-600 mb-2">{stat.value}</h3>
              <p className="text-slate-500 text-[10px] md:text-sm font-bold uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ==================== WHO WE ARE ==================== */}
      <section className="pt-16 md:pt-24 pb-12 container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
              <Image 
                src="/about.jpeg" 
                alt="AR Surgeon at Work" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-teal-900/20 group-hover:bg-teal-900/10 transition-colors duration-500"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-6 md:space-y-8"
          >
            <div className="space-y-3">
              <span className="text-teal-600 font-bold uppercase tracking-widest text-xs md:text-sm flex items-center gap-2">
                <span className="w-8 h-0.5 bg-teal-600"></span> Leading Innovation
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
                Transforming Medicine with <span className="text-teal-600">Smart Prescriptions & AI Safety</span>
              </h2>
            </div>
            
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
             At ARmedico, we are building a smarter way to manage healthcare through digital prescriptions and intelligent safety checks. Our platform helps hospitals and clinics streamline patient records, prescriptions and daily workflows while ensuring safer treatments with AI-based drug safety analysis.
            </p>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Our mission is to empower medical professionals with a reliable digital prescription system that enhances efficiency and accuracy in overall patient care. We focus on simplifying clinical workflows while maintaining secure and structured healthcare data.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                "AI-based drug safety checks",
                "Secure digital prescription system",
                "Structured patient record management"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-800 font-medium text-sm md:text-base">
                  <CheckCircle2 className="text-teal-500 flex-shrink-0 mt-0.5" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ==================== CORE CAPABILITIES ==================== */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-teal-600 font-bold uppercase tracking-widest text-xs md:text-sm">Our Ecosystem</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-4 md:mb-6">Core Platform Capabilities</h2>
                    <p className="text-slate-500 text-base md:text-lg">
                    We specialize in high-impact medical technologies designed for the Next-gen healthcare facilities.
                    </p>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {CORE_OBJECTIVES.map((obj, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 hover:border-teal-300 shadow-sm hover:shadow-xl transition-all duration-300 group"
                    >
                        <div className="mb-6 p-4 rounded-2xl w-fit bg-teal-50 text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                             {obj.icon}
                        </div>
                        
                        <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3">{obj.title}</h3>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">{obj.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

     {/* ==================== ADVISORY PANEL ==================== */}
     <section id="advisory" className="pt-16 md:pt-24 pb-12 container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-teal-600 font-bold uppercase tracking-widest text-xs md:text-sm"> Strategic Insight</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-4 md:mb-6"> Honorary Advisory Panel</h2>
            <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">
              Renowned medical experts ensuring our clinical tools align with reality
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-14 px-2"
        >
          {teamData.advisory.map((member, idx) => (
             <TeamCard key={idx} member={member} fallbackImg="/doctorplaceholder.png" />
          ))}
        </motion.div>
      </section>

      {/* ==================== INNOVATION TEAM ==================== */}
      <section id="management" className="py-16 md:py-24 container mx-auto px-4 md:px-6 border-t border-slate-100">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-teal-600 font-bold uppercase tracking-widest text-xs md:text-sm">Tech Leadership</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-4 md:mb-6">Innovation Team</h2>
            <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">
              The visionaries building the next frontier of digital medicine
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-14 px-2"
        >
          {teamData.management.map((member, idx) => (
             <TeamCard key={idx} member={member} fallbackImg="/teamplaceholder.jpeg" />
          ))}
        </motion.div>
      </section>

      {/* ==================== WHY WE STARTED ==================== */}
      <section className="py-16 md:py-20 bg-white border-y border-slate-200 -mt-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-teal-600 font-bold uppercase tracking-widest text-xs md:text-sm">The Evolution</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">Our Vision: AI & AR in Healthcare</h2>
            <p className="text-slate-500 mt-4 text-base md:text-lg">Overcoming the limitations of analog healthcare through deep technology</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-10">
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-red-50 p-6 md:p-8 rounded-[20px] border border-red-100 w-full md:w-1/2 lg:w-[45%] shadow-sm hover:shadow-md transition-all"
            >
               <h3 className="text-xl md:text-2xl font-bold text-red-900 mb-4 md:mb-6 flex items-center gap-3">
                 <XCircle className="text-red-500 w-6 h-6 shrink-0" /> Static Medicine
               </h3>
               <ul className="space-y-4">
                 <li className="flex gap-4 text-red-800/80 text-[14px] md:text-[16px]">
                   <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0" />
                   Manual prescription errors and limited interaction checks 
                 </li>
                 <li className="flex gap-4 text-red-800/80 text-[14px] md:text-[16px]">
                   <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0" />
                   Fragmented patient records and workflows  
                 </li>
                 <li className="flex gap-4 text-red-800/80 text-[14px] md:text-[16px]">
                   <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0" />
                   Limited visualization during complex procedures
                 </li>
               </ul>
            </motion.div>

            <div className="flex justify-center text-slate-300">
              <ArrowRight size={40} className="hidden md:block" />
              <ArrowDown size={30} className="block md:hidden" />
            </div>

            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-teal-50 p-6 md:p-8 rounded-[20px] border border-teal-100 w-full md:w-1/2 lg:w-[45%] shadow-lg hover:shadow-xl transition-all"
            >
               <h3 className="text-xl md:text-2xl font-bold text-teal-900 mb-4 md:mb-6 flex items-center gap-3">
                 <CheckCircle2 className="text-teal-600 w-6 h-6 shrink-0" /> The Intelligent Way
               </h3>
               <ul className="space-y-4">
                 <li className="flex gap-4 text-teal-900/80 text-[14px] md:text-[16px]">
                   <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 shrink-0" />
                  Smart prescription systems with precise safety checks 
                 </li>
                 <li className="flex gap-4 text-teal-900/80 text-[14px] md:text-[16px]">
                   <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 shrink-0" />
                   Digital workflows replacing manual processes  
                 </li>
                 <li className="flex gap-4 text-teal-900/80 text-[14px] md:text-[16px]">
                   <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 shrink-0" />
                   AR-enabled medical visualization and AI-assisted healthcare
                 </li>
               </ul>
            </motion.div>
          </div>
        </div>
      </section>

     {/* ==================== CTA SECTION ==================== */}
      <section className="py-16 md:py-20 bg-slate-900 text-white overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <Image src="/herobg.jpg" alt="bg" fill className="object-cover grayscale" />
         </div>
         
         <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Innovate Your Practice</h2>
            <p className="text-slate-300 text-[15px] md:text-[17px] max-w-2xl mx-auto mb-8 md:mb-10">
               Build a smarter, faster, and more connected healthcare system.
               From digital prescriptions to intelligent clinical workflows — everything in one platform.
            </p>
            
            <Link href="/contact">
              <button className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center gap-2 mx-auto">
                 Partner With Us  
              </button>
            </Link>
         </div>
      </section>

    </main>
  );
}