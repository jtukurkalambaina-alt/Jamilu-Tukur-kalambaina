import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

const EXPERIENCE = [
  {
    role: "AI Software Developer",
    company: "Freelance",
    duration: "2025 - Present",
    details: "Developing AI systems, APIs, automation tools, and prompt engineering solutions."
  }
];

export default function Experience() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Journey</h2>
          <p className="text-text-muted">My experience in the tech landscape.</p>
        </motion.div>

        <div className="space-y-12">
          {EXPERIENCE.map((item, i) => (
            <motion.div
              key={item.role + item.duration}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-secondary/30"
            >
              <div className="absolute -left-[11px] top-0 w-5 h-5 bg-secondary rounded-full border-4 border-background" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{item.role}</h3>
                  <div className="text-secondary font-medium">{item.company}</div>
                </div>
                <div className="px-3 py-1 glass rounded-lg text-xs font-bold text-text-muted uppercase tracking-wider">
                  {item.duration}
                </div>
              </div>
              <p className="text-text-muted leading-relaxed">
                {item.details}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
