import { Bot, FileText, ShieldCheck, Sparkles } from "lucide-react";

export default function Hero() {
  const highlights = [
    {
      icon: <Bot size={18} />,
      title: "AI Assistant",
      text: "Instant guidance for citizens in plain language.",
    },
    {
      icon: <FileText size={18} />,
      title: "Document Help",
      text: "Understand forms, submissions, and required paperwork.",
    },
    {
      icon: <ShieldCheck size={18} />,
      title: "Complaint Drafting",
      text: "Generate professional complaints with confidence.",
    },
    {
      icon: <Sparkles size={18} />,
      title: "Multilingual Support",
      text: "Stay informed across languages and regions.",
    },
  ];

  return (
    <section id="top" className="hero-section">
      <div className="hero-badge">
        <Sparkles size={15} />
        GenAI Hackathon • Civic Experience Platform
      </div>

      <h1 className="hero-title">
        Make every public service feel calm, clear, and instant.
      </h1>

      <p className="hero-copy">
        CivicEase AI blends conversational assistance, service discovery, complaint drafting,
        and document guidance into one premium experience crafted for modern citizens.
      </p>

      <div className="hero-actions">
        <a href="#chat" className="btn">
          Talk to CivicBuddy
        </a>
        <a href="#services" className="btn-secondary">
          Explore Services
        </a>
      </div>

      <div className="hero-grid">
        {highlights.map((item) => (
          <div className="hero-card" key={item.title}>
            <div className="brand-mark" style={{ width: 38, height: 38 }}>
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}