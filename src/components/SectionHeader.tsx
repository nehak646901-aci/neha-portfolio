"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  label,
  title,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 md:mb-24 ${align === "center" ? "text-center" : ""}`}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="editorial-subheading text-muted mb-4"
      >
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="editorial-heading text-4xl sm:text-5xl md:text-6xl text-charcoal"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`editorial-divider mt-6 ${
          align === "center" ? "mx-auto" : ""
        } origin-left`}
      />
    </div>
  );
}
