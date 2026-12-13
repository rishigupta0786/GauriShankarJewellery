"use client";

import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";

export function AdminToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#1b1814",
          color: "#f7f2e8",
          border: "1px solid rgba(200,162,76,.3)",
          borderRadius: "16px",
          padding: "14px 18px",
          boxShadow: "0 20px 60px rgba(0,0,0,.5)",
          fontSize: "0.9rem",
        },
        success: { iconTheme: { primary: "#c8a24c", secondary: "#0a0807" } },
        error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
      }}
    />
  );
}

/** Persistent confirm toast; `onConfirm` runs after the user accepts. */
export function confirmDelete(opts: { title: string; message: string; confirmLabel: string; onConfirm: () => void }) {
  toast.custom(
    (t) => (
      <div className="w-[min(26rem,90vw)] rounded-3xl border border-red-500/30 bg-ink-2 p-6 shadow-2xl">
        <div className="mb-4 flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/15 text-xl text-red-400">
            <FiTrash2 />
          </span>
          <div>
            <h3 className="font-display text-2xl text-ivory">{opts.title}</h3>
            <p className="text-xs text-muted">This action cannot be undone</p>
          </div>
        </div>
        <p className="mb-6 text-sm leading-relaxed text-ivory/65">{opts.message}</p>
        <div className="flex gap-3">
          <button onClick={() => toast.dismiss(t.id)} className="btn btn-ghost flex-1 !px-4">Cancel</button>
          <button
            onClick={() => {
              toast.dismiss(t.id);
              opts.onConfirm();
            }}
            className="btn btn-danger flex-1 !px-4"
          >
            {opts.confirmLabel}
          </button>
        </div>
      </div>
    ),
    { duration: Infinity },
  );
}
