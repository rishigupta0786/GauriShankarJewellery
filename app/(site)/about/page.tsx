"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiAward, FiHeart, FiUsers } from "react-icons/fi";
import { GiCutDiamond } from "react-icons/gi";
import Counter from "@/components/ui/Counter";
import { Reveal, SplitWords } from "@/components/ui/Reveal";

const values = [
  { icon: <GiCutDiamond />, title: "Excellence", text: "Each piece is meticulously crafted to perfection." },
  { icon: <FiHeart />, title: "Passion", text: "Driven by a love for traditional craftsmanship." },
  { icon: <FiAward />, title: "Heritage", text: "Four generations of jewellery mastery." },
  { icon: <FiUsers />, title: "Community", text: "Supporting local artisans and craftsmen." },
];

const milestones = [
  { year: "1951", title: "Foundation", text: "Late Indradev Seth established our first workshop in Kotwa Narayanpur." },
  { year: "1970", title: "A new home", text: "Late Nageshwar Prasad Seth opened the flagship store in Ghazipur." },
  { year: "2012", title: "Vidya Jewellers", text: "A new branch, led by the elder brother, carried the craft forward." },
  { year: "2024", title: "Gauri Shankar Jewellers", text: "A fresh identity opens in Mahrajganj, Ghazipur." },
];

const stats = [
  { to: 75, suffix: "+", label: "Years" },
  { to: 10000, suffix: "+", label: "Creations" },
  { to: 50, suffix: "+", label: "Artisans" },
  { to: 100, suffix: "%", label: "Satisfaction" },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(heroP, [0, 1], ["0%", "28%"]);
  const titleY = useTransform(heroP, [0, 1], [0, 180]);
  const titleO = useTransform(heroP, [0, 0.7], [1, 0]);

  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: lineP } = useScroll({ target: lineRef, offset: ["start 70%", "end 60%"] });

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative flex min-h-[100svh] items-end overflow-x-clip">
        <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
          <motion.div style={{ y: imgY }} className="absolute inset-0">
            <Image src="/aboutHero.webp" alt="Gauri Shankar Jewellers workshop piece" fill priority sizes="100vw" className="object-cover opacity-50" />
          </motion.div>
        </div>
        <motion.div style={{ y: titleY, opacity: titleO }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-40">
          <p className="eyebrow mb-6">Our story</p>
          <h1 className="font-display text-[clamp(3.5rem,11vw,10rem)] font-light leading-[0.9]">
            <SplitWords text="A legacy of" delay={0.2} />
            <br />
            <span className="italic"><SplitWords text="craftsmanship" delay={0.45} wordClassName="text-gold-shimmer" /></span>
          </h1>
        </motion.div>
      </section>

      {/* Story */}
      <section className="relative py-28 md:py-40">
        <div className="mx-auto grid grid-cols-1 max-w-7xl gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Reveal><p className="eyebrow mb-5">Since 1951</p></Reveal>
            <h2 className="font-display text-5xl font-light leading-[1.05] md:text-6xl">
              <SplitWords text="Where tradition meets" />
              <span className="italic text-gold-light"> <SplitWords text="timeless elegance." delay={0.2} /></span>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-[1.85] text-ivory/70">
            <Reveal>
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold-light">
                Our journey began in 1951 with Late Indradev Seth, our great-grandfather, in Kotwa Narayanpur. This legacy was carried forward by Late Nageshwar Prasad Seth, our grandfather, in Ghazipur. For many years we proudly served our customers as Vidya Jewellers, managed by Mr. Vinod Kumar Verma and his elder son.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                As time progressed and the elder brother pursued a professional career, we decided to take our family&apos;s craftsmanship to a new location with a fresh identity. In 2024 we opened our doors as Gauri Shankar Jewellers. Today the business is led by Mr. Vinod Kumar Verma and his son, Vishal Soni. Though our name and location have evolved, our commitment to purity, trust and the art of fine jewellery remains unchanged.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                We blend time-honoured craftsmanship with contemporary design, creating jewellery that tells a story and becomes a treasured heirloom — every piece reflecting our dedication to excellence, ethical sourcing and the timeless beauty of Indian jewellery.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-x-clip py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-12 px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-5xl text-gold-gradient sm:text-6xl md:text-8xl"><Counter to={s.to} suffix={s.suffix} /></p>
              <p className="eyebrow mt-3 !text-ivory/50">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><p className="eyebrow mb-5">What we stand for</p></Reveal>
          <h2 className="mb-16 font-display text-5xl font-light md:text-7xl">
            <SplitWords text="Our values" />
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-ivory/10 bg-ink-3/60 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/10 blur-2xl transition-all duration-500 group-hover:scale-[2.2]" />
                  <span className="relative mb-12 block text-4xl text-gold">{v.icon}</span>
                  <h3 className="relative font-display text-4xl">{v.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-ivory/55">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline — line draws as you scroll */}
      <section className="relative py-28 md:py-40">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal><p className="eyebrow mb-5 text-center">Our journey</p></Reveal>
          <h2 className="mb-20 text-center font-display text-5xl font-light md:text-7xl"><SplitWords text="Through the decades" /></h2>

          <div ref={lineRef} className="relative">
            <div className="absolute bottom-0 left-4 top-0 w-px bg-ivory/10 md:left-1/2" />
            <motion.div style={{ scaleY: lineP }} className="absolute bottom-0 left-4 top-0 w-px origin-top bg-gold-gradient md:left-1/2" />

            {milestones.map((m, i) => (
              <Reveal key={m.year} x={i % 2 ? 40 : -40} y={0} className={`relative mb-16 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}>
                <span className={`absolute top-6 left-[0.65rem] h-3.5 w-3.5 rounded-full border-2 border-gold bg-ink shadow-[0_0_14px_rgba(200,162,76,.7)] ${i % 2 ? "md:-left-[0.45rem]" : "md:left-auto md:-right-[0.45rem]"}`} />
                <p className="font-display text-6xl italic text-gold-gradient">{m.year}</p>
                <h3 className="mt-1 font-display text-3xl">{m.title}</h3>
                <p className="mt-2 text-ivory/55">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-x-clip py-24 text-center">
        <Reveal>
          <h2 className="font-display text-4xl font-light md:text-6xl">Let&apos;s create something <span className="italic text-gold-gradient">timeless.</span></h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/#collections" className="btn btn-gold">View collections</Link>
            <Link href="/contact" className="btn btn-ghost">Book a visit</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
