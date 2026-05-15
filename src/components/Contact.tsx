import { motion } from "motion/react";
import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Let's work <br /><span className="text-secondary italic">together.</span></h2>
            <p className="text-xl text-text-muted mb-12 leading-relaxed">
              Have a project in mind? Reach out and let's explore how AI can elevate your business.
            </p>
            
            <div className="space-y-6">
              <a 
                href="mailto:your.email@example.com"
                className="group flex items-center gap-4 p-6 glass rounded-2xl border border-white/5 hover:border-secondary/30 transition-all"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-primary transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-1">Email Me</div>
                  <div className="text-lg font-bold">your.email@example.com</div>
                </div>
                <ArrowUpRight size={20} className="ml-auto opacity-0 group-hover:opacity-100 transition-all" />
              </a>

              <div className="flex gap-4">
                {[
                  { icon: Github, link: "https://github.com/yourusername", label: "GitHub" },
                  { icon: Linkedin, link: "https://linkedin.com/in/yourprofile", label: "LinkedIn" },
                  { icon: Twitter, link: "https://twitter.com/yourusername", label: "Twitter" }
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 glass rounded-xl flex items-center justify-center text-text-muted hover:text-secondary hover:border-secondary/30 transition-all"
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-[40px] border-white/5 h-full"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2 px-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary/50 focus:bg-white/10 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2 px-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary/50 focus:bg-white/10 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2 px-1">Subject</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary/50 focus:bg-white/10 transition-all"
                  placeholder="AI Project Discussion"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2 px-1">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary/50 focus:bg-white/10 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button className="w-full py-4 bg-secondary text-primary font-bold rounded-xl hover:bg-white transition-all shadow-xl shadow-secondary/10">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
