import { motion } from "framer-motion";
import { 
  Building2, Activity, ShoppingBag, Factory, 
  Network, Zap, Globe, Landmark, Truck, 
  GraduationCap, Heart, MapPin 
} from "lucide-react";

const industries = [
  { name: "BFSI", desc: "Banking, Financial & Insurance", icon: Building2 },
  { name: "Healthcare", desc: "Hospitals & Health Tech", icon: Activity },
  { name: "Retail", desc: "E-commerce & Retail Tech", icon: ShoppingBag },
  { name: "Manufacturing", desc: "Industrial & IoT Solutions", icon: Factory },
  { name: "Telecom", desc: "Networking & Comms", icon: Network },
  { name: "Energy", desc: "Power & Renewable Energy", icon: Zap },
  { name: "Travel", desc: "Tourism & Hospitality", icon: Globe },
  { name: "Public Sector", desc: "Govt & Civic Technology", icon: Landmark },
  { name: "Logistics", desc: "Supply Chain & Fleet", icon: Truck },
  { name: "Education", desc: "EdTech & Learning Systems", icon: GraduationCap },
  { name: "NGOs", desc: "Non-profit & Social Impact", icon: Heart },
  { name: "Local Business", desc: "SME & Local Services", icon: MapPin },
];

const IndustryMatrix = () => (
  <section id="industries" className="py-24 border-b border-border">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">Domains</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">Industries We Serve</h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
          Deep domain expertise across critical sectors, delivering technical infrastructure tailored to industry-specific challenges.
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {industries.map((ind, i) => {
          const Icon = ind.icon;
          return (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -5, borderColor: "hsl(var(--primary))" }}
              className="group p-6 border border-border bg-card/50 backdrop-blur-sm rounded-xl transition-all duration-300 flex flex-col items-start gap-4 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="p-3 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors">
                <Icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div>
                <h3 className="font-bold text-base group-hover:text-primary transition-colors">
                  {ind.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {ind.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default IndustryMatrix;
