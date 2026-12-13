"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import CopyPrompt from "./CopyPrompt";

export default function ExpandablePrompt({
  promptText,
  reference,
  variants = [],
  specs = {},
}) {
  const [selected, select] = useState(0);
  const text = selected === 0 ? promptText : variants[selected - 1].prompt;
  const [expanded, setExpanded] = useState(false);

  // If text is short (< 300 characters), no need to collapse
  const isLong = text.length > 300;

  return (
    <div className="prompt-card-wrapper">
      <div className="prompt-card-header">
        <div className="prompt-card-title">
          <span>AI PROMPT</span>
        </div>
        <CopyPrompt key={selected} text={text} copiedLabel="Copied!" />
      </div>

      {variants?.length > 0 && (
        <div
          className="prompt-variants"
          aria-label="Prompt variations"
          role="group"
        >
          {["Original", ...variants.map((v) => v.label)].map((label, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={selected === i}
              onClick={() => {
                select(i);
                setExpanded(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        className={`prompt-text-container ${
          isLong && !expanded ? "collapsed" : "expanded"
        }`}
      >
        <div className="prompt-text">{text}</div>
        {isLong && !expanded && <div className="prompt-fade-overlay" />}
      </div>

      {isLong && (
        <div className="prompt-expand-bar">
          <button
            type="button"
            className="prompt-expand-btn"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                <span>Show Less</span>
                <ChevronUp size={16} />
              </>
            ) : (
              <>
                <span>Show Full Prompt</span>
                <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}

      {/* Quick Specs Chips */}
      {(reference ||
        specs.aspectRatio ||
        specs.camera ||
        specs.lighting ||
        specs.colorGrade) && (
        <div className="prompt-specs-row">
          {reference && <span className="spec-tag">Use a reference photo</span>}
          {specs.aspectRatio && (
            <span className="spec-tag">
              <strong>Aspect Ratio:</strong> {specs.aspectRatio}
            </span>
          )}
          {specs.camera && (
            <span className="spec-tag">
              <strong>Camera / Lens:</strong> {specs.camera}
            </span>
          )}
          {specs.lighting && (
            <span className="spec-tag">
              <strong>Lighting:</strong> {specs.lighting}
            </span>
          )}
          {specs.colorGrade && (
            <span className="spec-tag">
              <strong>Color Tone:</strong> {specs.colorGrade}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
