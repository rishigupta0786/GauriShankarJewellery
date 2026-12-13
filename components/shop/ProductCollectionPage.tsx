"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FiArrowLeft, FiSearch, FiX } from "react-icons/fi";
import ProductCard from "@/components/shop/ProductCard";
import GalleryModal from "@/components/shop/GalleryModal";
import { Reveal, SplitWords } from "@/components/ui/Reveal";
import type { Product } from "@/lib/types";

type SortKey = "" | "name" | "weight";

export default function ProductCollectionPage({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("");
  const [asc, setAsc] = useState(true);
  const [purity, setPurity] = useState("all");
  const [open, setOpen] = useState<Product | null>(null);
  const [current, setCurrent] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const purities = useMemo(() => Array.from(new Set(products.map((p) => p.purity.trim()).filter(Boolean))), [products]);

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    let r = products.filter(
      (p) =>
        (purity === "all" || p.purity.trim() === purity) &&
        (!q || p.designName.toLowerCase().includes(q) || p.articleCode.toLowerCase().includes(q)),
    );
    if (sortBy) {
      r = [...r].sort((a, b) => {
        const d = sortBy === "name" ? a.designName.localeCompare(b.designName) : parseFloat(a.netWeight) - parseFloat(b.netWeight);
        return asc ? d : -d;
      });
    }
    return r;
  }, [products, search, sortBy, asc, purity]);

  const toggleSort = (k: Exclude<SortKey, "">) => {
    if (sortBy === k) setAsc(!asc);
    else {
      setSortBy(k);
      setAsc(true);
    }
  };
  const clear = () => {
    setSearch("");
    setSortBy("");
    setAsc(true);
    setPurity("all");
  };

  const chip = (active: boolean) =>
    `rounded-full border px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-all ${
      active ? "border-gold bg-gold text-ink" : "border-ivory/15 text-ivory/70 hover:border-gold/60 hover:text-gold-light"
    }`;

  return (
    <>
      <section ref={heroRef} className="relative overflow-x-clip pb-16 pt-40 text-center md:pt-52">
        <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[130px]" />
        <motion.div style={{ y: titleY, opacity: titleOpacity }} className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <Link href="/#collections" className="eyebrow inline-flex items-center gap-2 hover:text-gold-light transition-colors">
              <FiArrowLeft /> All collections
            </Link>
          </Reveal>
          <h1 className="mt-8 font-display text-[clamp(3.2rem,10vw,8rem)] font-light italic leading-[0.95]">
            <SplitWords text={title} delay={0.1} wordClassName="text-gold-shimmer" />
          </h1>
          {subtitle && (
            <Reveal delay={0.4}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/60">{subtitle}</p>
            </Reveal>
          )}
          <div className="hairline mx-auto mt-10 w-48" />
        </motion.div>
      </section>

      {/* Sticky toolbar */}
      <div className="sticky top-[4.5rem] z-30 px-4">
        <div className="glass-solid mx-auto flex max-w-4xl flex-col !bg-[#150b27] shadow-[0_18px_40px_-12px_rgba(0,0,0,.8)] items-stretch gap-3 rounded-3xl p-3 sm:flex-row sm:items-center sm:rounded-full">
          <div className="relative flex-1">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gold" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by design or article code"
              className="w-full rounded-full bg-transparent py-3 pl-12 pr-10 text-sm text-ivory placeholder:text-ivory/35 outline-none"
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-ivory/50 hover:text-ivory">
                <FiX />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button onClick={() => toggleSort("name")} className={`${chip(sortBy === "name")} flex-1 sm:flex-none`}>
              Name {sortBy === "name" && (asc ? "↑" : "↓")}
            </button>
            <button onClick={() => toggleSort("weight")} className={`${chip(sortBy === "weight")} flex-1 sm:flex-none`}>
              Weight {sortBy === "weight" && (asc ? "↑" : "↓")}
            </button>
          </div>
        </div>
      </div>

      <section className="relative mx-auto min-h-[50vh] max-w-7xl px-6 py-16">
        {purities.length > 1 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {["all", ...purities].map((pu) => (
              <button key={pu} onClick={() => setPurity(pu)} className={chip(purity === pu)}>
                {pu === "all" ? "All pieces" : pu}
              </button>
            ))}
          </div>
        )}

        <div className="mb-8 flex items-center justify-between text-sm text-muted">
          <p>
            Showing <span className="text-gold-light">{list.length}</span> of {products.length} piece{products.length !== 1 ? "s" : ""}
          </p>
          {(search || sortBy || purity !== "all") && (
            <button onClick={clear} className="text-gold-light hover:text-white transition-colors">Clear filters</button>
          )}
        </div>

        <AnimatePresence mode="popLayout">
          {list.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {list.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 60, scale: 0.96, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard
                    product={p}
                    index={products.indexOf(p)}
                    onOpen={() => {
                      setCurrent(0);
                      setOpen(p);
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
              <p className="font-display text-4xl italic text-ivory/75">
                {products.length === 0 ? "Pieces for this collection are coming soon." : "Nothing matches your search."}
              </p>
              {products.length > 0 && (
                <button onClick={clear} className="btn btn-ghost mt-8">Reset filters</button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <AnimatePresence>
        {open && (
          <GalleryModal
            index={Math.max(0, products.indexOf(open))}
            position={`${Math.max(0, list.findIndex((p) => p.id === open.id)) + 1} / ${list.length}`}
            onNavigate={(dir) => {
              const at = list.findIndex((p) => p.id === open.id);
              if (!list.length) return;
              setCurrent(0);
              setOpen(list[(at + dir + list.length) % list.length]);
            }}
            images={[open.gallery.image, open.gallery.side1, open.gallery.side2, open.gallery.side3]}
            current={current}
            setCurrent={setCurrent}
            onClose={() => setOpen(null)}
            product={open}
          />
        )}
      </AnimatePresence>
    </>
  );
}
