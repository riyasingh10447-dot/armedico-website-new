"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react"; // Removed ChevronRight

const Footer = () => {
  const allFeatures = [
    { name: "Smart Prescription", href: "/features/prescription" },
    { name: "Patient Records", href: "/features/patient-records" },
    { name: "Admin Dashboard", href: "/features/admin-dashboard" },
    { name: "Patient Portal", href: "/features/patient-portal" },
    { name: "Global SaaS Export", href: "/features/global-saas" },
  ];

  return (
    <footer className="bg-slate-50 py-12 md:py-16 border-t border-slate-200 font-sans pl-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* === GRID SECTION === */}
        {/* Changed grid to 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

          {/* Column 1: Logo & Desc (Takes full width on mobile, 1 column on desktop) */}
          <div className="flex flex-col gap-4 md:gap-5 col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block w-fit">
              <Image
                src="/logo.png"
                alt="ARmedico Logo"
                width={200}
                height={80}
                className="h-14 md:h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Transforming healthcare with smart technology. A unified ecosystem for hospitals, clinics, and patients.
            </p>
          </div>

          {/* Column 2: Quick Links (Takes 1 column on mobile -> side-by-side with Features) */}
          <div className="flex flex-col gap-4 md:gap-6 col-span-1">
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3 md:gap-4 text-sm">
              {[
                { name: "About Us", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Offline Mode & AI", href: "/features/offline-ai" },
                { name: "Analytics & Reports", href: "/features/analytics" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-teal-600 transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Features (Takes 1 column on mobile -> side-by-side with Quick Links) */}
          <div className="flex flex-col gap-4 md:gap-6 col-span-1">
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              Features
            </h3>
            <ul className="flex flex-col gap-3 md:gap-4 text-sm">
              {allFeatures.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-600 hover:text-teal-600 transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch (Takes full width on mobile, 1 column on desktop) */}
          <div className="flex flex-col gap-4 md:gap-6 col-span-2 lg:col-span-1 mt-4 lg:mt-0">
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-4 md:gap-5 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Laxmi Park, Kankiya,<br />
                  Mira Road(E) Mumbai-401107
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-600 flex-shrink-0" />
                <a
                  href="mailto:armedico.official@gmail.com"
                  className="hover:text-teal-600 transition-colors break-all sm:break-normal"
                >
                  armedico.official@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-600 flex-shrink-0" />
                <a
                  href="tel:+919234041819"
                  className="hover:text-teal-600 transition-colors"
                >
                  +91 92340 41819
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* === BOTTOM BAR === */}
        <div className="border-t border-slate-200 mt-12 md:mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-sm text-slate-500 text-center pr-10 md:text-left">
            © {new Date().getFullYear()} ARmedico. All rights reserved.
          </p>

          <div className="flex gap-6 md:gap-10 text-sm text-slate-500 pr-8">
            <Link href="/privacy" className="hover:text-teal-600 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-teal-600 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;