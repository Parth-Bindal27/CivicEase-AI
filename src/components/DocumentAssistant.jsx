import { useState } from "react";
import { FileText, Copy, Download } from "lucide-react";
import { askGemini } from "../services/gemini";
import Select from "react-select";

export default function DocumentAssistant() {
  const [service, setService] = useState("Passport");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function explainDocuments() {
    setLoading(true);

    const prompt = `
You are CivicBuddy AI.

Provide an official-looking guide for obtaining an Indian ${service}.

Return ONLY in the following format.

# Required Documents

# Processing Time

# Government Fee (Approx.)

# Common Mistakes

# Helpful Tips

# Official Portal

Rules:
- Use bullet points.
- Keep response under 250 words.
- Do not write greetings.
- Use simple language.
`;

    try {
      const answer = await askGemini(prompt);
      setResponse(answer);
    } catch {
      setResponse("Unable to fetch document guide.");
    }

    setLoading(false);
  }

  function copyGuide() {
    navigator.clipboard.writeText(response);
    alert("Guide copied!");
  }

  function downloadGuide() {
    const blob = new Blob([response], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${service}_Guide.txt`;
    a.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section id="docs">
      <div className="glass-panel section-shell">

        <div className="section-heading">
          <div>
            <h2>Document Assistant</h2>

            <p>
              Pick a government service and receive an
              easy-to-understand document guide powered by AI.
            </p>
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
          defaultValue={{
            value: "Passport",
            label: "Passport",
          }}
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

        <div
          className="hero-actions"
          style={{ marginTop: 20 }}
        >
          <button
            className="btn"
            onClick={explainDocuments}
          >
            Get Document Guide
          </button>
        </div>

        {loading && (
          <div className="answer-card">
            <h3>📄 CivicBuddy AI is preparing your guide...</h3>

            <p>✔ Checking official requirements</p>
            <p>✔ Collecting required documents</p>
            <p>✔ Verifying fees</p>
            <p>✔ Preparing practical tips...</p>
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
                marginTop: 20,
                display: "flex",
                gap: "12px",
              }}
            >
              <button
                className="btn-secondary"
                onClick={copyGuide}
              >
                <Copy size={16} />
                Copy Guide
              </button>

              <button
                className="btn-secondary"
                onClick={downloadGuide}
              >
                <Download size={16} />
                Download TXT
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
              ℹ️ Information is AI-assisted. Please verify the latest
              requirements on the official government portal before
              applying.
            </p>
          </>
        )}

      </div>
    </section>
  );
}