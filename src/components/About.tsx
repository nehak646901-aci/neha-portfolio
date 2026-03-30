"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="py-32 md:py-44">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader label="01 / Profile" title="About" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] bg-stone/30 relative overflow-hidden">
              {/* Replace /images/portrait.jpg with your photo */}
              <img
                src="/images/portrait.jpeg"
                alt="Neha Kulkarni"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Decorative corner */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-accent/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-accent/30" />
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="editorial-body text-charcoal text-lg md:text-xl leading-relaxed mb-8">
              I&apos;m a full-stack software engineer who believes that great technology
              should feel invisible &mdash; seamless, intuitive, and beautifully
              crafted beneath the surface.
            </p>

            <p className="editorial-body text-muted text-base leading-relaxed mb-8">
              With a foundation in computer science and hands-on experience spanning
              frontend interfaces to backend architectures, I specialize in building
              applications that are as elegant in their code as they are in their
              user experience. My work lives at the intersection of React, Next.js,
              Python, and cloud-native technologies.
            </p>

            <p className="editorial-body text-muted text-base leading-relaxed mb-12">
              Beyond the code, I&apos;m deeply curious about AI&apos;s potential to reshape
              how we build software &mdash; from intelligent interfaces to smarter
              development workflows. Every project I take on is an opportunity to
              merge engineering precision with thoughtful design.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {[
                { number: "2+", label: "Years Experience" },
                { number: "5+", label: "Projects Delivered" },
                { number: "5+", label: "Technologies" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl md:text-4xl text-charcoal mb-1">
                    {stat.number}
                  </p>
                  <p className="editorial-subheading text-muted text-[10px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
