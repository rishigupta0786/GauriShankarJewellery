"use client";

import Image from "next/image";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMapPin, FiMessageSquare } from "react-icons/fi";
import type { ReactNode } from "react";
import { Reveal, SplitWords } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { CONTACT } from "@/components/site/Footer";

type Channel = {
  name: string;
  tag: string;
  detail: string;
  href: string;
  icon: ReactNode;
  gradient: string;
  glow: string;
  dark?: boolean;
  external?: boolean;
};

const primary: Channel[] = [
  {
    name: "WhatsApp",
    tag: "Fastest reply",
    detail: "Chat with us about any design",
    href: CONTACT.whatsapp,
    icon: <FaWhatsapp />,
    gradient: "linear-gradient(120deg,#0f766e 0%,#16a34a 45%,#4ade80 100%)",
    glow: "#22c55e",
    external: true,
  },
  {
    name: "Call us",
    tag: "Speak to the showroom",
    detail: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phone}`,
    icon: <FaPhoneAlt />,
    gradient: "linear-gradient(120deg,#a67c24 0%,#ecd48a 55%,#c8a24c 100%)",
    glow: "#c8a24c",
    dark: true,
  },
  {
    name: "Send an SMS",
    tag: "Prefer text?",
    detail: "We'll text you right back",
    href: `sms:${CONTACT.phone}`,
    icon: <FiMessageSquare />,
    gradient: "linear-gradient(120deg,#4338ca 0%,#7c3aed 50%,#a78bfa 100%)",
    glow: "#8b5cf6",
    external: false,
  },
];

const social: Channel[] = [
  {
    name: "Instagram",
    tag: "Follow our latest designs",
    detail: "@gaurishankar_jewellers1569",
    href: CONTACT.instagram,
    icon: <FaInstagram />,
    gradient: "linear-gradient(45deg,#f59e0b 0%,#ec4899 50%,#7c3aed 100%)",
    glow: "#ec4899",
    external: true,
  },
  {
    name: "Facebook",
    tag: "Join our community",
    detail: "Gauri Shankar Jewellers",
    href: CONTACT.facebook,
    icon: <FaFacebookF />,
    gradient: "linear-gradient(120deg,#1e3a8a 0%,#1877f2 60%,#60a5fa 100%)",
    glow: "#3b82f6",
    external: true,
  },
];

function Tile({ c, big = false }: { c: Channel; big?: boolean }) {
  const text = c.dark ? "text-ink" : "text-white";
  return (
    <TiltCard max={big ? 4 : 6}>
      <a
        href={c.href}
        target={c.external ? "_blank" : undefined}
        rel={c.external ? "noopener noreferrer" : undefined}
        style={{ background: c.gradient, ["--g" as string]: c.glow }}
        className={`group relative flex items-center gap-5 overflow-hidden rounded-[1.75rem] p-5 shadow-[0_18px_50px_-22px_var(--g)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_-20px_var(--g)] sm:gap-6 sm:p-6 ${text}`}
      >
        {/* light sweep */}
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 blur-md transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100" />
        {/* soft orbs */}
        <span className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-150" />
        <span className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-black/15 blur-2xl" />

        <span className={`relative flex shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/40 backdrop-blur-md transition-all duration-500 group-hover:rotate-[8deg] group-hover:scale-110 ${big ? "h-20 w-20 text-4xl" : "h-16 w-16 text-3xl"}`}>
          {c.icon}
          <span className="absolute inset-0 animate-ping rounded-2xl bg-white/20 [animation-duration:2.8s]" />
        </span>

        <span className="relative min-w-0 flex-1">
          <span className={`block text-[0.62rem] font-bold uppercase tracking-[0.26em] ${c.dark ? "text-ink/60" : "text-white/70"}`}>{c.tag}</span>
          <span className={`block font-display leading-none ${big ? "mt-1.5 text-5xl" : "mt-1.5 text-4xl"}`}>{c.name}</span>
          <span className={`mt-2 block truncate text-sm ${c.dark ? "text-ink/75" : "text-white/85"}`}>{c.detail}</span>
        </span>

        <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-500 group-hover:rotate-45 ${c.dark ? "border-ink/30 group-hover:bg-ink group-hover:text-gold-light" : "border-white/50 group-hover:bg-white group-hover:text-ink"}`}>
          <FiArrowUpRight />
        </span>
      </a>
    </TiltCard>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-x-clip pb-10 pt-40 text-center md:pt-48">
        <div className="absolute left-1/2 top-10 h-96 w-[min(36rem,100%)] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[130px]" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal><p className="eyebrow mb-6">Contact</p></Reveal>
          <h1 className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-light leading-[0.95]">
            <SplitWords text="Let's" delay={0.1} />
            <span className="italic"><SplitWords text="talk." delay={0.25} wordClassName="text-gold-shimmer" /></span>
          </h1>
          <Reveal delay={0.4}>
            <p className="mx-auto mt-6 max-w-lg text-lg text-ivory/65">Reach us the way that&apos;s easiest for you — we&apos;re always happy to help you find the perfect piece.</p>
          </Reveal>
        </div>
      </section>

      {/* Main: visiting card + quick actions */}
      <section className="relative pb-10">
        <div className="mx-auto grid grid-cols-1 max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Visiting card */}
          <Reveal x={-40} y={0} className="mx-auto w-full max-w-md">
            <TiltCard max={9}>
              <div className="relative">
                <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-gold/30 via-violet-600/30 to-transparent blur-3xl" />
                <a href="/visiting_card.png" target="_blank" rel="noopener noreferrer" aria-label="Open our visiting card" className="group relative block rounded-[2rem] bg-gradient-to-br from-gold-light via-gold to-gold-deep p-[3px] shadow-[0_40px_90px_-30px_rgba(200,162,76,.6)]">
                  <div className="relative overflow-hidden rounded-[1.85rem] bg-ink">
                    <Image src="/visiting_card.png" alt="Gauri Shankar Jewellers visiting card" width={800} height={800} className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold-light backdrop-blur-md">
                      View full size <FiArrowUpRight />
                    </span>
                  </div>
                </a>
              </div>
            </TiltCard>
            <p className="mt-6 text-center font-script text-3xl text-gold-light">Our visiting card</p>
          </Reveal>

          {/* Quick actions */}
          <div className="space-y-5">
            {primary.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.1} x={40} y={0}>
                <Tile c={c} big={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="relative py-10">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-8 flex items-center gap-4">
              <span className="hairline w-16" />
              <p className="eyebrow">Follow along</p>
              <span className="hairline flex-1" />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {social.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.1}>
                <Tile c={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom */}
      <section className="relative pb-28 pt-10">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-[#1d1038] via-[#150b27] to-[#0f0820] p-8 shadow-[0_30px_80px_-30px_rgba(139,92,246,.5)] sm:p-12">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-600/30 blur-[90px]" />
              <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-gold/15 blur-[90px]" />
              <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                  <span className="relative flex h-16 w-16 shrink-0 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gold-gradient text-3xl text-ink">
                    <FiMapPin />
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:2.6s]" />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow !text-[0.62rem]">Visit our showroom</p>
                    <p className="mt-2 font-display text-3xl leading-tight sm:text-5xl">Mahrajganj, Ghazipur</p>
                    <p className="mt-1 text-ivory/60">Uttar Pradesh, India</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Gauri+Shankar+Jewellers+Mahrajganj+Ghazipur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    Get directions <FiArrowUpRight />
                  </a>
                  <a href={`tel:${CONTACT.phone}`} className="btn btn-ghost">Call now</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
