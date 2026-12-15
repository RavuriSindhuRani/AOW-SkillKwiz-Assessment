"use client";

import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top 4-slide hero banner, padded below fixed header so images never intersect the header */}
      <div className="pt-20 md:pt-[76px]">
        <div className="w-full h-[520px] md:h-[calc(100vh-76px)] min-h-[480px] max-h-[760px] overflow-hidden">
          <LetterCarousel />
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="bg-white relative">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
