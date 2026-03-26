"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { 
  Globe2, 
  Server, 
  ShieldCheck, 
  Languages, 
  Rocket, 
  CheckCircle2,
  Building2,
  ArrowRight
} from "lucide-react";

// Applying the exact same Animation Variants from the source code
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

export default function GlobalSaaSExportPage() {
  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      {/* Matched height, background gradient, and styling to source */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/herobg.jpg"
            alt="Global Healthcare SaaS Background"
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
              <Globe2 className="w-4 h-4" /> Borderless HealthTech
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-white mb-6">
              Exporting Healthcare SaaS <br className="hidden md:block" />
              <span className="text-teal-400">
                To The World
              </span>
            </h1>
            
            <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto mb-10 border-l-4 border-teal-500 pl-4 text-left md:text-center md:border-l-0 md:border-t-4 md:pt-4">
              Scale your medical software across continents with built in localization, global compliance including GDPR and HIPAA, and enterprise grade cloud infrastructure designed for seamless international deployment.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full transition-all shadow-lg flex items-center gap-2 group">
                Go Global with ARmedico
                <Rocket className="w-[18px] h-[18px] group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 font-bold rounded-full transition-all flex items-center gap-2">
                Explore Infrastructure
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- GLOBAL PRESENCE STATS --- */}
      {/* Applied source section padding and bg-slate-50 */}
      <section className="py-12 md:py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { label: "Active Countries", value: "40+" },
              { label: "Languages Supported", value: "25" },
              { label: "Global Uptime", value: "99.99%" },
              { label: "Data Centers", value: "12" },
            ].map((stat, idx) => (
              <motion.div key={idx} variants={fadeInUpScroll} className="p-4">
                <h4 className="text-4xl font-bold text-teal-600 mb-2">{stat.value}</h4>
                <p className="text-slate-400 font-bold uppercase tracking-wider text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- CORE EXPORT CAPABILITIES GRID --- */}
      {/* Replicated target's Services grid styling, using identical hover states and spacing */}
      <section className="py-12 md:py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpScroll}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-50 px-3 py-1 rounded-full">Global Scale</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">Engineered for Global Healthcare</h2>
            <p className="text-slate-600 text-base leading-relaxed mt-4">
              Expanding across countries requires more than translation. Built for global healthcare with compliance ready infrastructure, localized data control, and intelligent adaptability.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Feature 1 - Styled as Teal */}
            <motion.div variants={fadeInUpScroll} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group cursor-pointer active:scale-[0.98]">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 text-teal-600 bg-teal-50 group-hover:bg-teal-500 group-hover:text-white">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1">Multi-Region Compliance</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">GLOBAL STANDARDS</p>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Stay compliant across borders with built in adherence to global healthcare regulations including HIPAA, GDPR, DHA, and other regional standards ensuring your platform is always audit ready.
              </p>
            </motion.div>

            {/* Feature 2 - Styled as Blue */}
            <motion.div variants={fadeInUpScroll} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group cursor-pointer active:scale-[0.98]">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 text-blue-600 bg-blue-50 group-hover:bg-blue-500 group-hover:text-white">
                <Server size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1">Data Residency & Sovereignty</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">CLOUD INFRASTRUCTURE</p>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Ensure patient data stays within national boundaries with region specific cloud deployment using AWS and Azure, giving you full control over data privacy and legal requirements.
              </p>
            </motion.div>

            {/* Feature 3 - Styled as Purple */}
            <motion.div variants={fadeInUpScroll} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group cursor-pointer active:scale-[0.98]">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 text-purple-600 bg-purple-50 group-hover:bg-purple-500 group-hover:text-white">
                <Languages size={28} />
              </div>
              <h3 className="text-xl font-bold mb-1">Deep Localization</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">REGIONAL ADAPTABILITY</p>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Go beyond translation with full localization support including regional date formats, medical coding standards like ICD 10 and SNOMED CT, and support for RTL languages such as Arabic.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- ENTERPRISE DEPLOYMENT SECTION --- */}
      {/* Matched "Who We Are" image frame style and overall layout structure */}
      <section className="py-12 md:py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInLeft}
              className="md:w-1/2 w-full"
            >
              <div className="relative h-[350px] lg:h-[450px] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-900">
                <Image
                  src="/herobg.jpg"
                  alt="Global Map Dashboard"
                  fill
                  className="object-cover opacity-50 mix-blend-overlay hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-teal-900/20"></div>
                {/* Overlay UI to represent global nodes */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="bg-slate-900/60 backdrop-blur-md rounded-xl p-4 w-max border border-white/10 shadow-lg">
                     <p className="text-teal-300 font-mono text-xs mb-1">Node Status: <span className="text-teal-400 font-bold">Online</span></p>
                     <p className="text-white font-bold text-sm">EU-Central-1 (Frankfurt)</p>
                  </div>
                  <div className="self-end bg-slate-900/60 backdrop-blur-md rounded-xl p-4 w-max border border-white/10 shadow-lg">
                     <p className="text-teal-300 font-mono text-xs mb-1">Node Status: <span className="text-teal-400 font-bold">Online</span></p>
                     <p className="text-white font-bold text-sm">ME-South-1 (Dubai)</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInRight}
              className="md:w-1/2 w-full space-y-4"
            >
              <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-100 px-3 py-1 rounded-full w-fit">Architecture</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
                Franchise & Multi-Tenant <br /> Architecture
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Whether you are an international hospital chain or a healthtech platform expanding globally, ARmedico’s multi tenant architecture enables you to manage multiple clinics, partners, and regions seamlessly from one centralized system.
              </p>
              
              <ul className="space-y-3 mt-4">
                {[
                  "White label your platform for international partners and regions",
                  "Centralized updates deployed instantly with zero operational downtime",
                  "Built in multi currency billing for global scalability",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 text-sm font-medium bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                    <CheckCircle2 size={18} className="text-teal-500 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      {/* Replicated target's CTA layout but strictly using source's CTA styles */}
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
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-8 h-8 text-teal-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to <span className="text-teal-400">Scale Beyond Borders?</span></h2>
            <p className="text-lg text-slate-300 mb-8">
              Join forward thinking HealthTech companies already expanding globally with ARmedico. Launch faster, stay compliant, and operate seamlessly across regions with our enterprise ready platform.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <button className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full flex items-center gap-2 transition-all shadow-lg">
                  Start Your Global Expansion <ArrowRight size={20} />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}