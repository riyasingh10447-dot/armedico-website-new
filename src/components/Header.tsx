"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight, User, ChevronDown, Sparkles, Activity, BarChart3 } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // Mobile dropdown toggle
  const [isServicesOpen, setIsServicesOpen] = useState(false); // Desktop dropdown toggle
  const pathname = usePathname();

  const LOGIN_URL = "https://dashboard.armedico.com";
  const SIGNUP_URL = "https://dashboard.armedico.com/signup";

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  // Fix screen resize bug
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  // Added "Services" here to keep it separate from "Features"
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    
  ];

  // Features Categories (Mega Menu content)
  const serviceCategories = [
    {
      title: "Clinical & Admin",
      icon: <Activity className="w-4 h-4 text-teal-600"/>,
      items: [
        { name: "Smart Prescription", href: "/features/prescription" },
        { name: "Patient Records", href: "/features/patient-records" },
        { name: "Admin Dashboard", href: "/features/admin-dashboard" },
        { name: "Patient Portal", href: "/features/patient-portal" },
      ]
    },
    {
      title: "Future Tech",
      icon: <Sparkles className="w-4 h-4 text-purple-600"/>,
      items: [
        { name: "Offline Mode & AI", href: "/features/offline-ai" },
        { name: "Global SaaS Export", href: "/features/global-saas" },
      ]
    },
    {
      title: "Growth & Business",
      icon: <BarChart3 className="w-4 h-4 text-blue-600"/>,
      items: [
        { name: "Analytics & Reports", href: "/features/analytics" },
      ]
    }
  ];

  return (
    <header className="w-full bg-slate-50 border-b border-gray-200 sticky top-0 z-[100] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
          <div className="flex-shrink-0 relative z-50">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="ARmedico"
                width={180}
                height={60}
                className="h-12 w-auto md:h-16 lg:h-20 object-contain"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Standard Links (Home, About, Services) */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors ${pathname === link.href ? "text-teal-600 font-bold" : "text-gray-600 hover:text-teal-600"}`}
              >
                {link.name}
              </Link>
            ))}

            {/* Features Mega Menu */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)} 
                aria-expanded={isServicesOpen}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${pathname.startsWith('/features') ? "text-teal-600 font-bold" : "text-gray-600 hover:text-teal-600"}`}
              >
                Features
                <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
              </button>

              {isServicesOpen && (
                <div className="absolute top-full -left-16 pt-4 w-[600px] animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white border border-gray-100 shadow-2xl rounded-xl p-6 grid grid-cols-3 gap-6">
                    {serviceCategories.map((category, idx) => (
                      <div key={idx} className="space-y-3">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 flex items-center gap-2">
                          {category.icon} {category.title}
                        </h4>
                        <div className="space-y-1">
                          {category.items.map((item) => (
                            <Link 
                                key={item.name} 
                                href={item.href} 
                                onClick={() => setIsServicesOpen(false)}
                                className="block px-2 py-1.5 text-sm text-gray-700 hover:text-teal-600 hover:bg-teal-50/50 rounded-md transition-all font-medium"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/contact" className={`text-sm font-medium transition-colors ${pathname === "/contact" ? "text-teal-600 font-bold" : "text-gray-600 hover:text-teal-600"}`}>
              Contact
              
            </Link>
            <Link href="/blog" className={`text-sm font-medium transition-colors ${pathname === "/blog" ? "text-teal-600 font-bold" : "text-gray-600 hover:text-teal-600"}`}>
             Blog
              
            </Link>
            <Link href="/news" className={`text-sm font-medium transition-colors ${pathname === "/news" ? "text-teal-600 font-bold" : "text-gray-600 hover:text-teal-600"}`}>
            News
              
            </Link>
          </nav>

          {/* Auth & Mobile Toggle */}
          <div className="flex items-center justify-end gap-4 relative z-50">
            <div className="hidden lg:flex items-center gap-4">
              <a href={LOGIN_URL} className="text-sm font-semibold text-gray-700 hover:text-teal-600 transition-colors flex items-center gap-2">
                <User className="w-4 h-4" /> Log in
              </a>
              <a href={SIGNUP_URL} className="bg-teal-600 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg hover:bg-teal-700 transition-all">
                Get Started
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- Mobile Side Drawer --- */}
      <div 
        className={`fixed inset-0 bg-black/50 transition-opacity lg:hidden z-40 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} 
        onClick={() => setIsMobileMenuOpen(false)} 
        aria-hidden="true"
      />
      
      <div className={`fixed top-0 right-0 h-full w-[90%] max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden z-50 flex flex-col ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        {/* Header - Fixed inside drawer */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <Image src="/logo.png" alt="Logo" width={120} height={40} className="h-9 w-auto" />
            <button 
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close Mobile Menu"
                className="p-1.5 bg-gray-100 rounded-full"
            >
                <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-2">
            
            {/* Standard Links (Home, About, Services) */}
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`block text-lg font-semibold p-3.5 rounded-xl transition-colors ${pathname === link.href ? "text-teal-600 bg-teal-50" : "text-gray-800 active:bg-gray-50"}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            {/* Collapsible Mobile Features Section */}
            <div>
              <button 
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-expanded={mobileServicesOpen}
                className={`w-full flex items-center justify-between text-lg font-semibold p-3.5 rounded-xl ${mobileServicesOpen ? "text-teal-600 bg-teal-50/50" : "text-gray-800"}`}
              >
                Features
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 space-y-6 mt-4 mb-3 animate-in slide-in-from-top-2 duration-150">
                  {serviceCategories.map((category, idx) => (
                    <div key={idx}>
                      <p className="text-[13px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        {category.icon} {category.title}
                      </p>
                      <div className="grid grid-cols-1 gap-1 border-l-2 border-gray-100 ml-2 pl-4">
                        {category.items.map((item) => (
                          <Link 
                            key={item.name} 
                            href={item.href} 
                            className="block py-3 text-[15px] text-gray-600 active:text-teal-600 font-medium transition-colors hover:bg-gray-50 rounded-r-lg"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link href="/contact" className={`block text-lg font-semibold p-3.5 rounded-xl ${pathname === "/contact" ? "text-teal-600 bg-teal-50" : "text-gray-800 active:bg-gray-50"}`} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-6 pb-4 mt-4 border-t border-gray-100">
                <a href={LOGIN_URL} className="flex items-center justify-center w-full py-3 text-sm text-gray-700 font-bold border border-gray-200 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors">
                  <User className="w-4 h-4 mr-1.5" /> Log in
                </a>
                <a href={SIGNUP_URL} className="flex items-center justify-center w-full py-3 text-sm bg-teal-600 text-white font-bold rounded-xl shadow-md hover:bg-teal-700 active:bg-teal-800 transition-all gap-1">
                  Get Started <ChevronRight className="w-4 h-4" />
                </a>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;