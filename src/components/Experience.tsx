"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    period: "2025 — Present",
    role: "Junior Web Developer",
    company: "ACI Infotech",
    location: "Hyderabad, India",
    description:
      "Architecting and delivering responsive web applications with modern JavaScript frameworks. Leading frontend development initiatives that improved user engagement metrics and streamlined deployment pipelines through CI/CD integration.",
    highlights: [
      "Built scalable React applications serving production users",
      "Implemented RESTful APIs and optimized database queries",
      "Collaborated cross-functionally with design and product teams",
    ],
  },
  {
    period: "Sept 2024 — Dec 2025",
    role: "Development Trainee",
    company: "Hindustan Aeronautics Limited (HAL)",
    location: "Bangalore, India",
    description:
      "Contributed to internal software tools within one of India's premier aerospace organizations. Gained exposure to enterprise-grade development practices, security-conscious coding, and large-scale system architecture.",
    highlights: [
      "Developed internal tools improving operational efficiency",
      "Worked within secure, regulated development environments",
      "Gained expertise in full software development lifecycle",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 md:py-44 bg-charcoal text-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader label="02 / Career" title="Experience" />

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 py-16 border-b border-white/10 last:border-b-0"
            >
              {/* Left: Meta */}
              <div className="lg:col-span-4">
                <p className="editorial-subheading text-accent-light mb-3">
                  {exp.period}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl mb-2">{exp.role}</h3>
                <p className="text-white/50 text-sm">{exp.company}</p>
                <p className="text-white/30 text-xs mt-1">{exp.location}</p>
              </div>

              {/* Right: Content */}
              <div className="lg:col-span-8">
                <p className="editorial-body text-white/70 text-base mb-8">
                  {exp.description}
                </p>
                <ul className="space-y-3">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 text-white/50 text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
