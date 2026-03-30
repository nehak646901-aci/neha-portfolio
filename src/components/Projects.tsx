"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const projects = [
  {
    number: "01",
    title: "Deepfake Detection System",
    subtitle: "Machine Learning & Computer Vision",
    description:
      "An intelligent detection system that leverages deep learning algorithms to identify manipulated media content. Built with a focus on accuracy and real-time processing, this project explores the critical intersection of AI ethics and technological safeguards in an era of synthetic media.",
    tech: ["Python", "TensorFlow", "OpenCV", "CNN", "Flask", "ML Models"],
    category: "AI / ML",
    image: "/images/project-deepfake.png",
    size: "large",
  },
  {
    number: "02",
    title: "Blood Bank Management System",
    subtitle: "Full-Stack Web Application",
    description:
      "A comprehensive platform streamlining blood donation workflows — from donor registration to inventory management and urgent request matching. Designed with empathy-driven UX to make a life-saving process more accessible and efficient.",
    tech: ["React", "Node.js", "MongoDB", "Express", "REST API"],
    category: "Web Application",
    image: "/images/project-bloodbank.png",
    size: "large",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 md:py-44">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader label="03 / Selected Work" title="Projects" />

        <div className="space-y-32">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Image placeholder */}
              <div
                className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="group relative aspect-[4/3] bg-stone/20 overflow-hidden cursor-pointer">
                  {/* Project image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-charcoal/10 to-transparent" />

                  {/* Project number */}
                  <span className="absolute top-8 left-8 font-serif text-7xl md:text-8xl text-white/10">
                    {project.number}
                  </span>

                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-700" />

                  {/* Corner decorations */}
                  <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-white/20 group-hover:border-accent/40 transition-colors duration-500" />
                </div>
              </div>

              {/* Content */}
              <div
                className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <p className="editorial-subheading text-accent mb-4">
                  {project.category}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-charcoal mb-3 leading-tight">
                  {project.title}
                </h3>
                <p className="text-muted text-sm mb-6">{project.subtitle}</p>
                <p className="editorial-body text-muted text-base mb-8">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-1.5 border border-stone text-xs text-muted editorial-subheading tracking-wider"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
