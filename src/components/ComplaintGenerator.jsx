import { useState } from "react";
import {
  AlertCircle,
  Sparkles,
  Copy,
  Download,
} from "lucide-react";
import { jsPDF } from "jspdf";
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

You are an expert Government Complaint Writer.

Generate ONLY the complaint.

DO NOT write:
- Hello
- I can help
- Here is your complaint
- Greetings

Use professional government language.

Return EXACTLY in this format.

# Complaint Title

# Department

# Priority

# Complaint

Complaint should be around 180 words.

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
    alert("Complaint copied successfully.");
  }

  function downloadComplaint() {
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("CivicBuddy AI Complaint", 15, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(result, 180);

    doc.text(lines, 15, 35);

    doc.save("CivicBuddy_Complaint.pdf");
  }

  return (
    <section id="complaint">
      <div className="glass-panel section-shell">

        <div className="section-heading">
          <div>
            <h2>AI Complaint Generator</h2>

            <p>
              Describe your issue and CivicBuddy drafts a professional
              complaint ready for submission.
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
          placeholder="Example: There are deep potholes near my locality causing accidents every day."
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
            <h3 style={{ marginBottom: 12 }}>
              🤖 CivicBuddy AI is preparing your complaint...
            </h3>

            <p>✔ Understanding your issue</p>
            <p>✔ Finding responsible department</p>
            <p>✔ Drafting official complaint</p>
            <p>✔ Finalizing professional format...</p>
          </div>
        )}

        {result && (
          <>
            <div
              className="result-card"
              style={{
                marginTop: 25,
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
                {result}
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
                Download PDF
              </button>
            </div>

            <p
              style={{
                marginTop: 20,
                textAlign: "center",
                opacity: 0.7,
                fontSize: "13px",
              }}
            >
              ⚠ This complaint is AI-generated. Please verify all details
              before submitting to the concerned government authority.
            </p>
          </>
        )}
      </div>
    </section>
  );
}