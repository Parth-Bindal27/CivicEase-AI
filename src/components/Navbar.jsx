import {
  Sparkles,
  Bot,
  FileText,
  AlertCircle,
  Search,
  Landmark,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="floating-nav">
      <a href="#top" className="brand">
        <span className="brand-mark">
          <Sparkles size={16} />
        </span>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: "1.1",
          }}
        >
          <strong>CivicEase AI</strong>

          <small
            style={{
              opacity: 0.65,
              fontSize: "11px",
            }}
          >
            AI Citizen Portal
          </small>
        </div>
      </a>

      <div className="nav-links">

        <a href="#chat">
          <Bot size={15} />
          AI Chat
        </a>

        <a href="#schemes">
          <Landmark size={15} />
          Schemes
        </a>

        <a href="#services">
          <Search size={15} />
          Services
        </a>

        <a href="#complaint">
          <AlertCircle size={15} />
          Complaint
        </a>

        <a href="#docs">
          <FileText size={15} />
          Documents
        </a>

      </div>

      <a href="#chat" className="nav-cta">
        🚀 Try CivicBuddy
      </a>
    </nav>
  );
}