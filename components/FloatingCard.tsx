"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

type CardColor = "blue" | "orange" | "dark" | "light";

interface FloatingCardProps {
  color: CardColor;
  rotation: number;
  icon: LucideIcon;
  label: string;
  animationDelay?: number;
  floatVariant?: 1 | 2 | 3;
}

const colorMap: Record<CardColor, string> = {
  blue: "bg-[#3b5bdb] text-white",
  orange: "bg-[#e07b39] text-white",
  dark: "bg-[#2b2d42] text-white",
  light: "bg-[#c5cae9] text-[#3b3f5c]",
};

const floatVariants = {
  1: {
    animate: {
      y: [0, -12, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    },
  },
  2: {
    animate: {
      y: [0, -8, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
    },
  },
  3: {
    animate: {
      y: [0, -14, 0],
      transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 },
    },
  },
};

export default function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
  animationDelay = 0,
  floatVariant = 1,
}: FloatingCardProps) {
  const floatAnim = floatVariants[floatVariant];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: floatAnim.animate.y,
      }}
      transition={{
        opacity: { duration: 0.5, delay: animationDelay },
        scale: { duration: 0.5, delay: animationDelay },
        y: floatAnim.animate.transition,
      }}
      whileHover={{
        scale: 1.08,
        boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
        transition: { duration: 0.2 },
      }}
      style={{ rotate: rotation }}
      className={`
        inline-flex items-center gap-3 px-5 py-3.5 rounded-full cursor-pointer
        shadow-lg select-none
        ${colorMap[color]}
      `}
    >
      <Icon size={20} strokeWidth={2} />
      <span className="font-semibold text-[15px] tracking-wide">{label}</span>
    </motion.div>
  );
}
