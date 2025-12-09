"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "ConvertFlow Clone",
    description: "A powerful SaaS marketing platform with lead capture forms, popups, and conversion optimization tools.",
    image: "/projects/convertflow.jpg",
    tags: ["React", "Next.js", "Tailwind", "SaaS"],
    liveUrl: "https://convertflowcom.vercel.app/",
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
    number: "01",
  },

  {
    title: "Interior Design Studio",
    description: "Elegant interior design showcase with stunning visuals and immersive browsing experience.",
    image: "/projects/interior.jpg",
    tags: ["Next.js", "Framer Motion", "GSAP"],
    liveUrl: "https://interior-black.vercel.app/",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    number: "02",
  },
  {
    title: "Studio Metavuz",
    description: "Creative agency website featuring cutting-edge design and interactive 3D experiences.",
    image: "/projects/metavuz.jpg",
    tags: ["React", "Three.js", "WebGL", "Creative"],
    liveUrl: "https://www.studiometavuz.com/",
    gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
    number: "03",
  },
  {
    title: "Kiddies Arcade",
    description: "Vibrant e-commerce platform for children's products with playful design and smooth checkout.",
    image: "/projects/kiddies.jpg",
    tags: ["E-commerce", "React", "Stripe"],
    liveUrl: "https://kiddies-arcade-uwxc.vercel.app/",
    gradient: "from-pink-500 via-rose-500 to-red-400",
    number: "04",
  },
  {
    title: "Onyi Best Properties",
    description: "Professional real estate platform with advanced search, filtering, and property listings.",
    image: "/projects/onyibest.jpg",
    tags: ["Real Estate", "Next.js", "Maps API"],
    liveUrl: "https://www.onyibestproperties.com.ng/",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    number: "05",
  },
  {
    title: "Eracisse Beauty Store",
    description: "Sophisticated beauty e-commerce with elegant displays and secure payment processing.",
    image: "/projects/eracisse.jpg",
    tags: ["E-commerce", "Shopify", "Custom Theme"],
    liveUrl: "https://www.eracissebeauty.store/",
    gradient: "from-rose-500 via-pink-500 to-purple-500",
    number: "06",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium tracking-widest text-indigo-400 mb-4 block">
            FEATURED WORK
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Projects That
            <span className="gradient-text"> Speak</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            A showcase of my best work — each project represents a unique challenge 
            solved with creativity and technical excellence.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="glass-card rounded-3xl overflow-hidden card-3d">
                  {/* Project visual */}
                  <div className={`relative h-64 bg-gradient-to-br ${project.gradient}`}>
                    <div className="absolute inset-0 bg-black/20" />
                    
                    {/* Large number */}
                    <span className="absolute top-6 left-6 text-8xl font-bold text-white/10">
                      {project.number}
                    </span>
                    
                    {/* Project title overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                        {project.title}
                        <ArrowUpRight className={`w-6 h-6 transition-transform duration-300 ${
                          hoveredIndex === index ? "translate-x-1 -translate-y-1" : ""
                        }`} />
                      </h3>
                    </div>

                    {/* Hover overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                      className="absolute inset-0 bg-black/60 flex items-center justify-center"
                    >
                      <span className="px-6 py-3 rounded-full bg-white text-black font-semibold flex items-center gap-2">
                        View Project <ExternalLink className="w-4 h-4" />
                      </span>
                    </motion.div>
                  </div>

                  {/* Project info */}
                  <div className="p-6">
                    <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400 
                            border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
