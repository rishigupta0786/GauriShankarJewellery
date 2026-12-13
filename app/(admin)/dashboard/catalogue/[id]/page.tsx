"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { FiArrowLeft, FiPlus, FiSearch, FiX } from "react-icons/fi";
import AdminHeader from "@/components/admin/AdminHeader";
import { AdminToaster, confirmDelete } from "@/components/admin/adminToast";
import ItemCard from "@/components/admin/ItemCard";
import ItemViewModal from "@/components/admin/ItemViewModal";
import ItemFormModal, { type ItemForm } from "@/components/admin/ItemFormModal";
import type { ImageSlot, ItemDetail } from "@/lib/types";

const SLOTS: ImageSlot[] = ["main", "side1", "side2", "side3"];
const emptyForm: ItemForm = { name: "", description: "", articleCode: "", grossWeight: "", netWeight: "", designName: "", purity: "" };
const emptySlots = { main: "", side1: "", side2: "", side3: "" };
const noFiles: Record<ImageSlot, File | null> = { main: null, side1: null, side2: null, side3: null };

const imagesOf = (item: ItemDetail) =>
  [item.imageUrl, item.gallery?.side1, item.gallery?.side2, item.gallery?.side3].filter((i): i is string => !!i && i.trim() !== "");

export default function CatalogueItemsPage() {
  const { id: categoryId } = useParams<{ id: string }>();
  const categoryTitle = useSearchParams().get("title") || "Collection";

  const [items, setItems] = useState<ItemDetail[]>([]);
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState<ItemDetail | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [files, setFiles] = useState(noFiles);
  const [previews, setPreviews] = useState<Record<ImageSlot, string>>(emptySlots);
  const [form, setForm] = useState<ItemForm>(emptyForm);
  const blobs = useRef<string[]>([]);

  const fetchItems = async () => {
    try {
      setFetching(true);
      const res = await fetch(`/api/items?categoryId=${categoryId}`);
      const data = await res.json();
      setItems(data.items || []);
    } catch {
      toast.error("Failed to load items");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  const revokeBlobs = () => {
    blobs.current.forEach((u) => URL.revokeObjectURL(u));
    blobs.current = [];
  };

  const resetForm = () => {
    revokeBlobs();
    setForm(emptyForm);
    setFiles(noFiles);
    setPreviews(emptySlots);
    setEditingId(null);
  };

  const closeForm = () => {
    setShowForm(false);
    resetForm();
  };

  const openAdd = () => {
    resetForm();
    setShowForm(true);
  };

  const openEdit = (item: ItemDetail) => {
    resetForm();
    setEditingId(item._id);
    setForm({
      name: item.name,
      description: item.description,
      articleCode: item.articleCode || "",
      grossWeight: item.grossWeight || "",
      netWeight: item.netWeight || "",
      designName: item.designName || "",
      purity: item.purity || "",
    });
    setPreviews({
      main: item.imageUrl || "",
      side1: item.gallery?.side1 || "",
      side2: item.gallery?.side2 || "",
      side3: item.gallery?.side3 || "",
    });
    setSelected(null);
    setShowForm(true);
  };

  const onFileSelect = (slot: ImageSlot, file: File | null) => {
    setFiles((p) => ({ ...p, [slot]: file }));
    if (file) {
      const url = URL.createObjectURL(file);
      blobs.current.push(url);
      setPreviews((p) => ({ ...p, [slot]: url }));
    }
  };

  const onRemoveFile = (slot: ImageSlot) => {
    setFiles((p) => ({ ...p, [slot]: null }));
    setPreviews((p) => ({ ...p, [slot]: "" }));
  };

  const uploadOne = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload failed");
    return data.url;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = !!editingId;
    if (!files.main && !previews.main) {
      toast.error("Please upload a main image");
      return;
    }

    setLoading(true);
    setUploading(true);
    const job = (async () => {
      try {
        // Upload any newly chosen files in parallel; otherwise keep the existing URL
        // (an emptied slot stays empty, so images can now genuinely be removed).
        const urls = {} as Record<ImageSlot, string>;
        await Promise.all(
          SLOTS.map(async (s) => {
            urls[s] = files[s] ? await uploadOne(files[s]!) : previews[s].startsWith("blob:") ? "" : previews[s];
          }),
        );
        setUploading(false);

        const body = {
          ...form,
          categoryId,
          imageUrl: urls.main,
          gallery: { image: urls.main, side1: urls.side1, side2: urls.side2, side3: urls.side3 },
          ...(isEdit ? { id: editingId } : {}),
        };
        const res = await fetch("/api/items", {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "Error saving item");
        }
        closeForm();
        fetchItems();
        return isEdit ? "Design updated" : "Design added";
      } finally {
        setLoading(false);
        setUploading(false);
      }
    })();

    toast.promise(job, {
      loading: isEdit ? "Updating design…" : "Adding design…",
      success: (m) => m,
      error: (err) => (err instanceof Error ? err.message : "Failed to save item"),
    });
    await job.catch(() => {});
  };

  const remove = (id: string) =>
    confirmDelete({
      title: "Delete design",
      message: "This design and all of its images will be permanently removed.",
      confirmLabel: "Delete",
      onConfirm: () => {
        toast.promise(
          fetch("/api/items", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
          }).then(async (r) => {
            if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Error deleting item");
            setSelected(null);
            fetchItems();
          }),
          { loading: "Deleting…", success: "Design deleted", error: (e) => (e instanceof Error ? e.message : "Failed to delete") },
        );
      },
    });

  const q = query.toLowerCase();
  const filtered = items.filter(
    (i) => (i.name || "").toLowerCase().includes(q) || (i.description || "").toLowerCase().includes(q) || (i.articleCode || "").toLowerCase().includes(q),
  );

  const step = (n: number) => {
    if (!selected) return;
    const len = imagesOf(selected).length || 1;
    setImgIdx((p) => (p + n + len) % len);
  };

  return (
    <>
      <AdminToaster />
      <AdminHeader />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-8">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-xs text-ivory/50 transition-colors hover:text-gold-light">
          <FiArrowLeft /> All collections
        </Link>

        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-3">Designs in</p>
            <h1 className="font-display text-5xl font-light italic leading-none text-gold-gradient sm:text-7xl">{categoryTitle}</h1>
            <p className="mt-3 text-sm text-muted">{fetching ? "Loading…" : `${items.length} design${items.length !== 1 ? "s" : ""}`}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
            <div className="relative sm:w-72">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search designs…" className="field !rounded-full !pl-11 !pr-10" />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-ivory/50 hover:text-ivory"><FiX /></button>
              )}
            </div>
            <button onClick={openAdd} className="btn btn-gold"><FiPlus className="text-lg" /> Add design</button>
          </div>
        </div>

        <div className="hairline my-8" />

        {fetching ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[0, 1, 2, 3].map((n) => <div key={n} className="h-96 animate-pulse rounded-3xl bg-ink-3" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[2rem] border-2 border-dashed border-ivory/15 py-24 text-center">
            <h3 className="font-display text-4xl">{query ? "No matches" : "No designs yet"}</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted">{query ? "Try a different keyword." : "Begin this collection by adding its first design."}</p>
            {!query && <button onClick={openAdd} className="btn btn-gold mt-8">Add first design</button>}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item, i) => (
              <ItemCard
                key={item._id}
                item={item}
                index={i}
                onClick={() => {
                  setSelected(item);
                  setImgIdx(0);
                }}
              />
            ))}
          </div>
        )}
      </main>

      <AnimatePresence>
        {selected && (
          <ItemViewModal
            item={selected}
            currentImageIndex={imgIdx}
            onClose={() => setSelected(null)}
            onEdit={() => openEdit(selected)}
            onDelete={remove}
            onNextImage={() => step(1)}
            onPrevImage={() => step(-1)}
            onSetImageIndex={setImgIdx}
          />
        )}
        {showForm && (
          <ItemFormModal
            isEditMode={!!editingId}
            formData={form}
            previewUrls={previews}
            loading={loading}
            uploading={uploading}
            onClose={closeForm}
            onSubmit={submit}
            onFormChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
            onFileSelect={onFileSelect}
            onRemoveFile={onRemoveFile}
          />
        )}
      </AnimatePresence>
    </>
  );
}
