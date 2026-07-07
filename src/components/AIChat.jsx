import { useState } from "react";
import {
  Bot,
  Mic,
  SendHorizontal,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import { askGemini } from "../services/gemini";

export default function AIChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "ai",
      text: "👋 Hello! I'm CivicBuddy AI. I can explain government services, help with documents, recommend schemes, and generate complaints.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (!question.trim()) return;

    const userQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await askGemini(userQuestion);

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: response,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "⚠️ Sorry, something went wrong while contacting Gemini.",
        },
      ]);
    }

    setLoading(false);
  }

  // Voice feature placeholder
  function startListening() {
    alert(
      "🎤 Voice Assistant is Coming Soon!\n\nThis feature will be available in the next version."
    );
  }

  function clearChat() {
    setMessages([
      {
        type: "ai",
        text: "👋 Hello! I'm CivicBuddy AI. Ask me anything about government services.",
      },
    ]);
    setQuestion("");
  }

  return (
    <section id="chat">
      <div className="glass-panel chat-shell">
        <div className="chat-header">
          <div>
            <div className="chat-title">
              <Bot size={18} />
              Ask CivicBuddy
            </div>

            <p className="chat-subtitle">
              AI-powered assistance for government services, complaints and
              documents.
            </p>
          </div>

          <div className="hero-badge">
            <Sparkles size={14} />
            Live AI
          </div>
        </div>

        {/* Quick Prompt Buttons */}

        <div className="prompt-row">
          {[
            {
              label: "Passport",
              value: "How do I apply for an Indian Passport?",
            },
            {
              label: "Address Update",
              value: "I shifted to another city.",
            },
            {
              label: "Government Scheme",
              value: "Explain PMAY scheme.",
            },
            {
              label: "Complaint",
              value: "Generate a complaint for a pothole outside my college.",
            },
          ].map((prompt) => (
            <button
              key={prompt.label}
              className="prompt-chip"
              onClick={() => setQuestion(prompt.value)}
            >
              {prompt.label}
            </button>
          ))}
        </div>

        {/* Chat Window */}

        <div className="chat-window">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`chat-bubble ${msg.type}`}
            >
              <div className="chat-avatar">
                {msg.type === "user" ? (
                  <UserRound size={15} />
                ) : (
                  <Bot size={15} />
                )}
              </div>

              <div className="chat-text">{msg.text}</div>
            </div>
          ))}

          {loading && (
            <div className="chat-bubble ai">
              <div className="chat-avatar">
                <Bot size={15} />
              </div>

              <div className="chat-text">
                🤖 CivicBuddy is thinking...
              </div>
            </div>
          )}
        </div>

        {/* Input */}

        <textarea
          placeholder="Ask your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleAsk();
            }
          }}
        />

        {/* Buttons */}

        <div className="hero-actions">
          <button className="btn" onClick={handleAsk}>
            <SendHorizontal size={16} />
            Ask AI
          </button>

          <button
            className="btn-secondary"
            onClick={startListening}
          >
            <Mic size={16} />
            Coming Soon
          </button>

          <button
            className="btn-secondary"
            onClick={clearChat}
          >
            <Trash2 size={16} />
            Clear
          </button>
        </div>
      </div>
    </section>
  );
}