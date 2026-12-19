"use client";

import { useState } from "react";

/** A photograph with a quiet stand-in while it loads or if it cannot be reached. */
export function Photo({ src, alt, className = "", eager = false, sizes }: { src?: string | null; alt: string; className?: string; eager?: boolean; sizes?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-[linear-gradient(135deg,#e4dccd,#d6ccb8_55%,#c9bda4)] ${className}`}>
        <span aria-hidden="true" className="display text-4xl text-brass/50">J<span className="mx-2 inline-block h-8 w-px translate-y-1 bg-brass/50" />L</span>
      </div>
    );
  }
  // Guesty's image host already resizes and re-encodes, so a plain img with lazy loading is the lightest path.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} sizes={sizes} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
