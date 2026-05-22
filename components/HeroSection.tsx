"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Gavel,
  CheckSquare,
  FileText,
} from "lucide-react";
import FloatingCard from "./FloatingCard";
import PortalCard from "./PortalCard";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const textVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--bg)] transition-colors duration-300">
      {/* ── Background decorative pill shapes (matching reference image) ── */}

      {/* TOP-RIGHT: 3 stacked elongated pills */}
      <div className="absolute top-[18px] right-[-60px] w-[320px] h-[44px] rounded-full bg-[#d8dff0] dark:bg-[#1e2238] opacity-70 rotate-[-8deg]" />
      <div className="absolute top-[72px] right-[-30px] w-[260px] h-[38px] rounded-full bg-[#d0d8ee] dark:bg-[#1a1e32] opacity-55 rotate-[-8deg]" />
      <div className="absolute top-[122px] right-[10px] w-[200px] h-[32px] rounded-full bg-[#c8d2ea] dark:bg-[#161928] opacity-40 rotate-[-8deg]" />

      {/* BOTTOM-LEFT: 3 stacked elongated pills */}
      <div className="absolute bottom-[40px] left-[-70px] w-[300px] h-[44px] rounded-full bg-[#d8dff0] dark:bg-[#1e2238] opacity-70 rotate-[-8deg]" />
      <div className="absolute bottom-[88px] left-[-40px] w-[240px] h-[38px] rounded-full bg-[#d0d8ee] dark:bg-[#1a1e32] opacity-55 rotate-[-8deg]" />
      <div className="absolute bottom-[132px] left-[-10px] w-[180px] h-[32px] rounded-full bg-[#c8d2ea] dark:bg-[#161928] opacity-40 rotate-[-8deg]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.h1
              variants={textVariant}
              className="text-4xl md:text-5xl lg:text-[54px] leading-[1.15] font-medium text-[var(--text-primary)] mb-6"
            >
              A single platform to{" "}
              <strong className="font-extrabold">manage</strong> every part of
              your <strong className="font-extrabold">legal work</strong>
            </motion.h1>

            <motion.p
              variants={textVariant}
              className="text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-md"
            >
              Track matters, coordinate schedules, manage clients, centralize
              documents, and handle communication – all in one system.
            </motion.p>
          </motion.div>

          {/* ── RIGHT: Floating Pills ── */}
          <div className="relative h-[380px] md:h-[420px] hidden sm:block">

            {/* Billing – top right */}
            <div className="absolute top-[0px] right-[60px]">
              <FloatingCard
                color="blue"
                rotation={-6}
                icon={CreditCard}
                label="Billing"
                animationDelay={0.2}
                floatVariant={1}
              />
            </div>

            {/* Matters – mid left */}
            <div className="absolute top-[130px] left-[0px]">
              <FloatingCard
                color="orange"
                rotation={-8}
                icon={Gavel}
                label="Matters"
                animationDelay={0.35}
                floatVariant={3}
              />
            </div>

            {/* John Doe Portal card – mid center */}
            <div className="absolute top-[120px] left-[180px]">
              <PortalCard rotation={3} animationDelay={0.5} />
            </div>

            {/* Tasks – bottom center-left */}
            <div className="absolute bottom-[60px] left-[40px]">
              <FloatingCard
                color="dark"
                rotation={-4}
                icon={CheckSquare}
                label="Tasks"
                animationDelay={0.6}
                floatVariant={2}
              />
            </div>

            {/* Documents – bottom right */}
            <div className="absolute bottom-[40px] right-[20px]">
              <FloatingCard
                color="dark"
                rotation={6}
                icon={FileText}
                label="Documents"
                animationDelay={0.75}
                floatVariant={1}
              />
            </div>
          </div>

          {/* Mobile: simple pill grid */}
          <div className="sm:hidden flex flex-wrap gap-3 justify-center">
            <FloatingCard color="blue" rotation={0} icon={CreditCard} label="Billing" animationDelay={0.2} />
            <FloatingCard color="orange" rotation={0} icon={Gavel} label="Matters" animationDelay={0.3} />
            <FloatingCard color="dark" rotation={0} icon={CheckSquare} label="Tasks" animationDelay={0.4} />
            <FloatingCard color="dark" rotation={0} icon={FileText} label="Documents" animationDelay={0.5} />
          </div>
        </div>
      </div>
    </section>
  );
}
