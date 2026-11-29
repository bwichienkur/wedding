"use client";

import { useState } from "react";

export function FallbackImage({
  src,
  fallbackSrc,
  alt,
  className,
  style,
}: {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [activeSrc, setActiveSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      style={style}
      onError={() => {
        if (activeSrc !== fallbackSrc) setActiveSrc(fallbackSrc);
      }}
    />
  );
}