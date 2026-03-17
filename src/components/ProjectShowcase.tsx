import { motion } from "framer-motion";

const liveProjects = [
  { name: "Nammapuducherry", category: "Web Platform", url: "https://nammapuducherry.org/", image: "/projects/nammapuducherry.png" },
  { name: "Vaazhai", category: "Incubator Portal", url: "https://www.vaazhai.org/", image: "/projects/vaazhai.png" },
  { name: "Bairava Foundations", category: "NGO Website", url: "https://www.bairavafoundations.com/", image: "/projects/bairavafoundations.png" },
  { name: "Aram Analytics", category: "Corporate Site", url: "https://www.aramanalytics.com/", image: "/projects/aramanalytics.png" },
  { name: "Voice of Tenkasi", category: "News Portal", url: "https://voiceoftenkasi.org/", image: "/projects/voiceoftenkasi.png" },
  { name: "Tensemi", category: "Tech Platform", url: "https://tensemi.com/", image: "/projects/tensemi.png" },
  { name: "Kottravai", category: "E-commerce", url: "https://kottravai.in/", image: "/projects/kottravai.png" },
  { name: "Namma Loo", category: "Service App", url: "https://www.nammaloo.com/", image: "/projects/nammaloo.png" },
  { name: "My Princess Wardrobe", category: "Fashion E-commerce", url: "https://www.myprincesswardrobe.com/", image: "/projects/myprincesswardrobe.png" },
  { name: "BJP4Tenkasi", category: "Political Portal", url: "https://www.bjp4tenkasi.com/", image: "/projects/bjp4tenkasi.png" },
];

const devProjects = [
  { name: "Iyanthiran", category: "SaaS", url: "https://iyanthiran.com/", image: "/projects/iyanthiran.png" },
  { name: "BNB Organics", category: "E-commerce", url: "https://bnborganics.com/", image: "/projects/bnborganics.png" },
  { name: "Eduvalues", category: "EdTech", url: "https://eduvalues.in/", image: "/projects/eduvalues.png" },
  { name: "ISI Security", category: "Security", url: "https://www.isisecurity.in/", image: "/projects/isisecurity.png" },
  { name: "Deeptrust", category: "FinTech", url: "https://deeptrust.tech/", image: "/projects/deeptrust.png" },
  { name: "ARKH Group", category: "Corporate", url: "#", image: "" },
  { name: "Adsyncro", category: "Ad Tech", url: "#", image: "" },
  { name: "T2V", category: "AI Platform", url: "#", image: "" },
  { name: "Trustgrid.ai", category: "AI/ML", url: "#", image: "" },
];

const ProjectShowcase = () => (
  <section id="projects" className="py-24 border-b border-border">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-primary uppercase tracking-widest">Portfolio</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">Portfolio of IT Projects</h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          A selection of our ongoing and completed projects across industries.
        </p>
      </div>

      {/* Live Projects */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-status-live animate-pulse" />
          <h3 className="text-xl font-bold">Live & Delivered</h3>
          <span className="font-mono text-xs text-muted-foreground">{liveProjects.length} projects</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveProjects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group block border border-border bg-card rounded-xl overflow-hidden hover:border-primary/50 transition-all"
            >
              <div className="aspect-video relative overflow-hidden bg-muted">
                {p.image ? (
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono text-xs uppercase tracking-widest">
                    No Preview
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-5">
                <div className="font-mono text-[10px] text-primary uppercase tracking-widest mb-1">{p.category}</div>
                <h4 className="font-semibold group-hover:text-primary transition-colors">{p.name}</h4>
                <div className="flex items-center gap-1.5 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-live" />
                  <span className="text-[10px] font-mono text-muted-foreground">LIVE</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* In Development */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-status-dev animate-pulse" />
          <h3 className="text-xl font-bold">In Development</h3>
          <span className="font-mono text-xs text-muted-foreground">{devProjects.length} projects</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {devProjects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group block border border-border bg-card rounded-lg overflow-hidden hover:border-status-dev/50 transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                {p.image ? (
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono text-[10px] uppercase tracking-widest">
                    In Dev
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="font-mono text-[10px] text-status-dev uppercase tracking-widest mb-1">{p.category}</div>
                <h4 className="font-semibold text-sm group-hover:text-status-dev transition-colors">{p.name}</h4>
                <div className="flex items-center gap-1.5 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-dev" />
                  <span className="text-[10px] font-mono text-muted-foreground">DEV</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProjectShowcase;
