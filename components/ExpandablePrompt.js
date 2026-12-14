"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  PencilLine,
  RotateCcw,
  Check,
} from "lucide-react";
import styles from "./PromptEditor.module.css";
import CopyPrompt from "./CopyPrompt";

export default function ExpandablePrompt({
  promptText,
  reference,
  variants = [],
  specs = {},
}) {
  const [selected, select] = useState(0);
  const [editing, setEditing] = useState(false);
  const [drafts, setDrafts] = useState({});
  const variant = variants[selected - 1];
  const original = variant?.prompt ?? promptText;
  const text = drafts[selected] ?? original;
  const changed = text !== original;
  function update(value) {
    setDrafts((prev) => ({ ...prev, [selected]: value }));
  }
  const [expanded, setExpanded] = useState(false);

  // If text is short (< 300 characters), no need to collapse
  const isLong = text.length > 300;

  return (
    <div className="prompt-card-wrapper">
      <div className="prompt-card-header">
        <div className="prompt-card-title">
          <span>{changed ? "YOUR EDIT" : "AI PROMPT"}</span>
        </div>
        <CopyPrompt
          key={selected}
          text={text}
          label={changed ? "Copy edit" : "Copy Prompt"}
          copiedLabel="Copied!"
        />
      </div>

      {variants?.length > 0 && (
        <div
          className={"prompt-variants " + styles.variants}
          aria-label="Prompt variations"
          role="group"
        >
          {["Original", ...variants.map((v) => v.label)].map((label, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={selected === i}
              onClick={() => {
                if (!text.trim()) update(original);
                select(i);
                setExpanded(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className={styles.tools}>
        <button
          type="button"
          aria-expanded={editing}
          disabled={editing && !text.trim()}
          onClick={() => {
            setEditing(!editing);
            setExpanded(true);
          }}
        >
          {editing ? <Check size={16} /> : <PencilLine size={16} />}
          {editing ? "Done" : "Edit prompt"}
        </button>
        {changed && (
          <button type="button" onClick={() => update(original)}>
            <RotateCcw size={15} />
            Reset
          </button>
        )}
      </div>
      {editing ? (
        <div key={selected} className={styles.editor}>
          <textarea
            aria-label="Edit prompt text"
            rows={8}
            value={text}
            onChange={(e) => update(e.target.value)}
          />
          <small>
            {text.trim()
              ? "Copy your changes before leaving this page. Edits are temporary."
              : "Enter some text or use Reset to restore this version."}
          </small>
          {changed && (
            <details>
              <summary>Compare with starting text</summary>
              <div>{original}</div>
            </details>
          )}
        </div>
      ) : (
        <div
          className={`prompt-text-container ${
            isLong && !expanded ? "collapsed" : "expanded"
          }`}
        >
          <div className="prompt-text">{text}</div>
          {isLong && !expanded && <div className="prompt-fade-overlay" />}
        </div>
      )}

      {!editing && isLong && (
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
      {!editing &&
        !changed &&
        selected === 0 &&
        (reference ||
          specs.aspectRatio ||
          specs.camera ||
          specs.lighting ||
          specs.colorGrade) && (
          <div className="prompt-specs-row">
            {reference && (
              <span className="spec-tag">Use a reference photo</span>
            )}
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
