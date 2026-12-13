"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./footer.module.css";

export default function FooterGroup({ title, icon, children }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.group}>
      <h2 className={styles.heading}>
        {icon}
        {title}
      </h2>
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {icon}
        {title}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <ul id={id} className={styles.links}>
        {children}
      </ul>
    </div>
  );
}
