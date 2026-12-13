"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight, FiEdit2, FiImage, FiTrash2 } from "react-icons/fi";
import FramedImage from "@/components/ui/FramedImage";
import { accentFor } from "@/lib/accents";
import { useImageShape } from "@/lib/useImageShape";
import type { Collection } from "@/lib/types";

type Props = {
  item: Collection;
  index: number;
  onOpen: () => void;
  onEdit: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
};

export default function CollectionCard({ item, index, onOpen, onEdit, onDelete }: Props) {
  const c = accentFor(index);
  const shape = useImageShape(item.imageUrl, 0.85, 1.35, 1);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.5 }}
      onClick={onOpen}
      style={{ ["--a" as string]: c.a, ["--b" as string]: c.b, ["--sd" as string]: `${(index % 5) * 1.1}s` }}
      className="group card-border relative cursor-pointer rounded-[1.75rem] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_var(--b)]"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-ink-3 via-ink-2 to-ink ring-1 ring-ivory/10">
        <div className="relative overflow-hidden" style={{ aspectRatio: shape }}>
          <div className="absolute inset-0" style={{ background: `radial-gradient(70% 60% at 50% 40%, ${c.b}55, transparent 70%)` }} />
          {item.imageUrl ? (
            <FramedImage src={item.imageUrl} alt={item.title} padded={false} className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-ivory/20"><FiImage className="text-5xl" /></div>
          )}
          <div className="sheen" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />

          <span className="absolute left-3 top-3 rounded-full px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-ink" style={{ background: `linear-gradient(120deg, ${c.b}, ${c.a})` }}>
            № {String(index + 1).padStart(2, "0")}
          </span>

          <div className="absolute right-3 top-3 flex gap-2 sm:translate-y-1 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            <button onClick={onEdit} title="Edit" aria-label="Edit collection" className="rounded-full bg-ink/85 p-2.5 text-gold-light backdrop-blur-md hover:bg-gold hover:text-ink"><FiEdit2 /></button>
            <button onClick={onDelete} title="Delete" aria-label="Delete collection" className="rounded-full bg-ink/85 p-2.5 text-red-300 backdrop-blur-md hover:bg-red-600 hover:text-white"><FiTrash2 /></button>
          </div>
        </div>

        <div className="p-5">
          <h3 className="truncate font-display text-3xl transition-colors group-hover:[color:var(--a)]">{item.title}</h3>
          <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm text-ivory/55">{item.subtitle}</p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="relative flex flex-1 items-center justify-between overflow-hidden rounded-full px-4 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ink" style={{ background: `linear-gradient(120deg, ${c.b}, ${c.a})` }}>
              <span className="relative z-10">Manage designs</span>
              <FiArrowUpRight className="relative z-10 text-base transition-transform duration-500 group-hover:rotate-45" />
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
            </span>
          </div>
          <p className="mt-3 text-[0.65rem] text-muted">Added {new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
        </div>
      </div>
    </motion.article>
  );
}
