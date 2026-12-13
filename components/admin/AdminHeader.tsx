"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiExternalLink, FiLogOut } from "react-icons/fi";

export default function AdminHeader() {
  const router = useRouter();

  const logout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
      toast.success("Signed out");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Could not sign out");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ivory/10 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/dashboard" className="flex items-center gap-3">
          <Image src="/navlogo.png" alt="Gauri Shankar Jewellers" width={90} height={36} className="h-9 w-auto" />
          <span className="hidden border-l border-ivory/15 pl-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted sm:block">Admin</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/" target="_blank" className="hidden items-center gap-2 rounded-full px-4 py-2 text-xs text-ivory/60 transition-colors hover:text-gold-light sm:flex">
            View site <FiExternalLink />
          </Link>
          <button onClick={logout} className="flex items-center gap-2 rounded-full border border-ivory/15 px-4 py-2 text-xs font-semibold text-ivory/80 transition-colors hover:border-red-400/60 hover:text-red-300">
            <FiLogOut /> <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
