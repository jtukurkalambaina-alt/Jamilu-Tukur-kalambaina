import { motion } from "motion/react";
import { Code2, Cpu, Database, Globe, Layers, Settings, ShieldCheck, Zap } from "lucide-react";

const SKILLS = [
  "Prompt Engineering",
  "Python",
  "JavaScript",
  "TypeScript",
  "Go",
  "Machine Learning",
  "API Development",
  "LLM Applications",
  "Automation",
  "Git & GitHub",
  "Testing & QA",
  "Software Architecture"
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-primary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
              <span className="w-12 h-px bg-secondary" />
              About Me
            </h2>
            <p className="text-xl text-text-muted leading-relaxed mb-8">
              I am an AI Software Developer and Prompt Engineer focused on building AI-driven applications, scalable systems, automation tools, and advanced prompt solutions using Python, JavaScript, TypeScript, and modern AI technologies.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 glass rounded-2xl border-white/5">
                <div className="text-3xl font-bold text-secondary mb-1">100%</div>
                <div className="text-sm text-text-muted uppercase tracking-wider font-semibold">AI Focused</div>
              </div>
              <div className="p-4 glass rounded-2xl border-white/5">
                <div className="text-3xl font-bold text-secondary mb-1">Fast</div>
                <div className="text-sm text-text-muted uppercase tracking-wider font-semibold">Scale & Ship</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-xl font-bold flex items-center gap-3">
              <Cpu className="text-secondary" size={20} />
              Technical Arsenal
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="px-4 py-2 glass rounded-lg text-sm font-medium border-white/10 hover:border-secondary/50 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
