"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiAward, FiHeart, FiShield, FiStar } from "react-icons/fi";
import Counter from "@/components/ui/Counter";
import { Reveal, SplitWords } from "@/components/ui/Reveal";

const stats = [
  { to: 75, suffix: "+", label: "Years of legacy" },
  { to: 4, suffix: "", label: "Generations" },
  { to: 10000, suffix: "+", label: "Creations" },
  { to: 100, suffix: "%", label: "Satisfaction" },
];

const promises = [
  { icon: <FiShield />, title: "Certified purity", text: "Every piece is honestly weighed and hallmarked — what you see is what you own." },
  { icon: <FiAward />, title: "Master craft", text: "Handmade by artisans who learnt the trade at the same bench for decades." },
  { icon: <FiHeart />, title: "Made to be gifted", text: "Weddings, festivals, milestones — jewellery with a story worth passing on." },
  { icon: <FiStar />, title: "Fair & transparent", text: "Clear gross and net weights on every design. No surprises at the counter." },
];

export default function HeritageSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const ringRot = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <>
      {/* Heritage — full-bleed parallax */}
      <section ref={ref} className="relative overflow-x-clip py-32 md:py-48">
        <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]">
          <motion.div style={{ y: bgY }} className="absolute inset-0">
            <Image src="/aboutHero.webp" alt="" fill sizes="100vw" className="object-cover opacity-25" />
          </motion.div>
        </div>
        <motion.div style={{ rotate: ringRot }} className="absolute -right-48 top-10 hidden w-[36rem] opacity-20 md:block">
          <Image src="/ring.png" alt="" width={600} height={600} />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <Reveal><p className="eyebrow mb-6">Our heritage</p></Reveal>
          <h2 className="font-display text-5xl font-light leading-[1.05] md:text-8xl">
            <SplitWords text="Since 1951," />
            <br />
            <span className="italic"><SplitWords text="four generations" delay={0.2} wordClassName="text-gold-shimmer" /></span>
            <br />
            <SplitWords text="of trust." delay={0.4} />
          </h2>
          <Reveal delay={0.3}>
            <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-ivory/65">
              From a small workshop in Kotwa Narayanpur to our showroom in Mahrajganj, Ghazipur — the name has changed, the promise of purity has not.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <Link href="/about" className="btn btn-ghost mt-10">Read our story</Link>
          </Reveal>

          <div className="mt-24 grid grid-cols-2 gap-y-12 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <p className="font-display text-5xl text-gold-gradient sm:text-6xl md:text-7xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="eyebrow mt-3 !text-ivory/50 !tracking-[0.25em]">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promises — ivory contrast section */}
      <section className="relative py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 max-w-2xl">
            <Reveal><p className="eyebrow mb-5">Our promise</p></Reveal>
            <h2 className="font-display text-5xl font-light leading-[1.05] md:text-6xl">
              <SplitWords text="Jewellery you can" />
              <span className="italic text-gold-light"> <SplitWords text="trust completely." delay={0.2} /></span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} y={30} className="group bg-ink-2/80 p-8 backdrop-blur-sm transition-colors duration-500 hover:bg-ink-3">
                <span className="mb-10 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-2xl text-gold transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  {p.icon}
                </span>
                <h3 className="font-display text-3xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-x-clip py-28 text-center md:py-40">
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl px-6">
          <Reveal><p className="font-script text-6xl text-gold-light md:text-8xl">Visit us</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-6xl">
              Come find the piece that feels like <span className="italic text-gold-gradient">yours.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn btn-gold">Get in touch</Link>
              <a href="https://wa.me/919795551369" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">WhatsApp us</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
