"use client";

import { useEffect, useState } from "react";

/**
 * Width/height of an image (clamped), so a card's media box can match the photo's own
 * shape instead of leaving dead space. Starts at `fallback` until the image has loaded.
 */
export function useImageShape(src?: string | null, min = 0.75, max = 1.6, fallback = 1) {
  const [shape, setShape] = useState(fallback);
  useEffect(() => {
    if (!src) return;
    let alive = true;
    const im = new window.Image();
    im.onload = () => {
      if (alive && im.naturalWidth && im.naturalHeight) {
        setShape(Math.min(max, Math.max(min, im.naturalWidth / im.naturalHeight)));
      }
    };
    im.src = src;
    return () => {
      alive = false;
    };
  }, [src, min, max]);
  return shape;
}
