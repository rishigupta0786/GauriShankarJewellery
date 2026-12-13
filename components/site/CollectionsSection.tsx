"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { useCollections } from "@/lib/useCollections";
import FramedImage from "@/components/ui/FramedImage";
import { accentFor } from "@/lib/accents";
import { Reveal, SplitWords } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import type { Collection } from "@/lib/types";

function CollectionCard({ c, i }: { c: Collection; i: number }) {
  const col = accentFor(i);

  return (
    <Reveal delay={(i % 3) * 0.1} className="h-full">
      <TiltCard max={5} className="h-full">
        <Link
          href={`/catalogue/${c._id}?title=${encodeURIComponent(c.title)}`}
          style={{ ["--a" as string]: col.a, ["--b" as string]: col.b, ["--sd" as string]: `${(i % 5) * 1.1}s` }}
          className="group card-border relative block h-full rounded-[2rem] transition-shadow duration-500 hover:shadow-[0_40px_90px_-30px_var(--b)]"
        >
          <div className="relative clip-round flex h-full flex-col rounded-[2rem] bg-gradient-to-b from-ink-3 via-ink-2 to-ink ring-1 ring-ivory/10">
            {/* ---- cover: identical square for every collection ---- */}
            <div className="relative aspect-square overflow-hidden">
              <div className="absolute inset-0" style={{ background: `radial-gradient(70% 60% at 50% 42%, ${col.b}55, transparent 70%), linear-gradient(180deg, ${col.b}25, transparent 65%)` }} />
              <div className="absolute left-1/2 top-[42%] h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl [animation:breathe_5s_ease-in-out_infinite]" style={{ background: `${col.a}30` }} />

              <FramedImage src={c.imageUrl} alt={c.title} className="absolute inset-0" imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
              <div className="sheen" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />

              {[["14%", "24%", "0s"], ["82%", "32%", ".9s"], ["70%", "66%", "1.7s"]].map(([l, t, d]) => (
                <span key={d} className="pointer-events-none absolute text-sm [animation:twinkle_3s_ease-in-out_infinite]" style={{ left: l, top: t, animationDelay: d, color: col.a }}>✦</span>
              ))}

              <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-ink/50 px-3.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.22em] backdrop-blur-md" style={{ color: col.a }}>
                № {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {/* ---- details: fixed height so every card matches ---- */}
            <div className="relative flex min-h-[10.5rem] flex-col px-5 pb-6 pt-9 sm:h-[10.5rem] sm:px-6">
              <span
                className="absolute -top-7 right-6 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-ink shadow-[0_14px_30px_-10px_var(--b)] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${col.b}, ${col.a})` }}
              >
                <FiArrowUpRight />
              </span>

              <h3 className="line-clamp-2 break-words pr-14 font-display text-3xl leading-[1.05] sm:line-clamp-1 sm:truncate sm:text-[2.1rem] sm:leading-none text-ivory transition-colors duration-500 group-hover:[color:var(--a)]">{c.title}</h3>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ivory/60">{c.subtitle || "Explore the collection"}</p>
              <span className="mt-auto flex items-center gap-3 pt-4 text-[0.62rem] font-bold uppercase tracking-[0.24em]" style={{ color: col.a }}>
                Explore collection
                <span className="h-px w-8 transition-all duration-500 group-hover:w-16" style={{ background: col.a }} />
              </span>
            </div>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  );
}

export default function CollectionsSection() {
  const { collections, loading, error, refetch } = useCollections();

  return (
    <section id="collections" className="relative py-28 md:py-40 overflow-x-clip">
      <div className="absolute left-0 top-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-5">The collections</p></Reveal>
            <h2 className="font-display text-5xl font-light leading-[1.02] md:text-7xl">
              <SplitWords text="Crafted to be" />
              <br />
              <span className="italic"><SplitWords text="cherished." delay={0.2} wordClassName="text-gold-gradient" /></span>
            </h2>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-ivory/60 leading-relaxed">
              Every design begins at the bench of a master artisan. Browse our signature collections — weights, purity and article codes included.
            </p>
          </Reveal>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div key={n} className="aspect-[4/5] animate-pulse rounded-[1.75rem] bg-ink-3" />
            ))}
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-ivory/80">{error}</p>
            <button onClick={() => refetch(true)} className="btn btn-ghost mt-6">Try again</button>
          </div>
        ) : collections.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-4xl italic text-ivory/70">New collections arriving soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {collections.map((c, i) => (
              <CollectionCard key={c._id} c={c} i={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
