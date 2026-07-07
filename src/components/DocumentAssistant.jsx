import { useState } from "react";
import { FileText } from "lucide-react";
import { askGemini } from "../services/gemini";
import Select from "react-select";

export default function DocumentAssistant() {
  const [service, setService] = useState("Passport");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function explainDocuments() {
    setLoading(true);

    const prompt = `
You are CivicBuddy.

Explain the required documents for ${service} in India.

Return in this format:

Required Documents
Processing Time
Government Fee (approx)
Common Mistakes
Helpful Tips

Keep the language simple.
`;

    const answer = await askGemini(prompt);
    setResponse(answer);
    setLoading(false);
  }

  return (
    <section id="docs">
      <div className="glass-panel section-shell">
        <div className="section-heading">
          <div>
            <h2>Document Assistant</h2>
            <p>Pick a service and receive a simple, structured guide for the required paperwork.</p>
          </div>
          <div className="hero-badge">
            <FileText size={14} />
            Instant Guides
          </div>
        </div>

        <Select
  options={[
    { value: "Passport", label: "Passport" },
    { value: "Aadhaar", label: "Aadhaar" },
    { value: "PAN Card", label: "PAN Card" },
    { value: "Driving License", label: "Driving License" },
    { value: "Voter ID", label: "Voter ID" },
  ]}
  defaultValue={{ value: "Passport", label: "Passport" }}
  onChange={(option) => setService(option.value)}
  styles={{
    control: (base) => ({
      ...base,
      backgroundColor: "#1d2433",
      border: "1px solid rgba(255,255,255,.12)",
      borderRadius: "14px",
      minHeight: "52px",
      color: "#fff",
      boxShadow: "none",
    }),

    menu: (base) => ({
  ...base,
  backgroundColor: "#1d2433",
  borderRadius: "16px",
  overflow: "hidden",
  border: "1px solid rgba(255,255,255,.08)",
  boxShadow: "0 20px 50px rgba(0,0,0,.45)",
}),

    option: (base, state) => ({
  ...base,
  backgroundColor: state.isSelected
    ? "#4F7CFF"
    : state.isFocused
    ? "rgba(79,124,255,.25)"
    : "#1d2433",
  color: "#fff",
  cursor: "pointer",
  padding: 14,
}),

    singleValue: (base) => ({
      ...base,
      color: "#fff",
    }),

    input: (base) => ({
      ...base,
      color: "#fff",
    }),

    placeholder: (base) => ({
      ...base,
      color: "#aaa",
    }),

    dropdownIndicator: (base) => ({
      ...base,
      color: "#aaa",
    }),

    indicatorSeparator: () => ({
      display: "none",
    }),
  }}
/>

        <div className="hero-actions" style={{ marginTop: 18 }}>
          <button className="btn" onClick={explainDocuments}>
            Explain Documents
          </button>
        </div>

        {loading && <div className="answer-card">Preparing a practical document guide…</div>}

        {response && (
          <div className="answer-card">
            <pre>{response}</pre>
          </div>
        )}
      </div>
    </section>
  );
}