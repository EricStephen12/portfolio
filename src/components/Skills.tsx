"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    color: "from-blue-500 to-cyan-500",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5/CSS3"],
  },
  {
    title: "Styling",
    color: "from-purple-500 to-pink-500",
    skills: ["Tailwind CSS", "SCSS", "Framer Motion", "GSAP", "Responsive Design"],
  },
  {
    title: "Backend",
    color: "from-emerald-500 to-teal-500",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs", "GraphQL"],
  },
  {
    title: "Tools",
    color: "from-amber-500 to-orange-500",
    skills: ["Git", "Figma", "Vercel", "VS Code", "Postman"],
  },
];

const marqueeSkills = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "MongoDB",
  "Tailwind CSS", "Framer Motion", "Three.js", "GraphQL", "REST APIs",
  "Git", "Figma", "Vercel", "GSAP", "Redux", "PostgreSQL", "Docker"
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium tracking-widest text-indigo-400 mb-4 block">
            EXPERTISE
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Skills &
            <span className="gradient-text"> Technologies</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Constantly evolving with the latest technologies to deliver cutting-edge solutions.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + catIndex * 0.1 }}
              className="glass-card rounded-2xl p-6 card-3d"
            >
              <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${category.color} mb-4`}>
                <span className="text-sm font-semibold text-white">{category.title}</span>
              </div>
              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + catIndex * 0.1 + skillIndex * 0.05 }}
                    className="flex items-center gap-3 text-gray-400"
                  >
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Infinite Marquee */}
        <div className="relative overflow-hidden py-8">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
          
          <motion.div
            className="flex gap-8 whitespace-nowrap"
            animate={{ x: [0, -1920] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="text-4xl md:text-6xl font-bold text-white/5 hover:text-white/20 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
