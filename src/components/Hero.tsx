import { motion } from "framer-motion";
import aramLogo from "@/assets/aram-logo.png";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { value: "22+", label: "Active Projects" },
  { value: "12+", label: "Industries" },
  { value: "30+", label: "Clients" },
  { value: "2+", label: "Years" },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
      </div>

      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img src={aramLogo} alt="Aram Analytics" className="h-10 mb-8" />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-foreground">
              Building Intelligent
              <br />
              <span className="text-gradient-cyan">Digital Products</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              From scalable web platforms to AI-driven automation, we provide the technical infrastructure for modern enterprise.
            </p>
            <div className="mt-4 font-mono text-xs text-muted-foreground tracking-widest uppercase">
              Websites &nbsp;|&nbsp; Apps &nbsp;|&nbsp; IoT &nbsp;|&nbsp; ERP &nbsp;|&nbsp; AI
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <a
              href="#start-project"
              className="px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:brightness-110 transition-all text-sm"
            >
              Get in Touch
            </a>
            <a
              href="#services"
              className="px-8 py-3.5 border border-border text-foreground font-semibold rounded-lg hover:bg-secondary transition-all text-sm"
            >
              Explore Services
            </a>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((s) => (
            <div key={s.label} className="p-6 border border-border bg-card/50 backdrop-blur-sm rounded-lg">
              <div className="font-mono text-3xl font-bold text-primary">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
