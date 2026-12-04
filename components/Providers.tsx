"use client";
import { MotionConfig } from "framer-motion";

/** Honors the visitor's prefers-reduced-motion setting site-wide (disables transform animations). */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
