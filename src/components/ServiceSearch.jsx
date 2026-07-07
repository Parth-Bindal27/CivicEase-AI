import { useState } from "react";
import {
  Compass,
  Search,
  Copy,
  Download,
} from "lucide-react";
import { askGemini } from "../services/gemini";

export default function ServiceSearch() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function findService() {
    if (!query.trim()) return;

    setLoading(true);

    const prompt = `
You are CivicBuddy AI.

You help Indian citizens find the correct government service.

Citizen Situation:
${query}

Return ONLY in this format.

Recommended Services

Why These Services

Required Documents

Processing Time

Official Government Portal

Next Steps

Rules:
- No greetings.
- Use bullet points.
- Maximum 220 words.
- Use simple English.
`;

    try {
      const answer = await askGemini(prompt);
      setResponse(answer);
    } catch {
      setResponse("Unable to fetch service recommendations.");
    }

    setLoading(false);
  }

  function copyResult() {
    navigator.clipboard.writeText(response);
    alert("Recommendation copied!");
  }

  function downloadResult() {
    const blob = new Blob([response], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Government_Service_Guide.txt";
    a.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section id="services">
      <div className="glass-panel section-shell">

        <div className="section-heading">
          <div>
            <h2>Government Service Finder</h2>

            <p>
              Describe your situation and CivicBuddy recommends
              the right government services, documents and next
              steps.
            </p>
          </div>

          <div className="hero-badge">
            <Compass size={14} />
            AI Powered
          </div>
        </div>

        <div className="chat-input-wrap">

          <textarea
            aria-label="Government Service Query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Example: I recently shifted to another city and need to update all my government documents."
          />

          <button
            className="btn"
            onClick={findService}
          >
            <Search size={16} />
            Find Services
          </button>

        </div>

        {loading && (
          <div className="answer-card">
            <h3>🔍 CivicBuddy AI is analysing your request...</h3>

            <p>✔ Understanding your situation</p>
            <p>✔ Finding matching services</p>
            <p>✔ Checking required documents</p>
            <p>✔ Preparing recommendations...</p>
          </div>
        )}

        {response && (
          <>
            <div
              className="answer-card"
              style={{
                marginTop: 20,
                maxHeight: "450px",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: "1.8",
                  fontSize: "15px",
                }}
              >
                {response}
              </div>
            </div>

            <div
              className="hero-actions"
              style={{
                marginTop: 18,
                display: "flex",
                gap: "12px",
              }}
            >
              <button
                className="btn-secondary"
                onClick={copyResult}
              >
                <Copy size={16} />
                Copy
              </button>

              <button
                className="btn-secondary"
                onClick={downloadResult}
              >
                <Download size={16} />
                Download
              </button>
            </div>

            <p
              style={{
                marginTop: 18,
                textAlign: "center",
                opacity: .7,
                fontSize: "13px",
              }}
            >
              ℹ️ AI recommendations are provided for guidance.
              Please verify the latest requirements on the official
              government portal.
            </p>
          </>
        )}

        <div className="service-grid">

          {[
            {
              title: "Passport",
              text: "Application, renewal, police verification and document checklist.",
            },
            {
              title: "Aadhaar",
              text: "Address update, biometric update and new enrolment guidance.",
            },
            {
              title: "PAN Card",
              text: "New PAN application, correction and linking assistance.",
            },
            {
              title: "Driving Licence",
              text: "Learner licence, renewal and duplicate licence support.",
            },
          ].map((service) => (
            <div
              className="service-card"
              key={service.title}
            >
              <strong>{service.title}</strong>

              <p>{service.text}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}