import { motion } from "motion/react";
import { Terminal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <Terminal size={18} className="text-primary" />
            </div>
            <span className="font-bold tracking-tighter uppercase">JAMILU TUKUR</span>
          </div>
          
          <p className="text-text-muted text-sm text-center">
            © 2026 Jamilu Tukur. All rights reserved.
          </p>
          
          <p className="text-xs text-text-muted/60 uppercase tracking-widest font-medium">
            Built with AI and modern technologies.
          </p>
        </div>
      </div>
    </footer>
  );
}
