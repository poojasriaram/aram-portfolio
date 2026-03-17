import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How long does a typical website or application project take?", a: "A typical website project takes around 2–4 weeks, while custom web applications or mobile apps may take 4–12 weeks depending on complexity and feature requirements." },
  { q: "Do you provide maintenance and technical support after project delivery?", a: "Yes. We offer ongoing maintenance, security updates, hosting management, and feature upgrades through flexible monthly support plans." },
  { q: "Can you integrate our system with third-party platforms like Zoho, payment gateways, or APIs?", a: "Absolutely. We specialize in API integrations, Zoho ecosystem implementations, payment gateways, and third-party service connections to ensure seamless business operations." },
  { q: "Do you build both web and mobile applications?", a: "Yes. Our team develops custom websites, web applications, and cross-platform mobile apps for Android and iOS using modern frameworks and scalable architectures." },
  { q: "Do you offer AI or automation solutions for businesses?", a: "Yes. We build AI-powered chatbots, workflow automation systems, and intelligent analytics platforms that help businesses improve efficiency and reduce manual work." },
  { q: "Can you help with digital marketing and online visibility?", a: "Yes. We provide digital marketing services including Meta Ads campaigns, SEO optimization, and social media integrations to help businesses attract and engage customers online." },
  { q: "What industries do you typically work with?", a: "We work with a wide range of industries including BFSI, healthcare, retail, manufacturing, telecom, energy, travel, public sector, logistics, education, NGOs, and local service businesses." },
  { q: "How can we start a project with Aram Analytics?", a: "You can contact us through our website, email (cto@aramanalytics.com), phone (+91 97870 46331), or WhatsApp. Share your project requirements, and our team will provide a consultation and project proposal." },
];

const FAQ = () => (
  <section id="faq" className="py-24 border-b border-border">
    <div className="container mx-auto px-6 max-w-3xl">
      <div className="text-center mb-12">
        <span className="font-mono text-xs text-primary uppercase tracking-widest">FAQ</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3">Frequently Asked Questions</h2>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border bg-card rounded-lg px-6">
            <AccordionTrigger className="text-left text-sm font-medium hover:text-primary transition-colors py-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
