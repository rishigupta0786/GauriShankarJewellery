"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import FileUploadBox from "./FileUploadBox";
import type { ImageSlot } from "@/lib/types";

export type ItemForm = {
  name: string;
  description: string;
  articleCode: string;
  grossWeight: string;
  netWeight: string;
  designName: string;
  purity: string;
};

type Props = {
  isEditMode: boolean;
  formData: ItemForm;
  previewUrls: Record<ImageSlot, string>;
  loading: boolean;
  uploading: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFileSelect: (type: ImageSlot, file: File | null) => void;
  onRemoveFile: (type: ImageSlot) => void;
};

const Err = ({ show, children }: { show: boolean; children: React.ReactNode }) =>
  show ? <p className="mt-1.5 text-xs text-red-400">{children}</p> : null;

export default function ItemFormModal({ isEditMode, formData, previewUrls, loading, uploading, onClose, onSubmit, onFormChange, onFileSelect, onRemoveFile }: Props) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const blur = (f: string) => setTouched((p) => ({ ...p, [f]: true }));
  const bad = (f: keyof ItemForm) => !!touched[f] && !formData[f].trim();
  const valid = (Object.values(formData) as string[]).every((v) => v.trim() !== "");
  const busy = loading || uploading;

  const input = (name: keyof ItemForm, label: string, placeholder: string, suffix?: string) => (
    <div>
      <label className="label">{label} <span className="text-gold">*</span></label>
      <div className="relative">
        <input name={name} value={formData[name]} onChange={onFormChange} onBlur={() => blur(name)} required placeholder={placeholder} className={`field ${suffix ? "!pr-16" : ""}`} />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted">{suffix}</span>}
      </div>
      <Err show={bad(name)}>{label} is required</Err>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <div onClick={onClose} className="absolute inset-0 bg-ink/85 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-gold/20 bg-ink-2 shadow-2xl"
      >
        <div className="h-1 shrink-0 bg-gold-gradient" />
        <div className="flex shrink-0 items-center justify-between px-7 py-5">
          <div>
            <h2 className="font-display text-3xl">{isEditMode ? "Edit design" : "Add new design"}</h2>
            <p className="text-xs text-muted">{isEditMode ? "Update the jewellery details" : "Fill in all the required details"}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2.5 text-ivory/50 hover:bg-white/5 hover:text-ivory"><FiX /></button>
        </div>

        <form data-lenis-prevent="true" onSubmit={onSubmit} className="min-h-0 space-y-8 overflow-y-auto overscroll-contain px-7 pb-7">
          <section>
            <h3 className="eyebrow mb-1">Images</h3>
            <p className="mb-4 text-xs text-muted">Main image is required. Side views are optional.</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FileUploadBox type="main" label="Main image" previewUrl={previewUrls.main} onFileSelect={onFileSelect} onRemoveFile={onRemoveFile} isRequired />
              <FileUploadBox type="side1" label="Side view 1" previewUrl={previewUrls.side1} onFileSelect={onFileSelect} onRemoveFile={onRemoveFile} />
              <FileUploadBox type="side2" label="Side view 2" previewUrl={previewUrls.side2} onFileSelect={onFileSelect} onRemoveFile={onRemoveFile} />
              <FileUploadBox type="side3" label="Side view 3" previewUrl={previewUrls.side3} onFileSelect={onFileSelect} onRemoveFile={onRemoveFile} />
            </div>
          </section>

          <section className="space-y-5">
            <h3 className="eyebrow">Basics</h3>
            {input("name", "Item name", "e.g. Rose Choker Set")}
            <div>
              <label className="label">Description <span className="text-gold">*</span></label>
              <textarea name="description" value={formData.description} onChange={onFormChange} onBlur={() => blur("description")} required rows={3} placeholder="Describe the piece…" className="field resize-none" />
              <Err show={bad("description")}>Description is required</Err>
            </div>
          </section>

          <section>
            <h3 className="eyebrow mb-5">Specifications</h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {input("articleCode", "Article code", "e.g. RK1001")}
              {input("designName", "Design name", "e.g. Rajkot")}
              {input("grossWeight", "Gross weight", "e.g. 1.235", "grams")}
              {input("netWeight", "Net weight", "e.g. 1.210", "grams")}
              <div className="sm:col-span-2">{input("purity", "Purity", "e.g. 22K Gold")}</div>
            </div>
          </section>

          <div className="flex gap-3 border-t border-ivory/10 pt-6">
            <button type="button" onClick={onClose} disabled={busy} className="btn btn-ghost flex-1">Cancel</button>
            <button type="submit" disabled={busy || !valid} className="btn btn-gold flex-1">
              {uploading ? "Uploading…" : loading ? (isEditMode ? "Updating…" : "Adding…") : isEditMode ? "Update design" : "Add design"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
