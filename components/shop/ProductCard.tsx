"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiMaximize2 } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import FramedImage from "@/components/ui/FramedImage";
import TiltCard from "@/components/ui/TiltCard";
import { isRealImage } from "@/lib/images";
import { accentFor } from "@/lib/accents";
import { useImageShape } from "@/lib/useImageShape";
import type { Product } from "@/lib/types";

export default function ProductCard({ product, onOpen, index = 0 }: { product: Product; onOpen: () => void; index?: number }) {
  const { gallery, designName, purity, grossWeight, netWeight, articleCode } = product;
  const images = [gallery.image, gallery.side1, gallery.side2, gallery.side3].filter(isRealImage);
  const shown = images.length ? images : [gallery.image];
  const [active, setActive] = useState(0);
  // Media box follows the main photo's own shape (clamped), so there's no dead space.
  const shape = useImageShape(shown[0]);
  const c = accentFor(index);

  const g = parseFloat(grossWeight);
  const n = parseFloat(netWeight);
  const ratio = g > 0 && n > 0 ? Math.min(100, (n / g) * 100) : 0;

  const wa = `https://wa.me/919795551369?text=${encodeURIComponent(`Hello, I'm interested in "${designName}" (Article ${articleCode}).`)}`;

  return (
    <TiltCard max={5} className="h-full">
      <article
        onClick={onOpen}
        onMouseLeave={() => setActive(0)}
        style={{ ["--a" as string]: c.a, ["--b" as string]: c.b, ["--sd" as string]: `${(index % 5) * 1.1}s` }}
        className="group card-border relative h-full cursor-pointer rounded-[1.9rem] transition-shadow duration-500 hover:shadow-[0_40px_90px_-30px_var(--b)]"
      >
        <div className="relative flex h-full flex-col overflow-hidden rounded-[1.9rem] bg-gradient-to-b from-ink-3 via-ink-2 to-ink ring-1 ring-ivory/10">
          {/* ---------- Media stage ---------- */}
          <div className="relative overflow-hidden transition-[aspect-ratio] duration-500" style={{ aspectRatio: shape }}>
            {/* coloured spotlight behind the piece */}
            <div
              className="absolute inset-0"
              style={{ background: `radial-gradient(70% 55% at 50% 42%, ${c.b}55, transparent 70%), linear-gradient(180deg, ${c.b}22, transparent 60%)` }}
            />
            <div className="absolute left-1/2 top-[42%] h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl [animation:breathe_5s_ease-in-out_infinite]" style={{ background: `${c.a}30` }} />

            {shown.map((src, i) => (
              <FramedImage
                key={i}
                src={src}
                alt={`${designName} — view ${i + 1}`}
                padded={false}
                className={`absolute inset-0 transition-all duration-[800ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
                imgClassName="transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07] group-hover:-rotate-1"
              />
            ))}
            <div className="sheen" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/20" />

            {/* sparkles */}
            {[
              ["12%", "22%", "0s"],
              ["84%", "30%", ".9s"],
              ["72%", "64%", "1.7s"],
            ].map(([l, t, d]) => (
              <span key={d} className="pointer-events-none absolute text-sm [animation:twinkle_3s_ease-in-out_infinite]" style={{ left: l, top: t, animationDelay: d, color: c.a }}>
                ✦
              </span>
            ))}

            {/* index numeral */}
            <span
              className="pointer-events-none absolute -left-1 top-2 select-none font-display text-[5.5rem] italic leading-none opacity-70 transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-100"
              style={{ WebkitTextStroke: `1px ${c.a}`, color: "transparent" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* purity chip */}
            <span
              className="absolute right-4 top-4 rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ink shadow-lg"
              style={{ background: `linear-gradient(120deg, ${c.b}, ${c.a})` }}
            >
              {purity || "Gold"}
            </span>

            {/* view hint */}
            <span className="absolute right-4 top-16 flex h-10 w-10 translate-x-4 items-center justify-center rounded-full border border-white/25 bg-ink/50 text-ivory opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
              <FiMaximize2 />
            </span>

            {/* thumbnail strip (hover a thumb to preview that angle) */}
            {shown.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2" onClick={(e) => e.stopPropagation()}>
                {shown.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show view ${i + 1}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`h-11 w-11 overflow-hidden rounded-xl border-2 backdrop-blur-md transition-all duration-300 ${
                      i === active ? "-translate-y-1 scale-110 shadow-lg" : "border-white/20 opacity-70 hover:opacity-100"
                    }`}
                    style={i === active ? { borderColor: c.a } : undefined}
                  >
                    <FramedImage src={src} alt="" padded={false} className="h-full w-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ---------- Details ---------- */}
          <div className="flex flex-1 flex-col p-6 pt-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 truncate font-display text-[2rem] leading-tight text-ivory transition-colors duration-500 group-hover:[color:var(--a)]">{designName}</h3>
              <span className="mt-1 shrink-0 rounded-lg border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em]" style={{ borderColor: `${c.b}66`, color: c.a, background: `${c.b}14` }}>
                № {articleCode}
              </span>
            </div>

            {/* weights */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3.5 transition-colors duration-500 group-hover:bg-white/[0.07]">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-muted">Gross</p>
                <p className="mt-1 font-display text-3xl leading-none" style={{ color: c.a }}>
                  {grossWeight}
                  <span className="ml-0.5 text-sm text-ivory/60">g</span>
                </p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3.5 transition-colors duration-500 group-hover:bg-white/[0.07]">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-muted">Net</p>
                <p className="mt-1 font-display text-3xl leading-none text-ivory">
                  {netWeight}
                  <span className="ml-0.5 text-sm text-ivory/60">g</span>
                </p>
              </div>
            </div>

            {/* net-to-gross bar */}
            {ratio > 0 && (
              <div className="mt-4">
                <div className="mb-1.5 flex justify-between text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted">
                  <span>Pure metal share</span>
                  <span style={{ color: c.a }}>{ratio.toFixed(1)}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${ratio}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    className="relative h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${c.b}, ${c.a})` }}
                  >
                    <span className="absolute inset-y-0 right-0 w-8 rounded-full bg-white/60 blur-sm" />
                  </motion.div>
                </div>
              </div>
            )}

            {/* actions */}
            <div className="mt-auto flex items-center gap-3 pt-6">
              <span
                className="relative flex flex-1 items-center justify-between overflow-hidden rounded-full px-5 py-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-ink"
                style={{ background: `linear-gradient(120deg, ${c.b}, ${c.a})` }}
              >
                <span className="relative z-10">View details</span>
                <FiArrowUpRight className="relative z-10 text-lg transition-transform duration-500 group-hover:rotate-45" />
                <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
              </span>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Enquire on WhatsApp"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-xl text-[#25D366] transition-all duration-300 hover:scale-110 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
