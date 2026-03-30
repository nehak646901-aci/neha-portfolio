"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Python", "Node.js", "Express", "REST APIs", "MongoDB", "SQL", "Flask"],
  },
  {
    title: "Tools & Cloud",
    skills: ["Git", "GitHub", "Docker", "AWS", "Vercel", "VS Code", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 md:py-44 bg-warm">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader label="04 / Expertise" title="Skills" align="center" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.15 }}
              className="text-center"
            >
              <h3 className="editorial-subheading text-accent mb-10 tracking-[0.2em]">
                {category.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: catIdx * 0.1 + skillIdx * 0.05,
                    }}
                    whileHover={{
                      y: -2,
                      borderColor: "var(--color-accent)",
                      color: "var(--color-accent)",
                    }}
                    className="px-5 py-2.5 border border-stone bg-cream text-charcoal text-sm font-light tracking-wide cursor-default transition-colors duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
