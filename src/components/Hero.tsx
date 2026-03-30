"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Abstract background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-stone/30 blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
        <motion.div
          style={{ y }}
          className="absolute top-20 right-20 w-[1px] h-40 bg-stone/60"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-40 left-[15%] w-20 h-[1px] bg-stone/60"
        />
      </div>

      <motion.div
        style={{ opacity }}
        className="max-w-[1400px] mx-auto px-6 md:px-12 w-full pt-32 pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Column */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="editorial-subheading text-muted mb-8"
            >
              Software Engineer &mdash; Full Stack Developer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-charcoal"
            >
              Neha
              <br />
              <span className="text-accent">Kulkarni</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-divider mt-10 mb-8 origin-left"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="editorial-body text-muted max-w-xl text-lg"
            >
              Crafting scalable, elegant digital experiences at the intersection
              of engineering precision and design sensibility.
            </motion.p>
          </div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <a
              href="/resume.pdf"
              download="Neha_Kulkarni_Resume.pdf"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-charcoal text-cream editorial-subheading tracking-widest overflow-hidden transition-all duration-500 hover:bg-accent border border-charcoal hover:border-accent"
            >
              <span className="relative">Download Resume</span>
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center gap-3 text-charcoal editorial-subheading hover:text-accent transition-colors duration-300"
            >
              <span>View Selected Work</span>
              <span className="inline-block w-8 h-[1px] bg-current group-hover:w-12 transition-all duration-300" />
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="editorial-subheading text-muted text-[10px]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-8 bg-muted/40"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
