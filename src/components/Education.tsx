"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const education = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Proudhadevaraya Institute of Technology, Visvesvaraya Technological University",
    period: "2020 — 2024",
    detail: "Focused on software engineering, data structures, machine learning, and networking",
  },
];

const certifications = [
  "MERN Stack Training",
  "Java Full Stack",
  "Machine Learning in Python",
  "Gradiva Publication Certificate",
  "State Level Project Competition — 2024",
];

export default function Education() {
  return (
    <section className="py-32 md:py-44">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader label="05 / Foundation" title="Education" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="editorial-subheading text-accent mb-8 tracking-[0.2em]">
              Academic
            </p>
            {education.map((edu) => (
              <div key={edu.degree} className="mb-8">
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-2 leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-muted text-sm mb-1">{edu.institution}</p>
                <p className="editorial-subheading text-muted/60 text-[10px] mb-4">
                  {edu.period}
                </p>
                <p className="editorial-body text-muted text-sm">{edu.detail}</p>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="editorial-subheading text-accent mb-8 tracking-[0.2em]">
              Certifications
            </p>
            <ul className="space-y-6">
              {certifications.map((cert, i) => (
                <li
                  key={cert}
                  className="flex items-start gap-6 pb-6 border-b border-stone/40 last:border-b-0"
                >
                  <span className="font-serif text-2xl text-stone shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-charcoal font-light text-base pt-1">
                    {cert}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
