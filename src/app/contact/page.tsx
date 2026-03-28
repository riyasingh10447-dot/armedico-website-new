"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, AlertCircle, Contact as ContactIcon, Heart, Check, Shield, Lock, Headset } from "lucide-react";
import { sendContactEmail } from "./actions";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.15 } 
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [fieldErrors, setFieldErrors] = useState({ firstName: "", lastName: "", email: "", phone: "" });

  // Clear errors when user starts typing again
  const handleFirstNameChange = () => {
    if (fieldErrors.firstName) setFieldErrors(prev => ({ ...prev, firstName: "" }));
  };

  const handleLastNameChange = () => {
    if (fieldErrors.lastName) setFieldErrors(prev => ({ ...prev, lastName: "" }));
  };

  const handleEmailChange = () => {
    if (fieldErrors.email) setFieldErrors(prev => ({ ...prev, email: "" }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Keep the limit to digits only
    e.target.value = e.target.value.replace(/\D/g, '');
    if (fieldErrors.phone) setFieldErrors(prev => ({ ...prev, phone: "" }));
  };

  // ==================== FORM SUBMISSION LOGIC ====================

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Capture all form data automatically using standard HTML FormData
    const formData = new FormData(e.currentTarget);
    
    const firstName = (formData.get("firstName") as string) || "";
    const lastName = (formData.get("lastName") as string) || "";
    const email = (formData.get("email") as string) || "";
    const phone = (formData.get("phone") as string) || "";

    // VALIDATE ON SUBMIT ONLY
    let isValid = true;
    let newErrors = { firstName: "", lastName: "", email: "", phone: "" };

    // First Name manual validation
    if (!firstName.trim()) {
      newErrors.firstName = "First name is required.";
      isValid = false;
    }

    // Last Name manual validation
    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required.";
      isValid = false;
    }

    // ✅ NEW: Email strict validation (Checks if empty AND if valid)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email address is required.";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    // Phone manual validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
      isValid = false;
    }

    // Set errors if validation fails
    if (!isValid) {
      setFieldErrors(newErrors);
      return; // Stop submission
    }

    setStatus("loading");
    
    // Call the server action directly from the client component
    const result = await sendContactEmail(formData);

    if (result.success) {
      setStatus("success");
      (e.target as HTMLFormElement).reset(); // Clear the form fields
      setFieldErrors({ firstName: "", lastName: "", email: "", phone: "" }); 
      setTimeout(() => setStatus("idle"), 5000); // Hide success message after 5 seconds
    } else {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000); // Hide error message after 5 seconds
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-800 overflow-x-hidden">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="/herobg.jpg" 
            alt="Contact Background" 
            fill 
            className="object-cover scale-105" 
            priority 
          />
          <div className="absolute inset-0 bg-slate-900/90" />
        </div>

        <div className="relative z-10 text-center px-4 md:px-6 max-w-4xl mx-auto mt-0 md:-mt-10">
          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.span variants={itemVariants} className="inline-block py-1 px-3 md:px-4 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs md:text-sm font-bold tracking-widest mb-4 md:mb-6">
              GET IN TOUCH
            </motion.span>

            <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Ready to <span className="text-teal-400">Digitalize</span> Your <br className="hidden sm:block" /> Healthcare Facility?
            </motion.h1>

            <motion.p variants={itemVariants} className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed px-2">
              Whether you need a demo for your hospital or help with the prescription software, our team is here to assist you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ==================== CONTACT GRID ==================== */}
      <section className="pt-24 md:pt-32 pb-12 container mx-auto px-4 md:px-6 relative z-20 -mt-12 md:-mt-16">
        <div className="grid lg:grid-cols-3 gap-8"> 
            
            {/* LEFT SIDE: Contact Information Card & Commitment */}
            <motion.div 
                className="lg:col-span-1 flex flex-col justify-between h-full gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.div variants={itemVariants} className="bg-white p-5 md:p-7 rounded-3xl shadow-2xl border border-slate-100 flex flex-col">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">Contact Info</h3>
                    <div className="space-y-5 md:space-y-6">
                        <div className="flex items-start gap-3 md:gap-4 group">
                            <div className="w-10 h-10 shrink-0 bg-blue-50 text-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-base md:text-lg">Phone</h4>
                                <p className="text-sm md:text-base text-slate-600 mb-1">+91 92340 41819</p>
                                <p className="text-[10px] md:text-xs text-slate-400 font-medium uppercase tracking-wide">Mon-Fri 9am to 6pm</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start gap-3 md:gap-4 group">
                            <div className="w-10 h-10 shrink-0 bg-teal-50 text-teal-600 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="font-bold text-slate-900 text-base md:text-lg">Email</h4>
                                <p className="text-sm md:text-base text-slate-600 mb-1 break-all sm:break-normal">armedico.official@gmail.com</p>
                                <p className="text-[10px] md:text-xs text-slate-400 font-medium uppercase tracking-wide">Online 24/7 Support</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 md:gap-4 group">
                            <div className="w-10 h-10 shrink-0 bg-purple-50 text-purple-600 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-base md:text-lg">Headquarters</h4>
                                <p className="text-sm md:text-base text-slate-600">
                                  Laxmi Park, Kankiya<br />
                                  Mira Road(E) Mumbai-401107
                                </p>
                                <p className="text-[10px] md:text-xs text-slate-400 font-medium uppercase tracking-wide mt-1">Main Tech Hub</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* --- OUR COMMITMENT SECTION --- */}
                <motion.div variants={itemVariants} className="bg-white p-5 md:p-7 rounded-3xl shadow-2xl border border-slate-100 flex flex-col">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-5 flex items-center gap-3">
                        <ContactIcon className="text-teal-600 w-6 h-6" />
                        Our Commitment
                    </h3>
                    
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="relative mt-1 shrink-0 w-6 h-6 flex items-center justify-center">
                                <Heart className="w-6 h-6 text-teal-600 fill-teal-600 absolute" />
                                <Check className="w-3.5 h-3.5 text-white absolute" strokeWidth={4} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-base">Customer First</h4>
                                <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">We prioritize your needs and ensure prompt responses.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="relative mt-1 shrink-0 w-6 h-6 flex items-center justify-center">
                                <Shield className="w-6 h-6 text-teal-600 fill-teal-600 absolute" />
                                <Lock className="w-3 h-3 text-white absolute mb-0.5" strokeWidth={3} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-base">Secure & Confidential</h4>
                                <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">Your data is protected with stringent security measures.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="mt-1 shrink-0 flex items-center justify-center w-6 h-6">
                                <Headset className="w-6 h-6 text-slate-800" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-base">Expert Support</h4>
                                <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">Get professional assistance from our knowledgeable team.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* RIGHT SIDE: Interactive Form */}
            <motion.div 
                className="lg:col-span-2 bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100 h-full flex flex-col"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="mb-8 md:mb-10 border-b border-slate-100 pb-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center gap-3">
                        Send us a Message <MessageSquare className="text-teal-500 hidden sm:block" size={28}/>
                    </h2>
                    <p className="text-sm md:text-lg text-slate-500 mt-2">Fill out the form below and our team will get back to you within 24 hours.</p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5 md:space-y-6 flex-1 flex flex-col justify-between">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                        <div className="space-y-2">
                            <label className="text-xs md:text-sm font-bold text-slate-700 ml-1 uppercase tracking-wide">First Name *</label>
                            <input 
                                required
                                name="firstName"
                                type="text" 
                                onChange={handleFirstNameChange}
                                className={`w-full px-4 md:px-5 py-3 md:py-4 rounded-xl bg-slate-50 border-2 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-0 ${fieldErrors.firstName ? 'border-red-400 focus:border-red-500' : 'border-slate-100 focus:border-teal-500'}`} 
                                placeholder="e.g. Amit" 
                            />
                            {fieldErrors.firstName && (
                                <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{fieldErrors.firstName}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs md:text-sm font-bold text-slate-700 ml-1 uppercase tracking-wide">Last Name *</label>
                            <input 
                                required
                                name="lastName"
                                type="text" 
                                onChange={handleLastNameChange}
                                className={`w-full px-4 md:px-5 py-3 md:py-4 rounded-xl bg-slate-50 border-2 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-0 ${fieldErrors.lastName ? 'border-red-400 focus:border-red-500' : 'border-slate-100 focus:border-teal-500'}`} 
                                placeholder="e.g. Kumar" 
                            />
                            {fieldErrors.lastName && (
                                <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{fieldErrors.lastName}</p>
                            )}
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                        <div className="space-y-2">
                            {/* ✅ NEW: Added * to Email Label */}
                            <label className="text-xs md:text-sm font-bold text-slate-700 ml-1 uppercase tracking-wide">Email Address *</label>
                            <input 
                                required // ✅ NEW: Added required tag here
                                name="email"
                                type="email" 
                                onChange={handleEmailChange}
                                className={`w-full px-4 md:px-5 py-3 md:py-4 rounded-xl bg-slate-50 border-2 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-0 ${fieldErrors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-100 focus:border-teal-500'}`} 
                                placeholder="name@example.com" 
                            />
                            {fieldErrors.email && (
                                <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{fieldErrors.email}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs md:text-sm font-bold text-slate-700 ml-1 uppercase tracking-wide">Phone Number *</label>
                            <input 
                                required
                                name="phone"
                                type="tel" 
                                maxLength={10}
                                onChange={handlePhoneChange}
                                className={`w-full px-4 md:px-5 py-3 md:py-4 rounded-xl bg-slate-50 border-2 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-0 ${fieldErrors.phone ? 'border-red-400 focus:border-red-500' : 'border-slate-100 focus:border-teal-500'}`} 
                                placeholder="e.g. 9876543210" 
                            />
                            {fieldErrors.phone && (
                                <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{fieldErrors.phone}</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2 mb-2">
                        <label className="text-xs md:text-sm font-bold text-slate-700 ml-1 uppercase tracking-wide">Your Query</label>
                        <textarea 
                            name="query"
                            rows={4} 
                            className="w-full px-4 md:px-5 py-3 md:py-4 rounded-xl bg-slate-50 border-2 border-slate-100 focus:border-teal-500 focus:bg-white focus:ring-0 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400 resize-none" 
                            placeholder="Describe your requirements or ask any question..."
                        ></textarea>
                    </div>

                    {/* Status Feedback Messages */}
                    {status === "success" && (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-3 md:p-4 bg-teal-50 text-teal-700 rounded-xl flex items-center gap-2 border border-teal-200 text-sm md:text-base">
                            <CheckCircle className="w-5 h-5 shrink-0" /> Message sent successfully! We will get back to you soon.
                        </motion.div>
                    )}
                    
                    {status === "error" && (
                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-3 md:p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-2 border border-red-200 text-sm md:text-base">
                            <AlertCircle className="w-5 h-5 shrink-0" /> Failed to send message. Please check your connection and try again.
                        </motion.div>
                    )}

                    <motion.button 
                        whileHover={status !== "loading" ? { scale: 1.02 } : {}}
                        whileTap={status !== "loading" ? { scale: 0.98 } : {}}
                        type="submit" 
                        disabled={status === "loading"}
                        className={`w-full py-3 md:py-4 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base md:text-lg mt-auto ${
                            status === "loading"
                                ? "bg-slate-400 text-white cursor-not-allowed shadow-none" 
                                : "bg-teal-600 hover:bg-teal-500 text-white shadow-teal-500/30"
                        }`}
                    >
                        {status === "loading" ? "Sending..." : "Send Message"} 
                        {status !== "loading" && <Send className="w-4 h-4 md:w-5 md:h-5" />}
                    </motion.button>
                </form>
            </motion.div>
        </div>
      </section>

      {/* ==================== GOOGLE MAP SECTION ==================== */}
      <section className="container mx-auto px-4 md:px-6 mb-16 md:mb-24">
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[300px] sm:h-[350px] lg:h-[450px] bg-slate-200 rounded-[2rem] overflow-hidden shadow-xl border border-slate-100"
        >
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.734608756934!2d72.8523035752109!3d19.29388148195449!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b04961555555%3A0x66f7f89b9666060c!2sLaxmi%20Park%2C%20Mira%20Road%20East%2C%20Mira%20Bhayandar%2C%20Maharashtra%20401107!5e0!3m2!1sen!2sin!4v1711290000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover"
            ></iframe>
        </motion.div>
      </section>

    </main>
  );
}