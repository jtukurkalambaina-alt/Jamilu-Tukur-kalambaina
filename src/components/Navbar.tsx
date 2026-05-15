import { motion } from "motion/react";
import { Terminal, Brain, Code2, Rocket, ExternalLink, Github, Linkedin, Twitter, Mail, ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { text: "About", link: "#about" },
  { text: "Services", link: "#services" },
  { text: "Projects", link: "#projects" },
  { text: "Contact", link: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
            <Terminal size={18} className="text-primary" />
          </div>
          <span className="hidden sm:inline">JAMILU TUKUR</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item, i) => (
            <motion.a
              key={item.text}
              href={item.link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-text-muted hover:text-secondary transition-colors"
            >
              {item.text}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2 bg-secondary text-primary rounded-full text-sm font-bold hover:bg-white transition-all shadow-lg shadow-secondary/20"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-text-main"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass border-t border-white/10"
        >
          <div className="flex flex-col p-6 gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.text}
                href={item.link}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-text-muted hover:text-secondary"
              >
                {item.text}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
