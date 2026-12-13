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
          width={900}
          height={1600}
          priority
          sizes="(max-width: 819px) 92vw, 520px"
          onLoad={({ currentTarget: img }) => {
            if (img.naturalHeight) {
              img
                .closest("figure")
                .style.setProperty(
                  "--photo-ratio",
                  String(img.naturalWidth / img.naturalHeight),
                );
            }
          }}
        />
        <span aria-hidden="true">
          <Maximize2 size={18} />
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
        <div className={styles.ambient} aria-hidden="true">
          <img loading="lazy" src={src} alt="" />
        </div>
        <img className={styles.original} loading="lazy" src={src} alt={alt} />
      </dialog>
    </figure>
  );
}
