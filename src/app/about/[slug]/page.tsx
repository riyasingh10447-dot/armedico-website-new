"use client";

import React, { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Stethoscope, Award } from "lucide-react"; 
import teamData from "../team.json";

// ==========================================
// 1. CUSTOM IMAGE COMPONENT FOR FALLBACK
// ==========================================
const ProfileImage = ({ src, alt, fallback }: { src: string; alt: string; fallback: string }) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      className="object-cover object-top"
      onError={() => setImgSrc(fallback)} 
    />
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================
export default function TeamMemberProfile({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const cleanSlug = decodeURIComponent(resolvedParams.slug).toLowerCase();

  const allMembers = [...teamData.management, ...teamData.advisory];
  const member = allMembers.find((m) => m.slug.toLowerCase() === cleanSlug);

  const isAdvisory = teamData.advisory.some((m) => m.slug.toLowerCase() === cleanSlug);

  // ✅ बदलाव: अपडेटेड JSON से मेंबर के जेंडर के आधार पर फ़ॉलबैक इमेज निर्धारित करें
  const fallbackImg = member?.gender === "female" ? "/female-placeholder.png" : "/teamplaceholder.jpeg";

  if (!member) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Member Not Found</h1>
        <p className="text-slate-600 mb-2">The profile you are looking for does not exist.</p>
        <Link
         href={isAdvisory ? "/about#advisory" : "/about#management"}
          className="px-6 py-3 mt-4 bg-teal-600 text-white font-medium rounded-full hover:bg-teal-700 transition-colors shadow-sm"
        >
          Return to Team Page
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 md:py-20">
      
      {/* Container settings for perfect left/right balance */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        
        {/* Top Header Area */}
       <div className="mb-10 md:mb-12">
          {/* Link ki jagah 'a' tag use kar rahe hain taaki hash (#) routing Next.js mein smoothly kaam kare */}
          <a
            href={isAdvisory ? "/about#advisory" : "/about#management"}
            className="inline-flex items-center text-slate-500 hover:text-teal-600 font-semibold transition-colors text-[15px] md:text-base group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" /> 
            Back to Team
          </a>
        </div>

        {/* Flexbox gap adjusted for better spacing */}
        <div className="flex flex-col lg:flex-row gap-10 md:gap-14 lg:gap-16 items-center lg:items-start justify-center">
          
         {/* अपडेटेड: बैकग्राउंड और शैडो हटा दिए गए हैं ताकि पारदर्शी (transparent) फोटो अजीब न लगे */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-3xl overflow-hidden shrink-0">
            <ProfileImage 
              src={member.image} 
              alt={member.name} 
              fallback={fallbackImg} 
            />
          </div>

          {/* Member Details */}
          <div className="flex-1 text-center lg:text-left flex flex-col pt-4 lg:pt-8 max-w-4xl">
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
              {member.name}
            </h1>
            
           {/* Roles and Qualifications */}
<div className="text-teal-600 font-medium flex flex-col items-center lg:items-start gap-4">
  {Array.isArray(member.role) ? (
    member.role.map((r, i) => (
      i === 0 ? (
        // PILL BADGE
        <div key={i} className="inline-flex items-center px-6 py-3 rounded-full bg-teal-50 border border-teal-100 text-teal-700 font-bold text-sm md:text-[17px] mb-2 shadow-sm">
            {/* ✅ Sirf "Dr." se shuru hone waale names ke liye Stethoscope icon dikhayega */}
            {member.name.startsWith("Dr.") && (
              <Stethoscope className="w-6 h-6 mr-3" />
            )}
            {r}
        </div>
      ) : (
        // NORMAL TEXT
        <span key={i} className="block text-slate-600 font-semibold leading-relaxed text-[16px] md:text-[17px] w-full">
          {r}
        </span>
      )
    ))
  ) : (
    <div className="inline-flex items-center px-6 py-3 rounded-full bg-teal-50 border border-teal-100 text-teal-700 font-bold text-sm md:text-[17px] mb-2 shadow-sm">
        {member.name.startsWith("Dr.") && (
          <Stethoscope className="w-6 h-6 mr-3" />
        )}
        {member.role}
    </div>
  )}
</div>

           {/* ✅ NAYA ADD KIYA GAYA BIO SECTION */}
            {member.bio && (
              <div className="mt-6 text-slate-600 text-[16px] md:text-[17px] leading-relaxed whitespace-pre-wrap text-left">
                {member.bio}
              </div>
            )}

          </div>
        </div>

      </div>
    </main>
  );
}