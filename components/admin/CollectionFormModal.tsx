"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiEdit2, FiPlus, FiUpload, FiX } from "react-icons/fi";
import FramedImage from "@/components/ui/FramedImage";

type Props = {
  isEdit: boolean;
  form: { title: string; subtitle: string };
  previewUrl: string;
  selectedFile: File | null;
  busy: boolean;
  uploading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFile: (file: File | null) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
};

const VALID = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/jpg"];

export default function CollectionFormModal({ isEdit, form, previewUrl, selectedFile, busy, uploading, onChange, onFile, onSubmit, onClose }: Props) {
  const input = useRef<HTMLInputElement>(null);

  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!VALID.includes(f.type)) return void toast.error("Please select a valid image (JPEG, PNG, GIF, WebP)");
    if (f.size > 5 * 1024 * 1024) return void toast.error("File size should be less than 5MB");
    onFile(f);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-ink/85 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-gold/20 bg-ink-2 shadow-2xl"
      >
        <div className="h-1 bg-gold-gradient" />
        <div className="flex items-center justify-between p-7 pb-0">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-xl text-gold">{isEdit ? <FiEdit2 /> : <FiPlus />}</span>
            <div>
              <h2 className="font-display text-3xl">{isEdit ? "Edit collection" : "New collection"}</h2>
              <p className="text-xs text-muted">{isEdit ? "Update the collection details" : "Add a collection to your catalogue"}</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2.5 text-ivory/50 transition-colors hover:bg-white/5 hover:text-ivory"><FiX /></button>
        </div>

        <form data-lenis-prevent="true" onSubmit={onSubmit} className="max-h-[72vh] overscroll-contain space-y-6 overflow-y-auto p-7">
          <div>
            <label className="label">Collection name</label>
            <input name="title" value={form.title} onChange={onChange} required className="field" placeholder="e.g. Bridal Necklaces" />
          </div>
          <div>
            <label className="label">Description</label>
            <input name="subtitle" value={form.subtitle} onChange={onChange} required className="field" placeholder="A short line describing the collection" />
          </div>

          <div>
            <label className="label">Cover image</label>
            <div
              onClick={() => input.current?.click()}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-colors ${previewUrl ? "border-gold/60" : "border-ivory/15 hover:border-gold/50"}`}
            >
              <input ref={input} type="file" accept="image/*" onChange={pick} className="hidden" />
              {previewUrl ? (
                <div className="relative h-56">
                  <FramedImage src={previewUrl} alt="Preview" lazy={false} className="h-full w-full" />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="btn btn-ghost !py-2.5">Replace image</span>
                  </div>
                  {selectedFile && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFile(null);
                        if (input.current) input.current.value = "";
                      }}
                      aria-label="Remove image"
                      className="absolute right-3 top-3 rounded-full bg-red-600 p-2 text-white hover:bg-red-700"
                    >
                      <FiX />
                    </button>
                  )}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10 text-2xl text-gold transition-transform group-hover:scale-110"><FiUpload /></span>
                  <p className="font-display text-2xl">Click to upload</p>
                  <p className="mt-1 text-xs text-muted">JPG, PNG, GIF, WebP · max 5MB</p>
                </div>
              )}
            </div>
            {isEdit && previewUrl && !selectedFile && <p className="mt-3 text-center text-xs text-muted">Current image is kept unless you upload a new one.</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} disabled={busy || uploading} className="btn btn-ghost flex-1">Cancel</button>
            <button type="submit" disabled={busy || uploading} className="btn btn-gold flex-1">
              {uploading ? "Uploading image…" : busy ? (isEdit ? "Updating…" : "Creating…") : isEdit ? "Update collection" : "Create collection"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
