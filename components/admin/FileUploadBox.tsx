"use client";

import { useRef } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiX } from "react-icons/fi";
import FramedImage from "@/components/ui/FramedImage";
import type { ImageSlot } from "@/lib/types";

const VALID = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/jpg"];

type Props = {
  type: ImageSlot;
  label: string;
  previewUrl: string;
  onFileSelect: (type: ImageSlot, file: File | null) => void;
  onRemoveFile: (type: ImageSlot) => void;
  isRequired?: boolean;
};

export default function FileUploadBox({ type, label, previewUrl, onFileSelect, onRemoveFile, isRequired = false }: Props) {
  const input = useRef<HTMLInputElement>(null);

  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!VALID.includes(f.type)) return void toast.error("Please select a valid image (JPEG, PNG, GIF, WebP)");
    if (f.size > 5 * 1024 * 1024) return void toast.error("File size should be less than 5MB");
    onFileSelect(type, f);
  };

  return (
    <div>
      <label className="label">
        {label} {isRequired && <span className="text-gold">*</span>}
      </label>
      <div
        onClick={() => input.current?.click()}
        className={`group relative flex h-40 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed transition-colors ${
          previewUrl ? "border-gold/60" : "border-ivory/15 hover:border-gold/50 hover:bg-white/[0.03]"
        }`}
      >
        <input ref={input} type="file" accept="image/*" onChange={pick} className="hidden" />
        {previewUrl ? (
          <>
            <FramedImage src={previewUrl} alt={`${label} preview`} padded={false} lazy={false} className="h-full w-full" />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/55 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="text-xs font-semibold uppercase tracking-widest text-ivory">Replace</span>
            </div>
            <button
              type="button"
              aria-label={`Remove ${label}`}
              onClick={(e) => {
                e.stopPropagation();
                onRemoveFile(type);
                if (input.current) input.current.value = "";
              }}
              className="absolute right-2 top-2 rounded-full bg-red-600 p-1.5 text-white hover:bg-red-700"
            >
              <FiX />
            </button>
          </>
        ) : (
          <div className="text-center">
            <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold transition-transform group-hover:scale-110"><FiPlus /></span>
            <p className="text-xs text-ivory/60">{isRequired ? "Required" : "Optional"}</p>
          </div>
        )}
      </div>
    </div>
  );
}
