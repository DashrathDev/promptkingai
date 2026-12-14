"use client";
import { useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyPrompt({
  text,
  variant = "default",
  label = "Copy Prompt",
  copiedLabel = "Prompt Copied! ✨",
}) {
  const [feedback, setFeedback] = useState(null);
  const copied = feedback?.text === text && feedback.success;
  const error = feedback?.text === text && !feedback.success;
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(
      () => setFeedback(null),
      feedback.success ? 3000 : 4000,
    );
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    if (!text?.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({ text, success: true });
    } catch {
      setFeedback({ text, success: false });
    }
  }

  if (variant === "quick") {
    return (
      <button
        type="button"
        onClick={copy}
        className={`prompt-quick-copy ${copied ? "copied" : ""}`}
        aria-label="Copy prompt formula"
      >
        {copied ? (
          <>
            <Check size={14} />
            <span>COPIED! ✨</span>
          </>
        ) : (
          <>
            <Copy size={14} />
            <span>{label === "Copy Prompt" ? "COPY" : label}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="copy-prompt-wrap">
      <button
        type="button"
        disabled={!text?.trim()}
        className={`button copy-main-btn ${copied ? "copied" : ""}`}
        onClick={copy}
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
        <span>{copied ? copiedLabel : label}</span>
      </button>
      <span className={error ? "copy-status" : "sr-only"} role="status">
        {error
          ? "Clipboard unavailable. Select the text and copy it manually."
          : copied
            ? "Full prompt copied."
            : ""}
      </span>
    </div>
  );
}
