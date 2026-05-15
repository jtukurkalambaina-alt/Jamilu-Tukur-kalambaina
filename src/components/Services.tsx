import { motion } from "motion/react";
import { MessageSquare, Bot, Share2, Layout } from "lucide-react";

const SERVICES = [
  {
    icon: MessageSquare,
    name: "Prompt Engineering",
    description: "Designing optimized prompts for ChatGPT, Claude, Gemini, and other LLMs."
  },
  {
    icon: Bot,
    name: "AI Application Development",
    description: "Building AI-powered tools, assistants, and automation systems."
  },
  {
    icon: Share2,
    name: "API Integration",
    description: "Connecting applications with modern APIs and AI platforms."
  },
  {
    icon: Layout,
    name: "Full-Stack Development",
    description: "Creating scalable web applications using modern technologies."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Services</h2>
          <p className="text-text-muted max-w-2xl mx-auto">Specialized AI solutions tailored for businesses aiming for intelligent automation and efficient workflows.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-3xl border-white/5 hover:border-secondary/30 transition-all group"
            >
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.name}</h3>
              <p className="text-text-muted leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
