"use client";
import Image from "next/image";
import { useState } from "react";

// A CDN outage or an unavailable image optimizer should not hide the original.
export default function PromptImage({ src, alt, ...props }) {
  const [failed, setFailed] = useState(null);
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      unoptimized={failed === src}
      onError={() => setFailed(src)}
    />
  );
}
