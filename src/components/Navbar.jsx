import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="floating-nav">
      <a href="#top" className="brand">
        <span className="brand-mark">
          <Sparkles size={16} />
        </span>
        CivicEase AI
      </a>

      <div className="nav-links">
        <a href="#chat">AI Chat</a>
        <a href="#services">Services</a>
        <a href="#complaint">Complaint</a>
        <a href="#docs">Documents</a>
      </div>

      <a href="#chat" className="nav-cta">
        Launch Demo
      </a>
    </nav>
  );
}