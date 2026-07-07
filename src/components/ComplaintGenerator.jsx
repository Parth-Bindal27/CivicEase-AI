import { useState } from "react";
import {
  AlertCircle,
  Sparkles,
  Copy,
  Download,
} from "lucide-react";
import { askGemini } from "../services/gemini";

export default function ComplaintGenerator() {
  const [issue, setIssue] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateComplaint() {
    if (!issue.trim()) return;

    setLoading(true);

    const prompt = `
You are CivicBuddy AI.

Generate ONLY a professional complaint.

Do NOT write:
Hello...
I can help...
Here is your complaint...

Return ONLY in this format.

Complaint Title:
Department:
Priority:
Complaint:

Citizen Issue:
${issue}
`;

    try {
      const response = await askGemini(prompt);
      setResult(response);
    } catch {
      setResult("Unable to generate complaint.");
    }

    setLoading(false);
  }

  function copyComplaint() {
    navigator.clipboard.writeText(result);
    alert("Complaint copied!");
  }

  function downloadComplaint() {
    const blob = new Blob([result], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Complaint.txt";
    a.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section id="complaint">
      <div className="glass-panel section-shell">

        <div className="section-heading">
          <div>
            <h2>AI Complaint Generator</h2>

            <p>
              Describe the problem and CivicBuddy drafts a
              structured complaint that feels polished and
              professional.
            </p>
          </div>

          <div className="hero-badge">
            <AlertCircle size={14} />
            Structured Drafts
          </div>
        </div>

        <textarea
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Example: There are potholes on the road near my locality."
        />

        <div
          className="hero-actions"
          style={{ marginTop: 18 }}
        >
          <button
            className="btn"
            onClick={generateComplaint}
          >
            <Sparkles size={16} />
            Generate Professional Complaint
          </button>
        </div>

        {loading && (
          <div className="answer-card">
            🤖 AI is drafting a professional complaint...
          </div>
        )}

        {result && (
          <>
            <div className="result-card">
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: "1.8",
                }}
              >
                {result}
              </pre>
            </div>

            <div
              className="hero-actions"
              style={{ marginTop: 20 }}
            >
              <button
                className="btn-secondary"
                onClick={copyComplaint}
              >
                <Copy size={16} />
                Copy Complaint
              </button>

              <button
                className="btn-secondary"
                onClick={downloadComplaint}
              >
                <Download size={16} />
                Download TXT
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}