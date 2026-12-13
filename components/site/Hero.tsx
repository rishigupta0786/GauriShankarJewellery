"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import Particles from "@/components/Particles";
import RatesBar from "@/components/site/RatesBar";
import { SplitWords } from "@/components/ui/Reveal";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Wait for the intro curtain only on the first visit of a session.
  const [t, setT] = useState(2.3);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a client-only flag set by <Preloader/>
    if (!window.__gsjIntro) setT(0.15);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const leftBirdY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const rightBirdY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 220]);

  const scrollNext = () => {
    const el = document.getElementById("collections");
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-x-clip">
      {/* Atmosphere */}
      <motion.div style={{ y: glowY }} className="absolute left-1/2 top-1/3 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-violet-600/30 blur-[140px]" />
      <div className="absolute inset-0 opacity-70">
        <Particles
          className="h-full w-full"
          particleColors={["#ecd48a", "#c8a24c"]}
          particleCount={260}
          particleSpread={9}
          speed={0.12}
          particleBaseSize={90}
          moveParticlesOnHover={false}
          alphaParticles
          disableRotation={false}
        />
      </div>

      {/* Peacocks (parallax at different speeds) */}
      <motion.div style={{ y: leftBirdY }} className="pointer-events-none absolute -left-10 bottom-10 hidden w-56 opacity-30 lg:block xl:w-72">
        <Image src="/16190.png" alt="" width={300} height={420} />
      </motion.div>
      <motion.div style={{ y: rightBirdY }} className="pointer-events-none absolute -right-10 top-28 hidden w-48 -scale-x-100 opacity-25 lg:block xl:w-64">
        <Image src="/16191.png" alt="" width={300} height={420} />
      </motion.div>

      <div className="relative z-10 mx-auto grid grid-cols-1 w-full max-w-7xl flex-1 items-center gap-12 px-6 pb-14 pt-28 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: t, duration: 0.8 }}
            className="eyebrow mb-6"
          >
            Est. 1951 &nbsp;·&nbsp; Ghazipur
          </motion.p>

          <h1 className="font-display text-[clamp(3rem,8.5vw,7.5rem)] font-light leading-[0.95] tracking-tight">
            <SplitWords text="Where heritage" delay={t + 0.1} />
            <br />
            <span className="italic"><SplitWords text="meets radiance" delay={t + 0.35} wordClassName="text-gold-shimmer" /></span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: t + 0.7, duration: 0.9 }}
            className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-ivory/65 lg:mx-0"
          >
            Four generations of goldsmiths. Handcrafted gold &amp; silver jewellery, made for the moments you carry for a lifetime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: t + 0.9, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button onClick={scrollNext} className="btn btn-gold">Explore collections</button>
            <Link href="/about" className="btn btn-ghost">Our story</Link>
          </motion.div>
        </motion.div>

        {/* Round portrait framed by the rotating ornamental ring */}
        <motion.div
          style={{ y: archY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: t - 0.1, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[min(26rem,52svh)] lg:max-w-[min(34rem,64svh)]"
        >
          <div className="absolute inset-[-4%] rounded-full bg-violet-500/30 blur-[70px]" />

          {/* revolving ring */}
          <motion.div style={{ rotate: ringRotate, scale: ringScale }} className="absolute inset-0">
            <Image src="/ring.png" alt="" fill sizes="(max-width:1024px) 90vw, 36rem" className="animate-spin-slow object-contain drop-shadow-[0_0_40px_rgba(200,162,76,.35)]" />
          </motion.div>

          {/* image sits inside the ring's opening (≈78% of ring diameter) */}
          <div className="absolute left-1/2 top-1/2 aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-gold/50 bg-ink-2 shadow-[inset_0_0_40px_rgba(0,0,0,.6)]">
            <motion.div style={{ scale: imgScale }} className="absolute inset-0">
              <Image src="/aboutHero.webp" alt="Handcrafted gold necklace set" fill priority sizes="(max-width:1024px) 70vw, 28rem" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-3 left-0 z-20 rounded-2xl border border-gold-light/60 bg-gold-gradient px-5 py-3 text-ink shadow-[0_18px_40px_-12px_rgba(200,162,76,.7)] sm:-left-4"
          >
            <p className="font-display text-4xl font-semibold leading-none">75+</p>
            <p className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.22em]">Years of trust</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Live rates */}
      <div className="relative z-20 flex flex-col items-center gap-4 px-4 pb-8">
        <RatesBar className="w-full max-w-xl justify-center" />
        <button onClick={scrollNext} aria-label="Scroll to collections" className="hidden sm:flex animate-float text-gold-light/70 hover:text-gold-light">
          <FiArrowDown />
        </button>
      </div>
    </section>
  );
}
