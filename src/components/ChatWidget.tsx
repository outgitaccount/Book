import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import styles from "./ChatWidget.module.css";

/* Clean SVG Icon */
const ChatIcon = ({ className }) => (
  <svg
    className={className}
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"
      fill="currentColor"
    />
  </svg>
);

const ChatWidget = () => {
  const [selectedText, setSelectedText] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedContext, setExpandedContext] = useState(false);

  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => (mountedRef.current = false);
  }, []);

  /* Capture selected text */
  useEffect(() => {
    const handleMouseUp = () => {
      const selection = window.getSelection()?.toString()?.trim();
      if (selection) {
        setSelectedText(selection);
        setIsOpen(true);
      }
    };
    document.addEventListener("mouseup", handleMouseUp);
    return () => document.removeEventListener("mouseup", handleMouseUp);
  }, []);

  /* Send Query */
  const sendQuery = async (customQ = null, force = false) => {
    const q = (customQ ?? question).trim();
    if (!q && !force) return;

    setAnswer("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/query", {
        question: q,
        selected_text: selectedText,
      });

      if (!mountedRef.current) return;
      setAnswer(res.data.answer || "No response.");
    } catch (err) {
      setAnswer("Error connecting to AI assistant.");
    } finally {
      if (!mountedRef.current) return;
      setLoading(false);
      if (customQ) setQuestion("");
    }
  };

  /* Auto-run for selected text */
  useEffect(() => {
    if (!selectedText) return;
    const t = setTimeout(() => {
      sendQuery("Explain this selected text:", true);
    }, 150);
    return () => clearTimeout(t);
  }, [selectedText]);

  const preview =
    selectedText.length > 120
      ? selectedText.slice(0, 120) + "…"
      : selectedText;

  return (
    <>
      {!isOpen && (
        <button className={styles.toggleBtn} onClick={() => setIsOpen(true)}>
          <ChatIcon className={styles.toggleIcon} />
        </button>
      )}

      <div className={`${styles.chatWidget} ${isOpen ? styles.open : ""}`}>
        {/* HEADER */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <ChatIcon className={styles.headerIcon} />
            <span className={styles.headerTitle}>Textbook Assistant</span>
          </div>
          <button className={styles.iconBtn} onClick={() => setIsOpen(false)}>
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className={styles.body}>
          <div className={styles.messagesArea}>
            {/* Context */}
            {selectedText && (
              <div
                className={styles.contextCard}
                onClick={() => setExpandedContext(!expandedContext)}
              >
                <div className={styles.contextLabel}>Context</div>
                <div className={styles.contextText}>
                  {expandedContext ? selectedText : preview}
                </div>
                <div className={styles.contextHint}>
                  {expandedContext ? "Click to collapse" : "Click to expand"}
                </div>
              </div>
            )}

            {/* Response */}
            <div className={styles.responseArea}>
              {loading ? (
                <div className={styles.loadingRow}>
                  <div className={styles.spinner} />
                  <div className={styles.loadingText}>Thinking...</div>
                </div>
              ) : answer ? (
                <div className={styles.answer}>{answer}</div>
              ) : (
                <div className={styles.placeholder}>
                  👋 Select text to get AI explanation or ask anything below.
                </div>
              )}
            </div>
          </div>

          {/* INPUT BAR */}
          <div className={styles.inputBar}>
            <input
              className={styles.input}
              placeholder="Ask a follow-up question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendQuery()}
            />

            <button
              className={styles.sendBtn}
              onClick={() => sendQuery()}
              disabled={loading}
            >
              {loading ? "…" : "Ask"}
            </button>

            <button
              className={styles.quickBtn}
              onClick={() =>
                sendQuery(
                  selectedText
                    ? "Summarize this selected text:"
                    : "Summarize the chapter:",
                  true
                )
              }
            >
              Summarize
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;
