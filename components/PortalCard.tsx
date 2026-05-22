"use client";

import { motion } from "framer-motion";

interface PortalCardProps {
  rotation: number;
  animationDelay?: number;
}

export default function PortalCard({ rotation, animationDelay = 0 }: PortalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay: animationDelay },
        scale: { duration: 0.5, delay: animationDelay },
        y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
      }}
      whileHover={{
        scale: 1.06,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        transition: { duration: 0.2 },
      }}
      style={{ rotate: rotation }}
      className="bg-[#dce2f5] dark:bg-[#2a2f4a] rounded-2xl px-4 py-3 shadow-lg cursor-pointer w-[210px]"
    >
      <div className="flex items-start gap-3">
        {/* Left accent bar */}
        <div className="w-1 rounded-full bg-[#e07b39] self-stretch min-h-[50px]" />

        {/* Avatar — illustrated face matching reference */}
        <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden shadow-md">
          <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background circle */}
            <circle cx="40" cy="40" r="40" fill="#c8976a" />

            {/* Neck */}
            <rect x="29" y="50" width="22" height="16" rx="4" fill="#a06840" />

            {/* Shoulders / shirt */}
            <ellipse cx="40" cy="80" rx="28" ry="18" fill="#2b2d42" />

            {/* Head */}
            <ellipse cx="40" cy="34" rx="17" ry="19" fill="#c8976a" />

            {/* Hair — short dark natural hair */}
            <path d="M23 30 Q23 12 40 11 Q57 12 57 30 Q54 18 40 18 Q26 18 23 30Z" fill="#1a1008" />
            {/* Hair fade sides */}
            <path d="M23 30 Q21 22 24 17 Q23 24 25 28Z" fill="#1a1008" />
            <path d="M57 30 Q59 22 56 17 Q57 24 55 28Z" fill="#1a1008" />

            {/* Ears */}
            <ellipse cx="23" cy="35" rx="3.5" ry="4.5" fill="#b07848" />
            <ellipse cx="57" cy="35" rx="3.5" ry="4.5" fill="#b07848" />

            {/* Eyes */}
            <ellipse cx="33" cy="34" rx="4" ry="4.5" fill="white" />
            <ellipse cx="47" cy="34" rx="4" ry="4.5" fill="white" />
            <circle cx="34" cy="35" r="2.5" fill="#1a1008" />
            <circle cx="48" cy="35" r="2.5" fill="#1a1008" />
            <circle cx="35" cy="34" r="1" fill="white" />
            <circle cx="49" cy="34" r="1" fill="white" />

            {/* Eyebrows */}
            <path d="M29 29 Q33 27 37 29" stroke="#1a1008" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M43 29 Q47 27 51 29" stroke="#1a1008" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Nose */}
            <path d="M40 37 Q38 42 36 43 Q40 45 44 43 Q42 42 40 37Z" fill="#a06030" />

            {/* Mouth — slight smile */}
            <path d="M34 48 Q40 53 46 48" stroke="#8b4020" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M34 48 Q40 51 46 48" fill="#c06040" />

            {/* Beard / stubble shadow */}
            <ellipse cx="40" cy="48" rx="10" ry="5" fill="#a06030" opacity="0.3" />
          </svg>
        </div>

        {/* Text */}
        <div className="min-w-0">
          <p className="font-semibold text-[12px] text-[#3b3f5c] dark:text-[#c5cae9] leading-tight">
            John Doe – Portal
          </p>
          <p className="text-[11px] text-[#6b7080] dark:text-[#8a8fa8] mt-1 leading-snug">
            Hey! Could you please review a document for me?
          </p>
          <p className="text-[10px] text-[#9ba0b8] dark:text-[#6b7080] mt-1.5 underline decoration-dotted">
            MAT-9230 · 2 h ago
          </p>
        </div>
      </div>
    </motion.div>
  );
}
