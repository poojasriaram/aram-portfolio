import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We begin by understanding your business, goals, and technical requirements through in-depth consultation.",
  },
  {
    num: "02",
    title: "Architecture",
    desc: "Our team designs scalable, secure system architecture tailored to your specific needs and growth trajectory.",
  },
  {
    num: "03",
    title: "Development",
    desc: "We build your solution using modern frameworks with iterative feedback cycles and transparent progress updates.",
  },
  {
    num: "04",
    title: "Deployment & Support",
    desc: "We launch your platform with thorough testing, then provide ongoing maintenance and optimization.",
  },
];

const HowWeWork = () => (
  <section className="py-24 border-b border-border">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-primary uppercase tracking-widest">Process</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">How We Work</h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          A structured, transparent approach from initial consultation to ongoing support.
        </p>
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative p-6 border border-border bg-card rounded-lg"
          >
            <span className="font-mono text-5xl font-bold text-primary/10">{s.num}</span>
            <h3 className="text-lg font-bold mt-2 mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-[1px] bg-border" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowWeWork;
