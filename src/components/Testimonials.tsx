import { motion } from "motion/react";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Client Name",
    feedback: "Delivered excellent AI solutions and optimized our workflows efficiently."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-secondary/5">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Feedback</h2>
          <p className="text-text-muted">Kind words from partners and clients.</p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-12 glass rounded-[40px] relative overflow-hidden"
            >
              <Quote size={80} className="absolute -top-4 -left-4 text-secondary/10" />
              <p className="text-2xl italic mb-8 leading-relaxed">"{t.feedback}"</p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="font-bold">{t.name}</div>
                  <div className="text-sm text-text-muted uppercase tracking-tighter">Verified Client</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
