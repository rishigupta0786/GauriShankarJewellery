"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { fallbackToPlaceholder } from "@/lib/images";
import FramedImage from "@/components/ui/FramedImage";
import type { ItemDetail } from "@/lib/types";

type Props = {
  item: ItemDetail;
  currentImageIndex: number;
  onClose: () => void;
  onEdit: () => void;
  onDelete: (id: string) => void;
  onNextImage: () => void;
  onPrevImage: () => void;
  onSetImageIndex: (index: number) => void;
};

export default function ItemViewModal({ item, currentImageIndex, onClose, onEdit, onDelete, onNextImage, onPrevImage, onSetImageIndex }: Props) {
  const images = [item.imageUrl, item.gallery?.side1, item.gallery?.side2, item.gallery?.side3].filter((i): i is string => !!i && i.trim() !== "");
  const idx = Math.min(currentImageIndex, Math.max(images.length - 1, 0));

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNextImage();
      if (e.key === "ArrowLeft") onPrevImage();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onNextImage, onPrevImage]);

  const specs: [string, string][] = [
    ["Article code", item.articleCode],
    ["Design", item.designName],
    ["Purity", item.purity],
    ["Gross weight", item.grossWeight ? `${item.grossWeight} g` : ""],
    ["Net weight", item.netWeight ? `${item.netWeight} g` : ""],
    ["Added", item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""],
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div onClick={onClose} className="absolute inset-0 bg-ink/85 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        data-lenis-prevent="true" className="relative z-10 grid grid-cols-1 max-h-[92vh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-[2rem] md:overflow-hidden border border-gold/20 bg-ink-2 shadow-2xl md:grid-cols-2"
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-20 rounded-full bg-ink/70 p-2.5 text-ivory backdrop-blur-md hover:bg-gold hover:text-ink"><FiX /></button>

        <div className="relative flex min-h-[40vh] flex-col bg-ink">
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={images[idx]}
                src={images[idx]}
                alt={item.name}
                onError={fallbackToPlaceholder}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 h-full w-full object-contain p-3"
              />
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button onClick={onPrevImage} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/70 p-3 hover:bg-gold hover:text-ink"><FiChevronLeft /></button>
                <button onClick={onNextImage} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ink/70 p-3 hover:bg-gold hover:text-ink"><FiChevronRight /></button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex justify-center gap-2 p-3">
              {images.map((src, i) => (
                <button key={src + i} onClick={() => onSetImageIndex(i)} aria-label={`Image ${i + 1}`} className={`h-14 w-14 overflow-hidden rounded-xl ring-2 transition-all ${i === idx ? "ring-gold" : "opacity-50 ring-transparent hover:opacity-90"}`}>
                  <FramedImage src={src} alt="" padded={false} className="h-full w-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div data-lenis-prevent="true" className="flex flex-col overscroll-contain p-8 md:max-h-[92vh] md:overflow-y-auto">
          <p className="eyebrow">Design details</p>
          <h2 className="mt-3 font-display text-4xl leading-tight">{item.name}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ivory/55">{item.description}</p>
          <div className="hairline my-6" />
          <dl className="grid grid-cols-2 gap-5">
            {specs.map(([k, v]) =>
              v ? (
                <div key={k}>
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-muted">{k}</dt>
                  <dd className="mt-1 font-display text-2xl text-gold-light">{v}</dd>
                </div>
              ) : null,
            )}
          </dl>
          <div className="mt-auto flex gap-3 pt-8">
            <button onClick={onEdit} className="btn btn-gold flex-1 !px-4"><FiEdit2 /> Edit</button>
            <button onClick={() => onDelete(item._id)} className="btn btn-ghost flex-1 !border-red-500/40 !px-4 !text-red-300 hover:!bg-red-500/10"><FiTrash2 /> Delete</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
