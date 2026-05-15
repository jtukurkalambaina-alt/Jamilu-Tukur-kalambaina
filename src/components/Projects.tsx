import { motion } from "motion/react";
import { Github, ExternalLink, Code2 } from "lucide-react";

const PROJECTS = [
  {
    name: "AI Chat Assistant",
    description: "A multi-turn AI assistant with memory and conversation history.",
    technologies: ["Python", "OpenAI API", "JSON"],
    github: "https://github.com/yourusername/ai-chat-assistant",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Prompt Optimization Toolkit",
    description: "A toolkit for generating and testing advanced prompts.",
    technologies: ["TypeScript", "Node.js", "LLM APIs"],
    github: "https://github.com/yourusername/prompt-toolkit",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "AI Workflow Automation",
    description: "An automation platform powered by AI for business workflows.",
    technologies: ["Python", "FastAPI", "Docker"],
    github: "https://github.com/yourusername/ai-workflow",
    image: "https://images.unsplash.com/photo-1518433278988-2b2f1f7ca451?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-primary/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
            <p className="text-text-muted">Selection of projects showcase engineering and design skills.</p>
          </motion.div>
          <motion.a 
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-secondary font-bold hover:gap-4 transition-all"
          >
            See all on GitHub <ExternalLink size={18} />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group glass rounded-3xl overflow-hidden border-white/5 hover:border-secondary/30 transition-all flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3">{project.name}</h3>
                <p className="text-text-muted text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-wider text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass rounded-lg hover:bg-secondary hover:text-primary transition-all text-text-muted"
                  >
                    <Github size={18} />
                  </a>
                  <a 
                    href="#"
                    className="flex-grow flex items-center justify-center p-2 glass rounded-lg hover:bg-white transition-all text-xs font-bold tracking-widest uppercase"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
