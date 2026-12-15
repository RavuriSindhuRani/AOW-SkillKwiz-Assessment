"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left side staggered animated images - all images clearly visible */}
          <div className="relative w-full md:w-1/3 h-[380px] md:h-[440px]">
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -6 }}
              whileInView={{ opacity: 1, x: 0, rotate: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="absolute top-0 left-0 w-[68%] h-[68%] hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 z-10 animate-float"
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl border-2 border-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="absolute bottom-0 right-0 w-[68%] h-[68%] hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 animate-float-delay-1"
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl border-2 border-white"
              />
            </motion.div>
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/3 text-center my-4 md:my-0 z-20"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side staggered animated images - all images clearly visible */}
          <div className="relative w-full md:w-1/3 h-[380px] md:h-[440px]">
            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 6 }}
              whileInView={{ opacity: 1, x: 0, rotate: 4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="absolute top-0 right-0 w-[68%] h-[68%] hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 z-10 animate-float-delay-2"
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl border-2 border-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="absolute bottom-0 left-0 w-[68%] h-[68%] hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-300 animate-float"
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl border-2 border-white"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
