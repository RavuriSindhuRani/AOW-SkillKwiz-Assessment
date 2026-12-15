"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const valueProps = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "md:-rotate-3",
    delay: 0,
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    tiltClass: "md:rotate-0 md:-translate-y-2",
    delay: 0.12,
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    tiltClass: "md:rotate-3",
    delay: 0.24,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden">
      {/* Main container with blue background */}
      <div className="absolute inset-0 flex">
        <div className="w-full relative">
          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-[45%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background with globe */}
          <div className="absolute bottom-0 left-0 right-0 h-[45%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation on bottom background */}
            <div className="absolute inset-0 flex justify-center items-center opacity-60">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="w-full max-w-2xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Responsive 3-column card grid so all text & GIFs are fully visible without clipping */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch mb-16">
          {valueProps.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: item.delay }}
              className={`bg-white rounded-xl p-6 text-black flex flex-col items-center shadow-xl ${item.tiltClass} hover:rotate-0 hover:-translate-y-2 transition-all duration-300`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-inner">
                  <img
                    src={item.gif}
                    alt={item.title}
                    className="w-16 h-16 object-cover"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                {item.title}
              </h3>
              <p className="text-gray-700 text-center text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
