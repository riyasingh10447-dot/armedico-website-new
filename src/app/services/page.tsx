"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { 
  FileText, Users, Database, ShieldCheck, 
  Activity, ArrowRight, Layout, 
  CreditCard, BarChart3, Stethoscope, Building2, UserPlus, CheckCircle2,
  WifiOff, Watch, GraduationCap, Globe2, Megaphone, Glasses, Cpu, Lock,Brain,Mic,RefreshCw,Bell,MonitorSmartphone
} from "lucide-react";

// --- Animation Variants ---
const fadeInUpScroll: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image 
            src="/herobg.jpg" 
            alt="AR Medico Software Dashboard" 
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center text-white mt-10">
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-6"
          >
            <motion.span variants={fadeInUpScroll} className="inline-block py-1 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-teal-300 text-xs font-bold uppercase tracking-widest">
              ALL IN ONE HEALTHCARE PLATFORM
            </motion.span>
            <motion.h1 variants={fadeInUpScroll} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
             The Complete Digital <br />
              <span className="text-teal-400">Operating System</span> for Modern Healthcare
            </motion.h1>
            <motion.p variants={fadeInUpScroll} className="text-base md:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed">
              From hospitals to clinics, AR Medico unifies patient management, prescriptions, billing, and analytics in one platform.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ==================== FEATURE PILLAR 1: THE PRESCRIPTION ENGINE ==================== */}
      <section className="py-12 md:py-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            
            {/* Text Side */}
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUpScroll}
               className="md:w-1/2 w-full space-y-4 order-2 md:order-1"
            >
              <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center shadow-sm mb-4">
                <FileText size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Advanced Prescription Builder
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Create fast, accurate digital prescriptions with complete patient context, designed for modern clinical workflows.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md">
                    <h4 className="font-bold text-teal-800 mb-3 flex items-center gap-2"><Layout size={18}/> 3 Custom Layouts</h4>
                    <ul className="space-y-2">
                        <FeaturePoint text="Blank Canvas: Build prescriptions your way from scratch." />
                        <FeaturePoint text="Readymade Templates: Pre-built formats for common conditions and treatments." />
                        <FeaturePoint text="Custom Branding: Automatically apply your header, footer, and identity." />
                    </ul>
                </div>
                <div className="space-y-3">
                  <FeaturePoint text="Instant Preview with Print-ready Output" />
                  <FeaturePoint text="Auto-fill Patient Details from Registered Records" />
                </div>
              </div>
            </motion.div>

            {/* Image Side */}
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUpScroll}
               className="md:w-1/2 w-full order-1 md:order-2"
            >
               <div className="relative h-[300px] lg:h-[380px] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white group">
                  <Image 
                    src="/Prescription Interface.jpeg" 
                    alt="Prescription Interface" 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-teal-900/20"></div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURE PILLAR 2: ADMINISTRATION & ROLES ==================== */}
      <section className="py-12 md:py-20 bg-white overflow-hidden border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            
            {/* Image Side */}
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUpScroll}
               className="md:w-1/2 w-full"
            >
               <div className="relative h-[300px] lg:h-[380px] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-slate-50 group">
                  <Image 
                    src="/Admin Dashboard.jpeg" 
                    alt="Admin Dashboard" 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-blue-900/10 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
               </div>
            </motion.div>

             {/* Text Side Right */}
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUpScroll}
               className="md:w-1/2 w-full space-y-4"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-sm mb-4">
                <Building2 size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Hospital & Clinic Administration
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Manage your entire healthcare organization with structured roles, centralized control, and seamless coordination across teams.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><Stethoscope size={18} className="text-blue-500"/> For Hospitals</h4>
                      <ul className="space-y-2 text-sm">
                          <FeaturePoint text="Manage departments and staff" />
                          <FeaturePoint text="Invite doctors with role-based access" />
                          <FeaturePoint text="Assign receptionists per department" />
                      </ul>
                  </div>
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><Activity size={18} className="text-teal-500"/> For Clinics</h4>
                      <ul className="space-y-2 text-sm">
                          <FeaturePoint text="Manage clinic profile and details" />
                          <FeaturePoint text="Invite receptionist with simple access control" />
                          <FeaturePoint text="Use a clean and focused doctor dashboard" />
                      </ul>
                  </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* ==================== FEATURE PILLAR 3: PATIENT CARE & RECORDS ==================== */}
      <section className="py-12 md:py-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            
            {/* Text Side */}
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUpScroll}
               className="md:w-1/2 w-full space-y-4 order-2 md:order-1"
            >
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shadow-sm mb-4">
                <UserPlus size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Patient Records & Appointments
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Manage patient journeys from registration to follow up with complete visibility and role based access for your team.
              </p>
              <ul className="space-y-3 pt-4">
                <FeaturePoint text="Add and manage patient records with ease" />
                <FeaturePoint text="Track daily appointments in a smart dashboard" />
                <FeaturePoint text="Enable receptionists to handle bookings and queues" />
                <FeaturePoint text="Access patient history and treatment details instantly" />
              </ul>
            </motion.div>

            {/* Image Side */}
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUpScroll}
               className="md:w-1/2 w-full order-1 md:order-2"
            >
               <div className="relative h-[300px] lg:h-[380px] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white group">
                  <Image 
                    src="/Patient Care.jpeg" 
                    alt="Patient Care" 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-purple-900/10 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      
    
        {/* ==================== NEW SECTION: INNOVATION & ECOSYSTEM ==================== */}
       <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.png')] opacity-5"></div>
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <motion.span variants={fadeInUpScroll} initial="hidden" whileInView="visible" className="text-teal-400 font-bold uppercase tracking-widest text-sm">
              Future Ready
            </motion.span>
            <motion.h2 variants={fadeInUpScroll} initial="hidden" whileInView="visible" className="text-3xl md:text-5xl font-bold mt-4 mb-6">
              Innovation & Ecosystem
            </motion.h2>
            <motion.p variants={fadeInUpScroll} initial="hidden" whileInView="visible" className="text-slate-400 text-lg">
             Advancing healthcare with offline intelligence, edge AI, and globally scalable infrastructure.
            </motion.p>
          </div>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {/* 1. Offline & Edge AI */}
            <DarkFeatureCard 
              icon={<WifiOff size={24} />}
              title="Offline-First & Edge AI"
              desc="Run critical workflows directly on your device with zero dependency on continuous internet."
            />

            {/* 2. IoT Integration */}
           <DarkFeatureCard 
  icon={<MonitorSmartphone size={24} />}
  title="Multi Device Access"
  desc="Access your clinic system across desktop, tablet, and mobile with a seamless and consistent experience."
/>

            {/* 3. AR/VR */}
            <DarkFeatureCard 
  icon={<Brain size={24} />}
  title="AI Clinical Decision Support"
  desc="Get real time treatment suggestions, drug interaction alerts, and clinical insights powered by intelligent models."
/>


            {/* 4. Research Data */}
            <DarkFeatureCard 
              icon={<Lock size={24} />}
              title="Ethical Data & Research"
              desc="Securely use anonymized data for insights, research, and population level analysis."
            />

            {/* 5. Education */}
          
<DarkFeatureCard 
  icon={<Mic size={24} />}
  title="Voice to Prescription"
  desc="Dictate prescriptions instantly with speech to text, reducing typing time and improving workflow efficiency."
/>


<DarkFeatureCard 
  icon={<RefreshCw size={24} />}
  title="Offline Sync & Data Recovery"
  desc="Continue working without internet and automatically sync data securely once connectivity is restored."
/>

            {/* 6. Global Export */}
            <DarkFeatureCard 
              icon={<Globe2 size={24} />}
              title="Global SaaS Export"
              desc="Deploy across countries with infrastructure built for compliance and international scale."
            />

            {/* 10. Smart Notifications */}
<DarkFeatureCard 
  icon={<Bell size={24} />}
  title="Smart Notifications & Reminders"
  desc="Send automated appointment reminders, follow ups, and alerts to patients via SMS or WhatsApp."
/>


          </motion.div>
        </div>
       </section>

 <section className="py-12 md:py-20 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="text-teal-600 font-bold uppercase tracking-widest text-xs bg-teal-50 px-3 py-1 rounded-full">Essentials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">Business & Patient Insights</h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            <SmallFeatureCard 
                icon={<CreditCard size={28} />} 
                title="Billing & Subscription" 
                desc="Track plans, billing status, and payments with full transparency." 
                color="teal"
            />
            <SmallFeatureCard 
                icon={<BarChart3 size={28} />} 
                title="Patient Reports" 
                desc="Access detailed insights on patient history, trends, and outcomes." 
                color="blue"
            />
            <SmallFeatureCard 
                icon={<Users size={28} />} 
                title="Patient Portal" 
                desc="Patients get their own dashboard to manage profiles, view history, and order medicines online." 
                color="purple"
            />
          </motion.div>
        </div>
       </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="py-20 relative overflow-hidden border-t border-slate-200">
        <div className="absolute inset-0 z-0">
          <Image src="/herobg.jpg" alt="CTA" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-slate-900/90" />
        </div>
         
         <div className="container mx-auto px-6 relative z-10 text-center text-white">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUpScroll} className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Modernize Your Practice?
              </h2>
              <p className="text-lg text-slate-300 mb-8">
                Start managing patients, prescriptions, and operations in one powerful platform with no setup hassle.
              </p>
              
             <div className="flex justify-center">
                <a href="https://dashboard.armedico.com/signup">
                  <button className="px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-full flex items-center gap-2 transition-all shadow-lg active:scale-95">
                    Create Free Account <ArrowRight size={20} />
                  </button>
                </a>
              </div>
            </motion.div>
         </div>
      </section>

    </main>
  );
}

// --- Helper Components ---
function FeaturePoint({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-slate-600 text-sm">
      <CheckCircle2 className="text-teal-500 flex-shrink-0 mt-0.5" size={16} />
      {text}
    </li>
  )
}

function SmallFeatureCard({ icon, title, desc, color }: any) {
  const colors: any = {
    teal: `text-teal-600 bg-teal-50 group-hover:bg-teal-500 group-hover:text-white`,
    blue: `text-blue-600 bg-blue-50 group-hover:bg-blue-500 group-hover:text-white`,
    purple: `text-purple-600 bg-purple-50 group-hover:bg-purple-500 group-hover:text-white`
  };

  return (
    <motion.div 
      variants={fadeInUpScroll} 
      className="p-6 bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all group active:scale-[0.98]"
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${colors[color] || colors.teal}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-slate-900">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}

// New Dark Card for the Innovation Section
function DarkFeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div variants={fadeInUpScroll} className="bg-slate-800/50 hover:bg-slate-800 p-6 rounded-2xl border border-slate-700/50 hover:border-teal-500/50 transition-all group">
      <div className="w-12 h-12 bg-slate-700 text-slate-300 rounded-xl flex items-center justify-center mb-4 group-hover:bg-teal-500/20 group-hover:text-teal-400 transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}
