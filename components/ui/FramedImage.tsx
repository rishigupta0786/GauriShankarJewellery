"use client";

import { fallbackToPlaceholder, imageOrPlaceholder } from "@/lib/images";

type Props = {
  src?: string | null;
  alt: string;
  /** Sizing / aspect-ratio classes for the frame, e.g. "aspect-square". */
  className?: string;
  /** Extra classes for the foreground image (hover zoom etc.). */
  imgClassName?: string;
  /** Inner breathing room so jewellery never touches the edge. */
  padded?: boolean;
  lazy?: boolean;
  /** Magnify the foreground photo around `origin` (e.g. "30% 60%"). */
  zoom?: boolean;
  origin?: string;
};

/**
 * Uniform image frame: the whole picture is always visible (object-contain) and the
 * gaps are filled by a blurred copy of the same photo — so every card looks consistent
 * whatever the photo's shape, and nothing is cropped or spills outside.
 */
export default function FramedImage({ src, alt, className = "", imgClassName = "", padded = true, lazy = true, zoom = false, origin = "50% 50%" }: Props) {
  const url = imageOrPlaceholder(src);
  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} isolate overflow-hidden bg-ink-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt="" aria-hidden onError={fallbackToPlaceholder} loading={lazy ? "lazy" : "eager"} className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover opacity-50 blur-2xl saturate-150" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={alt} onError={fallbackToPlaceholder} loading={lazy ? "lazy" : "eager"} className={`h-full w-full object-contain ${padded ? "p-[6%]" : ""} ${imgClassName}`} style={zoom ? { transform: "scale(2.2)", transformOrigin: origin } : undefined} />
    </div>
  );
}
