"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Lightbulb, Eye, Brain, Sparkles } from "lucide-react";

const traits = [
  { icon: GraduationCap, title: "BSc Software Engineering", desc: "National Institute of Information & Technology" },
  { icon: Lightbulb, title: "Creative Problem Solver", desc: "Innovative solutions for complex challenges" },
  { icon: Eye, title: "High Observation", desc: "Attention to detail that makes the difference" },
  { icon: Brain, title: "Critical Thinker", desc: "Analytical approach to every project" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span 
            className="inline-block text-sm font-medium tracking-widest text-indigo-400 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            ABOUT ME
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Crafting Digital
            <span className="gradient-text"> Excellence</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-card rounded-3xl p-8 animated-border">
              <div className="relative z-10 bg-black/50 rounded-2xl p-6">
                <Sparkles className="w-10 h-10 text-indigo-400 mb-6" />
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  I&apos;m <span className="text-white font-semibold">Eric Stephen</span>, a Full Stack Developer 
                  with a <span className="text-indigo-400">BSc in Software Engineering</span> from the National 
                  Institute of Information and Technology.
                </p>
                <p className="text-lg text-gray-400 leading-relaxed mb-6">
                  With <span className="text-white">3+ years</span> of hands-on experience, I combine creativity 
                  with high observation and critical thinking to deliver solutions that truly make an impact. 
                  I&apos;m always eager to learn and adapt, bringing the best solutions to every challenge.
                </p>
                <p className="text-lg text-gray-400 leading-relaxed">
                  From <span className="text-purple-400">e-commerce platforms</span> to{" "}
                  <span className="text-pink-400">SaaS applications</span>, from{" "}
                  <span className="text-amber-400">real estate websites</span> to{" "}
                  <span className="text-emerald-400">creative agency sites</span> — I&apos;ve built 
                  diverse projects that showcase my versatility and commitment to excellence.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Traits grid */}
          <div className="grid grid-cols-2 gap-6">
            {traits.map((trait, index) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="glass-card rounded-2xl p-6 card-3d group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 
                  flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <trait.icon className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{trait.title}</h3>
                <p className="text-sm text-gray-500">{trait.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "6+", label: "Projects Delivered" },
            { number: "3+", label: "Years Experience" },
            { number: "100%", label: "Client Satisfaction" },
            { number: "24/7", label: "Problem Solving" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1, type: "spring" }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">{stat.number}</div>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
