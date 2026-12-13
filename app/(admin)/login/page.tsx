"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowLeft, FiEye, FiEyeOff, FiLock, FiUser } from "react-icons/fi";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setMessage(data.message || "Login failed");
      else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setMessage("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid grid-cols-1 min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <section className="relative hidden overflow-hidden lg:block">
        <Image src="/aboutHero.webp" alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-plum/30 to-ink" />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} className="absolute -bottom-40 -left-40 w-[34rem] opacity-40">
          <Image src="/ring.png" alt="" width={600} height={600} />
        </motion.div>
        <div className="relative z-10 flex h-full flex-col justify-between p-14">
          <Image src="/logotext.png" alt="Gauri Shankar Jewellers" width={300} height={90} className="-ml-6 w-64" />
          <div>
            <p className="font-display text-6xl font-light leading-[1.02]">
              Craft the <span className="italic text-gold-shimmer">catalogue</span> your customers dream of.
            </p>
            <p className="mt-5 max-w-sm text-ivory/55">Manage collections, designs and imagery for the showroom website.</p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="relative flex items-center justify-center overflow-hidden px-6 py-16">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-600/25 blur-[130px]" />
        <Link href="/" className="absolute left-6 top-6 inline-flex items-center gap-2 text-xs text-ivory/50 transition-colors hover:text-gold-light">
          <FiArrowLeft /> Back to website
        </Link>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative w-full max-w-md">
          <Image src="/navlogo.png" alt="" width={100} height={40} className="mb-10 h-10 w-auto lg:hidden" />
          <p className="eyebrow mb-4">Admin portal</p>
          <h1 className="font-display text-6xl font-light leading-none">Welcome <span className="italic text-gold-gradient">back</span></h1>
          <p className="mt-4 text-sm text-ivory/50">Sign in to manage your collections.</p>

          <form onSubmit={submit} className="mt-10 space-y-6">
            <div>
              <label htmlFor="u" className="label">Username</label>
              <div className="relative">
                <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
                <input id="u" className="field !pl-11" autoComplete="username" required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" />
              </div>
            </div>
            <div>
              <label htmlFor="p" className="label">Password</label>
              <div className="relative">
                <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
                <input id="p" type={show ? "text" : "password"} className="field !pl-11 !pr-12" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-ivory/40 hover:text-gold-light">
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {message && (
              <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {message}
              </motion.p>
            )}

            <button type="submit" disabled={loading} className="btn btn-gold w-full !py-4">
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
