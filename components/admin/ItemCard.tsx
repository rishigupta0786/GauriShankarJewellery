"use client";

import { motion } from "framer-motion";
import { FiEye, FiImage } from "react-icons/fi";
import FramedImage from "@/components/ui/FramedImage";
import type { ItemDetail } from "@/lib/types";

export default function ItemCard({ item, onClick, index = 0 }: { item: ItemDetail; onClick: () => void; index?: number }) {
  const facts: [string, string | undefined][] = [
    ["Code", item.articleCode],
    ["Design", item.designName],
    ["Purity", item.purity],
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.04, duration: 0.45 }}
      onClick={onClick}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-ivory/10 bg-ink-2 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_30px_70px_-30px_rgba(200,162,76,.5)]"
    >
      <div className="relative aspect-square overflow-hidden bg-ink-3">
        {item.imageUrl ? (
          <FramedImage src={item.imageUrl} alt={item.name} className="h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-ivory/20"><FiImage className="text-5xl" /></div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2/70 via-transparent to-transparent" />
        <span className="absolute bottom-3 right-3 flex translate-y-2 items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <FiEye /> View
        </span>
      </div>

      <div className="flex grow flex-col p-5">
        <h3 className="truncate font-display text-2xl transition-colors group-hover:text-gold-light">{item.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ivory/45">{item.description}</p>
        <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
          {facts.map(([k, v]) =>
            v ? (
              <div key={k} className="rounded-xl bg-white/[0.04] px-2 py-2 text-center">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-muted">{k}</p>
                <p className="mt-0.5 truncate text-xs font-semibold text-ivory/90">{v}</p>
              </div>
            ) : null,
          )}
        </div>
      </div>
    </motion.article>
  );
}
