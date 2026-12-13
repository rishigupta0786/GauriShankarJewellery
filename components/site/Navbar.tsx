"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { useCollections } from "@/lib/useCollections";
import FramedImage from "@/components/ui/FramedImage";

const links = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "#collections", dropdown: true },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { collections, loading } = useCollections();
  const [scrolled, setScrolled] = useState(false);
  // Open-state is keyed to the pathname it was opened on, so navigating closes it automatically.
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const [megaAt, setMegaAt] = useState<string | null>(null);
  const menu = menuAt === pathname;
  const mega = megaAt === pathname;
  const setMenu = (v: boolean) => setMenuAt(v ? pathname : null);
  const setMega = (v: boolean) => setMegaAt(v ? pathname : null);

  // Hover-intent: closing is delayed so the pointer can cross the small gap between the
  // "Collections" link and the panel without the panel vanishing.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openMega = () => {
    cancelClose();
    setMega(true);
  };
  const closeMega = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMega(false), 320);
  };
  useEffect(() => cancelClose, []);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    fetch("/api/session")
      .then((r) => r.json())
      .then((d) => setLoggedIn(!!d.loggedIn))
      .catch(() => setLoggedIn(false));
  }, []);

  useEffect(() => {
    if (menu) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [menu]);

  const goCollections = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById("collections");
      if (el) {
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -60 });
        else el.scrollIntoView({ behavior: "smooth" });
      }
      setMenu(false);
    }
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const adminHref = loggedIn ? "/dashboard" : "/login";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-500 ${
            scrolled ? "glass-solid py-2 shadow-[0_14px_40px_-10px_rgba(0,0,0,.85)]" : "py-3 border border-transparent"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label="Gauri Shankar Jewellers home">
            <Image src="/navlogo.png" alt="Gauri Shankar Jewellers" width={104} height={40} priority className="h-10 w-auto" />
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1" onMouseEnter={cancelClose} onMouseLeave={closeMega}>
            {links.map((l) =>
              l.dropdown ? (
                <div key={l.name} className="relative" onMouseEnter={openMega}>
                  <Link
                    href="/#collections"
                    onClick={goCollections}
                    className="group flex items-center gap-1.5 rounded-full px-5 py-1 font-script text-[1.7rem] leading-none tracking-normal text-ivory/80 hover:text-gold-light transition-colors"
                  >
                    {l.name}
                    <FiChevronDown className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                  </Link>
                </div>
              ) : (
                <Link
                  key={l.name}
                  href={l.href}
                  className={`relative rounded-full px-5 py-1.5 font-script text-[1.7rem] leading-none tracking-normal transition-colors ${
                    isActive(l.href) ? "text-gold-light" : "text-ivory/75 hover:text-gold-light"
                  }`}
                >
                  {isActive(l.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-gold/40 bg-gold/10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative">{l.name}</span>
                </Link>
              ),
            )}

            <AnimatePresence>
              {mega && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-1/2 top-full -translate-x-1/2 pt-4 w-[min(52rem,92vw)]"
                >
                  <div className="rounded-3xl border border-gold/30 bg-[#150b27] bg-[radial-gradient(40rem_16rem_at_0%_0%,rgba(124,58,237,.35),transparent_70%)] p-5 shadow-[0_30px_80px_-10px_rgba(0,0,0,.9)] ring-1 ring-white/5">
                    <p className="eyebrow mb-4 px-2 !text-gold-light">Our collections</p>
                    {loading ? (
                      <p className="px-2 py-6 text-sm text-muted">Loading…</p>
                    ) : collections.length === 0 ? (
                      <p className="px-2 py-6 text-sm text-muted">New collections arriving soon.</p>
                    ) : (
                      <div data-lenis-prevent="true" className="grid grid-cols-2 lg:grid-cols-3 gap-2 max-h-[60vh] overflow-y-auto overscroll-contain">
                        {collections.map((c) => (
                          <Link
                            key={c._id}
                            href={`/catalogue/${c._id}?title=${encodeURIComponent(c.title)}`}
                            className="group flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-colors hover:border-gold/30 hover:bg-white/10"
                          >
                            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-ink-3">
                              <FramedImage src={c.imageUrl} alt="" padded={false} className="h-full w-full" imgClassName="transition-transform duration-500 group-hover:scale-110" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate font-script text-2xl leading-tight text-ivory group-hover:text-gold-light transition-colors">{c.title}</span>
                              <span className="block truncate text-xs text-ivory/60">{c.subtitle}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={adminHref}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-5 py-1.5 font-script text-2xl leading-none tracking-normal text-gold-light hover:bg-gold/10 transition-colors"
            >
              {loggedIn ? "Dashboard" : "Admin"} <FiArrowUpRight />
            </Link>
            <button
              onClick={() => setMenu(true)}
              aria-label="Open menu"
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-gold/40"
            >
              <span className="flex w-5 flex-col gap-1.5">
                <span className="h-px w-full bg-gold-light" />
                <span className="h-px w-3/5 self-end bg-gold-light" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent="true" className="fixed inset-0 z-[60] bg-ink flex flex-col px-8 pt-6 pb-10 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <Image src="/navlogo.png" alt="" width={90} height={36} className="h-9 w-auto" />
              <button onClick={() => setMenu(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-light text-xl">
                ✕
              </button>
            </div>

            <nav className="mt-12 flex flex-1 flex-col gap-1">
              {links.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={l.dropdown ? "/#collections" : l.href}
                    onClick={l.dropdown ? goCollections : () => setMenu(false)}
                    className="flex items-baseline gap-4 border-b border-white/5 py-4"
                  >
                    <span className="eyebrow !text-[0.6rem] w-6">0{i + 1}</span>
                    <span className={`font-script text-6xl ${isActive(l.href) ? "text-gold-light" : "text-ivory"}`}>{l.name}</span>
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-8">
                <Link href={adminHref} onClick={() => setMenu(false)} className="btn btn-ghost w-full">
                  {loggedIn ? "Dashboard" : "Admin login"}
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
