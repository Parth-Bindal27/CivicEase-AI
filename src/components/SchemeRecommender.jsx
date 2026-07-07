import { useState } from "react";
import {
  BadgeCheck,
  Sparkles,
  Copy,
  Download,
} from "lucide-react";
import { askGemini } from "../services/gemini";

export default function SchemeRecommender() {
  const [age, setAge] = useState("28");
  const [occupation, setOccupation] = useState("Software Engineer");
  const [income, setIncome] = useState("8 lakh annually");
  const [student, setStudent] = useState("No");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function recommendSchemes() {
    if (!age || !occupation || !income) return;

    setLoading(true);

    const prompt = `
You are CivicBuddy AI.

Recommend ONLY genuine Indian Government schemes.

Citizen Details

Age: ${age}
Occupation: ${occupation}
Annual Income: ${income}
Student: ${student}

Return ONLY in this format.

Eligible Schemes

Benefits

Eligibility

Required Documents

Official Website

Application Steps

Do not greet.
Do not introduce yourself.
Keep answer under 250 words.
`;

    try {
      const response = await askGemini(prompt);
      setResult(response);
    } catch {
      setResult("Unable to fetch recommendations.");
    }

    setLoading(false);
  }

  function copyResult() {
    navigator.clipboard.writeText(result);
    alert("Recommendation copied!");
  }

  function downloadResult() {
    const blob = new Blob([result], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Government_Schemes.txt";
    a.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section id="schemes">
      <div className="glass-panel section-shell">

        <div className="section-heading">
          <div>
            <h2>Government Scheme Recommender</h2>

            <p>
              Get personalized AI-powered recommendations for
              government schemes based on your profile.
            </p>
          </div>

          <div className="hero-badge">
            <BadgeCheck size={14} />
            AI Powered
          </div>
        </div>

        <div className="scheme-form">

          <label>
            Age
            <input
              aria-label="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 24"
            />
          </label>

          <label>
            Occupation
            <input
              aria-label="Occupation"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder="Student / Farmer / Engineer"
            />
          </label>

          <label>
            Annual Income
            <input
              aria-label="Income"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="e.g. 5 lakh annually"
            />
          </label>

          <label>
            Student

            <select
              aria-label="Student"
              value={student}
              onChange={(e) => setStudent(e.target.value)}
            >
              <option>Yes</option>
              <option>No</option>
            </select>

          </label>

        </div>

        <div
          className="hero-actions"
          style={{ marginTop: 20 }}
        >
          <button
            className="btn"
            onClick={recommendSchemes}
          >
            <Sparkles size={16} />
            Find Best Schemes
          </button>
        </div>

        {loading && (
          <div className="answer-card">
            <h3>🤖 CivicBuddy AI is analysing your profile...</h3>

            <p>✔ Checking eligibility</p>
            <p>✔ Searching government schemes</p>
            <p>✔ Matching benefits</p>
            <p>✔ Preparing recommendations...</p>
          </div>
        )}

        {result && (
          <>
            <div
              className="answer-card"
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
              ℹ️ Recommendations are AI-assisted. Please verify
              eligibility and latest information on the official
              government website before applying.
            </p>
          </>
        )}

      </div>
    </section>
  );
}