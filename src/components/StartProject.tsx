import { useState } from "react";
import { motion } from "framer-motion";

const industries = ["BFSI", "Healthcare", "Retail", "Manufacturing", "Telecom", "Energy", "Travel", "Public Sector", "Logistics", "Education", "NGO", "Other"];
const serviceTypes = ["Web Development", "Mobile App", "Cloud & Infra", "Data Analytics", "ERP/CRM", "AI Automation", "Digital Marketing", "Technical Support"];

const StartProject = () => {
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const whatsappLink = `https://wa.me/919787046331?text=${encodeURIComponent(
    `Hi Aram Analytics! I'm interested in ${selectedService || "your services"} for the ${selectedIndustry || "my"} industry. Let's discuss my project requirements.`
  )}`;

  return (
    <section id="start-project" className="py-24 border-b border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="font-mono text-xs text-primary uppercase tracking-widest">Let's Connect</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">Start a Project</h2>
          <p className="text-muted-foreground mt-4">
            Tell us about your industry and what you need. We'll get back with a tailored proposal.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-8">
          <div>
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3 block">Select Your Industry</label>
            <div className="flex flex-wrap gap-2">
              {industries.map((ind) => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3 py-1.5 text-xs font-mono border rounded-md transition-all ${
                    selectedIndustry === ind
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3 block">What Do You Need?</label>
            <div className="flex flex-wrap gap-2">
              {serviceTypes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedService(s)}
                  className={`px-3 py-1.5 text-xs font-mono border rounded-md transition-all ${
                    selectedService === s
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg text-center text-sm"
            >
              Message on WhatsApp
            </motion.a>
            <a
              href="tel:+919787046331"
              className="px-8 py-3.5 border border-border text-foreground font-semibold rounded-lg hover:bg-secondary transition-all text-center text-sm"
            >
              Call: +91 97870 46331
            </a>
            <a
              href="mailto:cto@aramanalytics.com"
              className="px-8 py-3.5 border border-border text-foreground font-semibold rounded-lg hover:bg-secondary transition-all text-center text-sm"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartProject;
