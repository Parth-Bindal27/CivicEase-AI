import { useState } from "react";
import { Compass, Search } from "lucide-react";
import { askGemini } from "../services/gemini";

export default function ServiceSearch() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function findService() {
    if (!query.trim()) return;

    setLoading(true);

    const prompt = `
You are CivicBuddy, an AI Government Service Assistant.

A citizen says:
"${query}"

Recommend:
1. Government services they need.
2. Why they need them.
3. Required documents.
4. Estimated processing time.

Keep the response short and easy to understand using bullet points.
`;

    const answer = await askGemini(prompt);
    setResponse(answer);
    setLoading(false);
  }

  return (
    <section id="services">
      <div className="glass-panel section-shell">
        <div className="section-heading">
          <div>
            <h2>Government Service Finder</h2>
            <p>Describe the situation and CivicBuddy recommends the right department, documents, and next steps.</p>
          </div>
          <div className="hero-badge">
            <Compass size={14} />
            Smart Workflow
          </div>
        </div>

        <div className="chat-input-wrap">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Example: I have recently shifted to a new city and need to update my address."
          />
          <button className="btn" onClick={findService}>
            <Search size={16} />
            Find Services
          </button>
        </div>

        {loading && <div className="answer-card">Searching for the best-fit services…</div>}

        {response && (
          <div className="answer-card">
            <pre>{response}</pre>
          </div>
        )}

        <div className="service-grid">
          {[
            { title: "Passport", text: "Fast-track renewals, reissue support, and document checklists." },
            { title: "Aadhaar", text: "Address updates, enrollment guidance, and biometric assistance." },
            { title: "PAN Card", text: "Application support and common issue resolution." },
          ].map((service) => (
            <div className="service-card" key={service.title}>
              <strong>{service.title}</strong>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}