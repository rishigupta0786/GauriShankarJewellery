"use client";

declare global {
  interface Window {
    __gsjIntro?: boolean;
  }
}

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** One-time-per-session intro curtain with the brand mark. */
export default function Preloader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("gsj-intro")) return;
    sessionStorage.setItem("gsj-intro", "1");
    window.__gsjIntro = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads sessionStorage (client-only external state)
    setShow(true);
    window.__lenis?.stop();
    const t = setTimeout(() => {
      setShow(false);
      window.__lenis?.start();
    }, 2100);
    return () => {
      clearTimeout(t);
      window.__lenis?.start();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.38em" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="eyebrow mb-6"
          >
            Since 1951
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-7xl md:text-9xl text-gold-shimmer"
          >
            Gauri Shankar
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 1.2, ease: "easeInOut" }}
            className="hairline w-56 mt-6 origin-center"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-5 font-display italic text-xl text-ivory/60"
          >
            Jewellers
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
