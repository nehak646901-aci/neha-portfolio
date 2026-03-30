"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 md:py-44 bg-charcoal text-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="editorial-subheading text-accent-light mb-6"
          >
            06 / Get in Touch
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="editorial-heading text-4xl sm:text-5xl md:text-7xl mb-8"
          >
            Let&apos;s Create
            <br />
            <span className="text-accent-light">Together</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="editorial-divider mx-auto mb-10 origin-center"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="editorial-body text-white/50 text-base mb-14 max-w-lg mx-auto"
          >
            I&apos;m always open to discussing new opportunities, creative ideas,
            or ways to bring your vision to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <a
              href="mailto:nehaindu1969@gmail.com"
              className="group flex items-center gap-4 text-cream hover:text-accent-light transition-colors duration-300"
            >
              <span className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-accent-light transition-colors duration-300">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <span className="editorial-subheading tracking-wider">
                nehaindu1969@gmail.com
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/neha-kulkarni-905234220"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 text-cream hover:text-accent-light transition-colors duration-300"
            >
              <span className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-accent-light transition-colors duration-300">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </span>
              <span className="editorial-subheading tracking-wider">LinkedIn</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
