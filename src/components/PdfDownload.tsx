import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";

const generatePdf = () => {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();
  const m = 20;
  const cw = w - m * 2;

  const bg = (d: jsPDF) => { d.setFillColor(9, 9, 11); d.rect(0, 0, w, 297, "F"); };

  // ─── Cover ───
  bg(doc);
  doc.setTextColor(0, 229, 255);
  doc.setFontSize(10);
  doc.text("ARAM ANALYTICS", m, 40);
  doc.setDrawColor(0, 229, 255);
  doc.line(m, 44, m + 40, 44);
  doc.setTextColor(250, 250, 250);
  doc.setFontSize(36);
  doc.text("Capabilities", m, 80);
  doc.text("& Portfolio", m, 95);
  doc.setFontSize(14);
  doc.setTextColor(0, 229, 255);
  doc.text("2026", m, 110);
  doc.setFontSize(11);
  doc.setTextColor(180, 180, 180);
  const intro = doc.splitTextToSize("Multi-disciplinary technology partner building scalable web platforms, mobile applications, AI automation, and enterprise solutions for modern businesses.", cw);
  doc.text(intro, m, 130);
  doc.setTextColor(113, 113, 122);
  doc.setFontSize(9);
  doc.text("www.aramanalytics.com", m, 260);
  doc.text("Phone: +91 97870 46331", m, 267);
  doc.text("Email: cto@aramanalytics.com", m, 274);
  doc.text("Puliyangudi, Tamil Nadu 627855", m, 281);

  // ─── Executive Summary ───
  doc.addPage(); bg(doc);
  doc.setTextColor(0, 229, 255); doc.setFontSize(9);
  doc.text("01 — EXECUTIVE SUMMARY", m, 25);
  doc.setDrawColor(0, 229, 255); doc.line(m, 28, w - m, 28);
  doc.setTextColor(250, 250, 250); doc.setFontSize(18);
  doc.text("Who We Are", m, 42);
  doc.setFontSize(10); doc.setTextColor(180, 180, 180);
  const summary = doc.splitTextToSize("Aram Analytics is a multi-disciplinary technology partner headquartered at the Vaazhai Incubator Campus in Puliyangudi, Tamil Nadu. We specialize in building intelligent digital products — from scalable web platforms and mobile applications to AI-driven automation and enterprise resource planning systems.\n\nWith 22+ active projects spanning 12+ industries and 30+ clients, we deliver end-to-end technology solutions that empower businesses, NGOs, and institutions to optimize operational throughput and achieve digital transformation.", cw);
  doc.text(summary, m, 55);

  doc.setTextColor(250, 250, 250); doc.setFontSize(14);
  doc.text("The Aram Process", m, 115);
  doc.setFontSize(10); doc.setTextColor(0, 229, 255);
  const steps = [
    "01  Discovery — Understanding your domain & requirements",
    "02  Architecture — Designing scalable, secure systems",
    "03  Development — Building with iterative feedback cycles",
    "04  Deployment — Launching with thorough QA & testing",
    "05  Support — Ongoing optimization & maintenance",
  ];
  steps.forEach((s, i) => doc.text(s, m, 128 + i * 9));

  // Key numbers
  doc.setTextColor(250, 250, 250); doc.setFontSize(14);
  doc.text("Key Numbers", m, 185);
  const nums = [
    ["22+", "Active Projects"], ["12+", "Industries Served"],
    ["30+", "Clients Supported"], ["2+", "Years of Operation"],
  ];
  nums.forEach((n, i) => {
    const x = m + (i % 2) * 85;
    const y = 198 + Math.floor(i / 2) * 20;
    doc.setTextColor(0, 229, 255); doc.setFontSize(16); doc.text(n[0], x, y);
    doc.setTextColor(180, 180, 180); doc.setFontSize(9); doc.text(n[1], x + 22, y);
  });

  // ─── Services ───
  doc.addPage(); bg(doc);
  doc.setTextColor(0, 229, 255); doc.setFontSize(9);
  doc.text("02 — SERVICE MATRIX", m, 25);
  doc.setDrawColor(0, 229, 255); doc.line(m, 28, w - m, 28);

  const services = [
    { code: "SRV-01", name: "Web & Platform Development", tech: "React, Next.js, Node.js, WordPress, PostgreSQL", desc: "Custom websites, web apps, e-commerce, CMS platforms" },
    { code: "SRV-02", name: "Mobile App Development", tech: "Flutter, React Native, Kotlin, Swift, Firebase", desc: "Android & iOS native and cross-platform applications" },
    { code: "SRV-03", name: "Cloud Solutions & Infrastructure", tech: "AWS, DigitalOcean, Docker, Linux", desc: "Cloud hosting, server management, email infrastructure" },
    { code: "SRV-04", name: "Data Analytics & BI", tech: "Power BI, Python, SQL, Excel", desc: "Dashboards, data visualization, KPI tracking" },
    { code: "SRV-05", name: "ERP / CRM Implementation", tech: "Zoho CRM, Books, Creator, Deluge", desc: "Zoho ecosystem, sales automation, workflow integration" },
    { code: "SRV-06", name: "AI & Intelligent Automation", tech: "Python, OpenAI, LangChain, Groq", desc: "AI chatbots, LLM integration, workflow automation" },
    { code: "SRV-07", name: "Managed Services & Support", tech: "24/7 Monitoring, DevOps, Cloud Infra", desc: "Maintenance, security patches, feature upgrades" },
    { code: "SRV-08", name: "Digital Marketing & Ads", tech: "Meta Ads, Google Analytics, SEO", desc: "Campaign management, social media, SEO optimization" },
  ];
  let y = 40;
  services.forEach((s) => {
    doc.setTextColor(0, 229, 255); doc.setFontSize(8); doc.text(s.code, m, y);
    doc.setTextColor(250, 250, 250); doc.setFontSize(12); doc.text(s.name, m + 18, y);
    doc.setTextColor(180, 180, 180); doc.setFontSize(8); doc.text(s.desc, m + 18, y + 6);
    doc.setTextColor(113, 113, 122); doc.setFontSize(7); doc.text("Stack: " + s.tech, m + 18, y + 11);
    y += 22;
  });

  // ─── Projects ───
  doc.addPage(); bg(doc);
  doc.setTextColor(0, 229, 255); doc.setFontSize(9);
  doc.text("03 — PROJECT PORTFOLIO", m, 25);
  doc.setDrawColor(0, 229, 255); doc.line(m, 28, w - m, 28);

  doc.setTextColor(250, 250, 250); doc.setFontSize(14);
  doc.text("Live & Delivered Projects", m, 42);
  doc.setFontSize(9); doc.setTextColor(180, 180, 180);
  const live = [
    "Nammapuducherry — Web Platform", "Vaazhai — Incubator Portal",
    "Bairavi Foundation — NGO Website", "Aram Analytics — Corporate Site",
    "Voice of Tenkasi — News Portal", "Voice of TN — Media Platform",
    "Tensemi — Tech Platform", "Kottravai — E-commerce",
    "Namma Loo — Service App", "Ananthan Ayyasamy — Personal Website",
    "PrincessWardrobe — Fashion E-commerce", "BJP Tenkasi — Political Portal",
  ];
  live.forEach((p, i) => doc.text(`•  ${p}`, m, 52 + i * 6));

  doc.setTextColor(250, 250, 250); doc.setFontSize(14);
  doc.text("In Development", m, 135);
  doc.setFontSize(9); doc.setTextColor(180, 180, 180);
  const dev = [
    "Iyanthiran — SaaS", "Kottravai — Marketplace",
    "ARKH Group — Corporate", "Adsyncro — Ad Tech",
    "BNB Organics — E-commerce", "Eduvalues — EdTech",
    "ISI — Institutional", "Deeptrust — FinTech",
    "T2V — AI Platform", "Trustgrid.ai — AI/ML",
  ];
  dev.forEach((p, i) => doc.text(`•  ${p}`, m, 145 + i * 6));

  // Industries
  doc.setTextColor(250, 250, 250); doc.setFontSize(14);
  doc.text("Industries Served", m, 220);
  doc.setFontSize(9); doc.setTextColor(180, 180, 180);
  const inds = ["BFSI", "Healthcare", "Retail", "Manufacturing", "Telecom", "Energy", "Travel", "Public Sector", "Logistics", "Education", "NGOs", "Local Business"];
  inds.forEach((ind, i) => doc.text(`${String(i + 1).padStart(2, "0")}  ${ind}`, m, 230 + i * 6));

  // ─── Contact ───
  doc.addPage(); bg(doc);
  doc.setTextColor(0, 229, 255); doc.setFontSize(9);
  doc.text("04 — CONTACT", m, 25);
  doc.setDrawColor(0, 229, 255); doc.line(m, 28, w - m, 28);
  doc.setTextColor(250, 250, 250); doc.setFontSize(22);
  doc.text("Let's build together.", m, 50);
  doc.setFontSize(11); doc.setTextColor(180, 180, 180);
  doc.text("Aram Analytics", m, 75);
  doc.text("Vaazhai Incubator Campus", m, 83);
  doc.text("S. Veerasamy Chettiar College of Engineering and Technology", m, 91);
  doc.text("Puliyangudi, Tamil Nadu 627855, India", m, 99);
  doc.setTextColor(0, 229, 255);
  doc.text("Phone: +91 97870 46331", m, 118);
  doc.text("Email: cto@aramanalytics.com", m, 126);
  doc.text("Web: www.aramanalytics.com", m, 134);
  doc.setTextColor(113, 113, 122); doc.setFontSize(9);
  doc.text("WhatsApp: wa.me/919787046331", m, 155);

  doc.save("Aram_Analytics_Capabilities_2026.pdf");
};

const PdfDownload = () => {
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const handler = () => {
      setDownloading(true);
      setTimeout(() => { generatePdf(); setDownloading(false); }, 600);
    };
    document.addEventListener("download-pdf", handler);
    return () => document.removeEventListener("download-pdf", handler);
  }, []);

  return (
    <section className="py-24 border-b border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-mono text-xs text-primary uppercase tracking-widest">Download</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-3 mb-4">Capabilities Document</h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
            A comprehensive overview of our services, portfolio, tech stack, and contact information — ready to share with stakeholders.
          </p>

          {/* Mini preview */}
          <div className="mx-auto max-w-xs mb-8 p-6 border border-border bg-card rounded-lg text-left">
            <div className="font-mono text-[8px] text-primary uppercase tracking-widest mb-2">ARAM ANALYTICS</div>
            <div className="text-sm font-bold mb-1">Capabilities & Portfolio 2026</div>
            <div className="space-y-1">
              <div className="h-1.5 bg-secondary rounded w-full" />
              <div className="h-1.5 bg-secondary rounded w-4/5" />
              <div className="h-1.5 bg-secondary rounded w-3/5" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="h-8 bg-secondary rounded" />
              <div className="h-8 bg-secondary rounded" />
            </div>
            <div className="mt-2 text-[8px] text-muted-foreground">5 pages • PDF</div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setDownloading(true);
              setTimeout(() => { generatePdf(); setDownloading(false); }, 600);
            }}
            className="relative px-10 py-4 bg-primary text-primary-foreground font-semibold rounded-lg overflow-hidden"
          >
            {downloading && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-primary/30"
              />
            )}
            <span className="relative z-10">
              {downloading ? "Generating PDF..." : "Download Profile PDF"}
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default PdfDownload;
