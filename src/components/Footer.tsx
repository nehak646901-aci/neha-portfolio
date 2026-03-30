"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-12 bg-charcoal border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="font-serif text-lg text-cream/40">Neha Kulkarni</p>
          <p className="text-white/20 text-xs tracking-wider font-light">
            &copy; {new Date().getFullYear()} &mdash; Designed with intention
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
