"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiPhone, FiX, FiZoomIn, FiZoomOut } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import FramedImage from "@/components/ui/FramedImage";
import { accentFor } from "@/lib/accents";
import { isRealImage } from "@/lib/images";
import type { Product } from "@/lib/types";

type Props = {
  images: string[];
  current: number;
  setCurrent: (i: number) => void;
  onClose: () => void;
  product: Pick<Product, "articleCode" | "grossWeight" | "netWeight" | "designName" | "purity">;
  /** Same index the card used, so the modal keeps the piece's accent colour. */
  index?: number;
  /** Jump to the previous / next design of the collection. */
  onNavigate?: (dir: 1 | -1) => void;
  position?: string;
};

export default function GalleryModal({ images, current, setCurrent, onClose, product, index = 0, onNavigate, position }: Props) {
  const col = accentFor(index);
  const valid = images.filter(isRealImage);
  const list = valid.length ? valid : [images[0]];
  const idx = Math.min(current, list.length - 1);
  const [dir, setDir] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const stage = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (n: number) => {
      if (list.length < 2) return;
      setZoom(false);
      setDir(n > 0 ? 1 : -1);
      setCurrent((idx + n + list.length) % list.length);
    },
    [idx, list.length, setCurrent],
  );

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return zoom ? setZoom(false) : onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowDown") onNavigate?.(1);
      if (e.key === "ArrowUp") onNavigate?.(-1);
    };
    window.addEventListener("keydown", key);
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [go, onClose, onNavigate, zoom]);

  const g = parseFloat(product.grossWeight);
  const n = parseFloat(product.netWeight);
  const ratio = g > 0 && n > 0 ? Math.min(100, (n / g) * 100) : 0;
  const msg = encodeURIComponent(`Hello, I'm interested in "${product.designName}" (Article ${product.articleCode}).`);

  const track = (e: React.PointerEvent) => {
    if (!zoom || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={product.designName}>
      <div className="absolute inset-0 bg-[#07030f]/90 backdrop-blur-xl" onClick={onClose} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]" style={{ background: `${col.b}33` }} />

      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ ["--a" as string]: col.a, ["--b" as string]: col.b }}
        className="relative z-10 flex max-h-[96svh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[2rem] bg-gradient-to-br from-[#1b0f33] via-[#120a22] to-[#0b0714] shadow-[0_40px_120px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10 sm:rounded-[2rem] md:max-h-[88vh] md:flex-row"
      >
        {/* accent top edge */}
        <div className="absolute inset-x-0 top-0 z-30 h-1" style={{ background: `linear-gradient(90deg, transparent, ${col.b}, ${col.a}, ${col.b}, transparent)` }} />

        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-ivory backdrop-blur-md transition-all hover:rotate-90 hover:text-ink" style={{ ["--hov" as string]: col.a }} onMouseEnter={(e) => (e.currentTarget.style.background = col.a)} onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
          <FiX className="text-lg" />
        </button>

        {/* ===== Image stage ===== */}
        <div className="relative flex shrink-0 flex-col md:min-h-0 md:w-[58%] md:shrink">
          <div
            ref={stage}
            onPointerMove={track}
            onClick={() => setZoom((z) => !z)}
            className={`relative h-[46svh] shrink-0 overflow-hidden md:h-auto md:flex-1 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          >
            {/* spotlight */}
            <div className="absolute inset-0" style={{ background: `radial-gradient(65% 55% at 50% 45%, ${col.b}40, transparent 70%)` }} />

            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={list[idx]}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 70 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -70 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <FramedImage
                  src={list[idx]}
                  alt={product.designName}
                  lazy={false}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out"
                  zoom={zoom}
                  origin={origin}
                />
              </motion.div>
            </AnimatePresence>

            {/* counter + zoom hint */}
            <span className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
              {zoom ? <FiZoomOut /> : <FiZoomIn />} {zoom ? "Click to exit zoom" : "Click to zoom"}
            </span>
            {list.length > 1 && (
              <span className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-full bg-black/55 px-3 py-1 font-display text-lg text-ivory backdrop-blur-md">
                {idx + 1}<span className="text-ivory/50"> / {list.length}</span>
              </span>
            )}

            {list.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous image" className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-ivory backdrop-blur-md transition-all hover:scale-110 hover:text-ink" onMouseEnter={(e) => (e.currentTarget.style.background = col.a)} onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
                  <FiChevronLeft className="text-xl" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next image" className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-ivory backdrop-blur-md transition-all hover:scale-110 hover:text-ink" onMouseEnter={(e) => (e.currentTarget.style.background = col.a)} onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
                  <FiChevronRight className="text-xl" />
                </button>
              </>
            )}
          </div>

          {list.length > 1 && (
            <div className="flex shrink-0 justify-center gap-3 border-t border-white/10 bg-black/30 p-3.5">
              {list.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => {
                    setZoom(false);
                    setDir(i > idx ? 1 : -1);
                    setCurrent(i);
                  }}
                  aria-label={`View image ${i + 1}`}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition-all duration-300 ${i === idx ? "-translate-y-1 scale-105 shadow-lg" : "border-white/10 opacity-60 hover:opacity-100"}`}
                  style={i === idx ? { borderColor: col.a } : undefined}
                >
                  <FramedImage src={src} alt="" padded={false} className="h-full w-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ===== Details ===== */}
        <div data-lenis-prevent="true" className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-6 sm:p-8 md:p-9">
          <div className="flex flex-wrap items-center gap-2.5 pr-12">
            <span className="rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ink" style={{ background: `linear-gradient(120deg, ${col.b}, ${col.a})` }}>
              {product.purity || "Gold"}
            </span>
            <span className="rounded-lg border px-2.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em]" style={{ borderColor: `${col.b}66`, color: col.a, background: `${col.b}14` }}>
              № {product.articleCode}
            </span>
            {position && <span className="ml-auto text-xs text-ivory/40">{position}</span>}
          </div>

          <h2 className="mt-5 font-display text-5xl font-light leading-[1.02] sm:text-6xl" style={{ color: col.a }}>
            {product.designName}
          </h2>

          <div className="my-6 h-px" style={{ background: `linear-gradient(90deg, ${col.b}, transparent)` }} />

          {/* weights */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/50">Gross weight</p>
              <p className="mt-1.5 font-display text-4xl leading-none" style={{ color: col.a }}>
                {product.grossWeight}<span className="ml-1 text-base text-ivory/60">g</span>
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/50">Net weight</p>
              <p className="mt-1.5 font-display text-4xl leading-none text-ivory">
                {product.netWeight}<span className="ml-1 text-base text-ivory/60">g</span>
              </p>
            </div>
          </div>

          {ratio > 0 && (
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-2 flex justify-between text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ivory/50">
                <span>Net-to-gross share</span>
                <span style={{ color: col.a }}>{ratio.toFixed(1)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div initial={{ width: 0 }} animate={{ width: `${ratio}%` }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }} className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${col.b}, ${col.a})` }} />
              </div>
            </div>
          )}

          <ul className="mt-6 space-y-2.5 text-sm text-ivory/65">
            {["Hallmarked & honestly weighed", "Available to view in our showroom", "Made-to-order sizes on request"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full text-[0.6rem] text-ink" style={{ background: col.a }}>✓</span>
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-xs leading-relaxed text-ivory/40">Weights are indicative and may vary slightly between pieces.</p>

          {/* actions */}
          <div className="mt-auto space-y-3 pt-8">
            <a href={`https://wa.me/919795551369?text=${msg}`} target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#0f766e] via-[#16a34a] to-[#4ade80] px-6 py-4 text-[0.75rem] font-bold uppercase tracking-[0.2em] text-white shadow-[0_16px_40px_-14px_#22c55e] transition-transform hover:-translate-y-0.5">
              <FaWhatsapp className="text-xl" /> Enquire on WhatsApp
              <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a href="tel:+919795551369" className="flex items-center justify-center gap-3 rounded-full border px-6 py-3.5 text-[0.72rem] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-white/5" style={{ borderColor: `${col.b}77`, color: col.a }}>
              <FiPhone /> Call the showroom
            </a>

            {onNavigate && (
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button onClick={() => onNavigate(-1)} className="flex items-center gap-2 rounded-full px-4 py-2 text-xs text-ivory/60 transition-colors hover:bg-white/5 hover:text-ivory">
                  <FiChevronLeft /> Previous design
                </button>
                <button onClick={() => onNavigate(1)} className="flex items-center gap-2 rounded-full px-4 py-2 text-xs text-ivory/60 transition-colors hover:bg-white/5 hover:text-ivory">
                  Next design <FiChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
