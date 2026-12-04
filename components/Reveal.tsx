"use client";
import { motion } from "framer-motion";

/** Fade-up entrance when scrolled into view (opacity + transform only). */
export default function Reveal({
  children, delay = 0, className = "", as = "div",
}: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "article" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </M>
  );
}
