import aramLogo from "@/assets/aram-logo.png";

const Footer = () => (
  <footer className="py-16">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <img src={aramLogo} alt="Aram Analytics" className="h-8 mb-4" />
          <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
            Multi-disciplinary technology partner for modern enterprise. We build scalable web platforms, mobile apps, AI-driven automation, and enterprise solutions across 12+ industries.
          </p>
        </div>
        <div>
          <h4 className="font-mono text-xs text-primary uppercase tracking-widest mb-4">Contact</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Vaazhai Incubator Campus</p>
            <p>S. Veerasamy Chettiar College of</p>
            <p>Engineering and Technology</p>
            <p>Puliyangudi, Tamil Nadu 627855</p>
            <p className="pt-2">
              <a href="tel:+919787046331" className="hover:text-primary transition-colors">+91 97870 46331</a>
            </p>
            <p>
              <a href="mailto:cto@aramanalytics.com" className="hover:text-primary transition-colors">cto@aramanalytics.com</a>
            </p>
          </div>
        </div>
        <div>
          <h4 className="font-mono text-xs text-primary uppercase tracking-widest mb-4">Quick Links</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p><a href="#services" className="hover:text-primary transition-colors">Services</a></p>
            <p><a href="#projects" className="hover:text-primary transition-colors">Projects</a></p>
            <p><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></p>
            <p><a href="#start-project" className="hover:text-primary transition-colors">Start a Project</a></p>
            <p>
              <a href="https://www.aramanalytics.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                www.aramanalytics.com
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <span>© 2026 Aram Analytics. All rights reserved.</span>
        <span className="font-mono">Scalable software and IoT solutions for businesses, NGOs, and institutions.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
