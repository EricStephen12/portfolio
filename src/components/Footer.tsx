"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Heart, ArrowUp } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <a href="#" className="text-3xl font-bold">
              <span className="gradient-text">Eric Stephen</span>
              <span className="text-white">.</span>
            </a>
            <p className="text-gray-500 mt-2">Full Stack Developer</p>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-full glass hover:bg-white/10 transition-colors group"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* Back to top */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full glass hover:bg-white/10 transition-colors group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-white/5 text-center"
        >
          <p className="text-gray-600 text-sm flex items-center justify-center gap-1 flex-wrap">
            © {new Date().getFullYear()} Eric Stephen. Crafted with
            <Heart className="w-4 h-4 text-red-500 fill-red-500 mx-1" />
            using Next.js, Three.js & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
