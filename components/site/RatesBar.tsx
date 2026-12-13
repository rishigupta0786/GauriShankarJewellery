"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiRefreshCw } from "react-icons/fi";

type Prices = { gold: Record<string, number>; silver: number; updatedAt?: string };

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Live gold / silver rates in INR. Hover (or tap) gold for every karat. */
export default function RatesBar({ className = "" }: { className?: string }) {
  const [prices, setPrices] = useState<Prices | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/metal-prices");
        if (!res.ok) throw new Error(String(res.status));
        setPrices(await res.json());
        setFailed(false);
      } catch {
        setFailed(true);
      }
    };
    load();
    const id = setInterval(load, 300_000);
    return () => clearInterval(id);
  }, []);

  const placeholder = failed ? "Unavailable" : "···";

  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${className}`}>
      {/* GOLD */}
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="glass w-full flex items-center gap-4 rounded-2xl px-5 py-3.5 text-left transition-all duration-500 hover:border-gold/50 hover:shadow-[0_0_40px_-8px_rgba(200,162,76,.55)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
          </span>
          <span>
            <span className="eyebrow block !text-[0.62rem] !tracking-[0.28em]">Gold · 24K / gram</span>
            <span className="font-display text-2xl text-gold-light leading-tight">
              {prices ? fmt(prices.gold["24K"]) : placeholder}
            </span>
          </span>
        </button>

        <AnimatePresence>
          {open && prices && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-full left-0 right-0 sm:right-auto sm:w-72 mb-3 z-30 rounded-2xl border border-gold/30 bg-ink-2/95 backdrop-blur-xl p-5 shadow-2xl"
            >
              <p className="eyebrow !text-[0.6rem] mb-3">Gold rate per gram · India</p>
              {Object.entries(prices.gold).map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between border-b border-white/5 py-2 last:border-0">
                  <span className="font-display text-lg text-ivory/80">{k}</span>
                  <span className="font-display text-xl text-gold-light">{fmt(v)}</span>
                </div>
              ))}
              <p className="mt-3 flex items-center gap-1.5 text-[0.65rem] text-muted">
                <FiRefreshCw className="h-3 w-3" /> Indicative · updates every 5 min
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* SILVER */}
      <div className="glass flex items-center gap-4 rounded-2xl px-5 py-3.5 transition-all duration-500 hover:border-white/30 hover:shadow-[0_0_40px_-8px_rgba(220,220,230,.45)]">
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
        <span>
          <span className="eyebrow block !text-[0.62rem] !tracking-[0.28em] !text-zinc-300">Silver · gram</span>
          <span className="font-display text-2xl text-zinc-100 leading-tight">
            {prices ? fmt(prices.silver) : placeholder}
          </span>
        </span>
      </div>
    </div>
  );
}
