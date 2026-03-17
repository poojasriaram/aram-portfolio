import { motion } from "framer-motion";
import serviceWeb from "@/assets/service-web.jpg";
import serviceMobile from "@/assets/service-mobile.jpg";
import serviceCloud from "@/assets/service-cloud.jpg";
import serviceAnalytics from "@/assets/service-analytics.jpg";
import serviceErp from "@/assets/service-erp.jpg";
import serviceAi from "@/assets/service-ai.jpg";
import serviceMarketing from "@/assets/service-marketing.jpg";

const services = [
  {
    code: "SRV-01",
    title: "Web & Platform Development",
    desc: "Custom websites, web applications, and scalable digital platforms built with modern frameworks to enhance user experience and business efficiency.",
    tech: ["React", "Next.js", "Node.js", "WordPress", "PostgreSQL"],
    details: ["Full-stack web development", "Admin panels & custom dashboards", "CMS-integrated platforms", "E-commerce and marketplace apps"],
    image: serviceWeb,
  },
  {
    code: "SRV-02",
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps designed to deliver seamless experiences and extend your business services to mobile users.",
    tech: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase"],
    details: ["Android & iOS app development", "Cross-platform apps", "Push notifications & analytics", "App Store & Play Store deployment"],
    image: serviceMobile,
  },
  {
    code: "SRV-03",
    title: "Cloud Solutions & Infrastructure",
    desc: "Cloud consulting, managed hosting, professional email solutions, and secure infrastructure to ensure reliability and performance.",
    tech: ["AWS", "DigitalOcean", "Docker", "Linux"],
    details: ["Cloud deployment & hosting", "Server management", "Email infrastructure setup", "Performance monitoring"],
    image: serviceCloud,
  },
  {
    code: "SRV-04",
    title: "Data Analytics & Business Intelligence",
    desc: "Advanced analytics and Power BI dashboards that transform complex data into actionable insights for strategic decision-making.",
    tech: ["Power BI", "Python", "SQL", "Excel"],
    details: ["Power BI dashboards", "Data visualization", "KPI tracking systems", "Data integration & reporting"],
    image: serviceAnalytics,
  },
  {
    code: "SRV-05",
    title: "ERP / CRM Implementation",
    desc: "Enterprise system implementation and integration including Zoho ecosystem solutions to streamline workflows and automate operations.",
    tech: ["Zoho CRM", "Zoho Books", "Zoho Creator", "Deluge"],
    details: ["Zoho CRM sales automation", "Zoho Books accounting", "Zoho Creator custom apps", "Integration between Zoho tools"],
    image: serviceErp,
  },
  {
    code: "SRV-06",
    title: "AI & Intelligent Automation",
    desc: "AI-driven solutions including chatbots, workflow automation, and intelligent analytics to optimize business operations.",
    tech: ["Python", "OpenAI / Groq", "LangChain", "APIs"],
    details: ["AI chatbots", "LLM integrations", "Workflow automation", "Intelligent analytics"],
    image: serviceAi,
  },
  {
    code: "SRV-07",
    title: "Digital Marketing & Ads",
    desc: "Strategic digital marketing campaigns including Meta Ads, social media marketing, and performance analytics to increase visibility.",
    tech: ["Meta Ads", "Google Analytics", "SEO Tools"],
    details: ["Meta Ads campaign management", "Social media marketing", "SEO optimization", "Marketing analytics"],
    image: serviceMarketing,
  },
];

const ServiceGrid = () => (
  <section id="services" className="py-24 border-b border-border">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-primary uppercase tracking-widest">What We Do</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">Services offered by Aram Analytics</h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          We provide comprehensive technology solutions designed to empower businesses across industries with scalable, secure, and modern digital infrastructure.
        </p>
      </div>
      <div className="space-y-8">
        {services.map((s, i) => (
          <ServiceRow key={s.code} {...s} reverse={i % 2 === 1} />
        ))}
      </div>
    </div>
  </section>
);

const ServiceRow = ({
  code, title, desc, tech, details, image, reverse,
}: (typeof services)[0] & { reverse: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5 }}
    className={`grid md:grid-cols-2 gap-8 items-center p-6 md:p-8 border border-border bg-card rounded-xl ${
      reverse ? "md:direction-rtl" : ""
    }`}
    style={{ direction: "ltr" }}
  >
    <div className={reverse ? "md:order-2" : ""}>
      <span className="font-mono text-[10px] text-primary uppercase tracking-widest">{code}</span>
      <h3 className="text-2xl font-bold mt-2 mb-3">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{desc}</p>
      <ul className="space-y-2 mb-5">
        {details.map((d) => (
          <li key={d} className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            {d}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span key={t} className="px-2.5 py-1 text-[10px] font-mono bg-secondary border border-border rounded-md text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
    </div>
    <div className={`overflow-hidden rounded-lg ${reverse ? "md:order-1" : ""}`}>
      <img
        src={image}
        alt={title}
        className="w-full h-64 md:h-80 object-cover rounded-lg hover:scale-105 transition-transform duration-500"
      />
    </div>
  </motion.div>
);

export default ServiceGrid;
