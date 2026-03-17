import { motion } from "framer-motion";

const techStack = [
  { category: "Frontend", items: ["React", "Next.js", "Flutter", "React Native", "WordPress"] },
  { category: "Backend", items: ["Node.js", "Python", "PostgreSQL", "Firebase", "REST APIs"] },
  { category: "Cloud & DevOps", items: ["AWS", "DigitalOcean", "Docker", "Linux", "CI/CD"] },
  { category: "Data & AI", items: ["Power BI", "SQL", "OpenAI", "LangChain", "Groq"] },
  { category: "ERP & CRM", items: ["Zoho CRM", "Zoho Books", "Zoho Creator", "Deluge"] },
  { category: "Marketing", items: ["Meta Ads", "Google Analytics", "SEO Tools", "WhatsApp API"] },
];

const TechStack = () => (
  <section className="py-24 border-b border-border">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-primary uppercase tracking-widest">Technology</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">We Cover Your Stack</h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Well-versed in modern programming languages, tools, and frameworks essential for innovative solutions.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techStack.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="p-6 border border-border bg-card rounded-lg"
          >
            <h3 className="font-mono text-xs text-primary uppercase tracking-widest mb-4">{cat.category}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-xs font-mono bg-secondary border border-border rounded-md text-foreground hover:border-primary hover:text-primary transition-colors cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
