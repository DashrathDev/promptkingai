"use client";
import Image from "./PromptImage";
import { Maximize2, X } from "lucide-react";
import { useRef } from "react";
import styles from "./reference.module.css";

export default function ReferencePhoto({ src, alt }) {
  const dialog = useRef(null);
  return (
    <figure className={styles.figure}>
      <button
        type="button"
        className={styles.preview}
        aria-label="View full image"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 760px) 92vw, 490px"
        />
        <span>
          <Maximize2 size={15} aria-hidden /> Full image
        </span>
      </button>
      <figcaption>Style reference · Your result may vary</figcaption>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label="Full reference image"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <button
          type="button"
          aria-label="Close full image"
          onClick={() => dialog.current.close()}
        >
          <X size={24} />
        </button>
        <img loading="lazy" src={src} alt={alt} />
      </dialog>
    </figure>
  );
}
