import {
  Bot,
  FileText,
  ShieldCheck,
  Sparkles,
  BrainCircuit,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  const highlights = [
    {
      icon: <Bot size={18} />,
      title: "AI Assistant",
      text: "Ask government-related questions in natural language and receive instant AI-powered guidance.",
    },
    {
      icon: <FileText size={18} />,
      title: "Document Assistant",
      text: "Understand required documents, fees, processing time and avoid common mistakes.",
    },
    {
      icon: <ShieldCheck size={18} />,
      title: "Complaint Generator",
      text: "Generate professional complaints ready for submission to government departments.",
    },
    {
      icon: <BrainCircuit size={18} />,
      title: "Scheme Recommender",
      text: "Discover personalized government schemes based on your profile and eligibility.",
    },
  ];

  return (
    <section id="top" className="hero-section">
      <div className="hero-badge">
        <Sparkles size={15} />
        GenAI Hackathon • AI Powered Citizen Portal
      </div>

      <h1 className="hero-title">
        Simplifying Government Services with Artificial Intelligence
      </h1>

      <p className="hero-copy">
        CivicEase AI is an intelligent citizen platform that helps users
        discover government services, understand required documents,
        generate complaints, receive personalized scheme
        recommendations and interact with an AI assistant — all from one
        modern interface.
      </p>

      <div className="hero-actions">
        <a href="#chat" className="btn">
          <Bot size={17} />
          Talk to CivicBuddy
        </a>

        <a href="#services" className="btn-secondary">
          Explore Services
          <ArrowRight size={16} />
        </a>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "18px",
          flexWrap: "wrap",
          marginTop: "28px",
          marginBottom: "35px",
        }}
      >
        <div className="hero-badge">
          <BadgeCheck size={14} />
          AI Powered
        </div>

        <div className="hero-badge">
          <ShieldCheck size={14} />
          Secure
        </div>

        <div className="hero-badge">
          <Sparkles size={14} />
          Smart Recommendations
        </div>

        <div className="hero-badge">
          <FileText size={14} />
          Official Guidance
        </div>
      </div>

      <div className="hero-grid">
        {highlights.map((item) => (
          <div className="hero-card" key={item.title}>
            <div
              className="brand-mark"
              style={{
                width: 44,
                height: 44,
              }}
            >
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>
          </div>
        ))}
      </div>

      {/* Statistics */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "20px",
          marginTop: "55px",
        }}
      >
        <div className="glass-panel">
          <h2
            style={{
              color: "#6ea8fe",
              fontSize: "36px",
            }}
          >
            24×7
          </h2>

          <p>AI Assistance</p>
        </div>

        <div className="glass-panel">
          <h2
            style={{
              color: "#6ea8fe",
              fontSize: "36px",
            }}
          >
            10+
          </h2>

          <p>Government Services</p>
        </div>

        <div className="glass-panel">
          <h2
            style={{
              color: "#6ea8fe",
              fontSize: "36px",
            }}
          >
            AI
          </h2>

          <p>Complaint Drafting</p>
        </div>

        <div className="glass-panel">
          <h2
            style={{
              color: "#6ea8fe",
              fontSize: "36px",
            }}
          >
            100%
          </h2>

          <p>Citizen Focused</p>
        </div>
      </div>
    </section>
  );
}