"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiLayers, FiPlus } from "react-icons/fi";
import AdminHeader from "@/components/admin/AdminHeader";
import { AdminToaster, confirmDelete } from "@/components/admin/adminToast";
import CollectionCard from "@/components/admin/CollectionCard";
import CollectionFormModal from "@/components/admin/CollectionFormModal";
import type { Collection } from "@/lib/types";

const emptyForm = { title: "", subtitle: "" };

export default function DashboardPage() {
  const router = useRouter();
  const [items, setItems] = useState<Collection[]>([]);
  const [fetching, setFetching] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const blobRef = useRef("");

  const fetchItems = async () => {
    try {
      setFetching(true);
      const res = await fetch("/api/catalogue");
      const data = await res.json();
      setItems(data.items || []);
    } catch {
      toast.error("Failed to load collections");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const revokeBlob = () => {
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    blobRef.current = "";
  };

  const resetForm = () => {
    revokeBlob();
    setForm(emptyForm);
    setFile(null);
    setPreviewUrl("");
    setEditingId(null);
  };

  const closeModal = () => {
    setIsOpen(false);
    resetForm();
  };

  const openNew = () => {
    resetForm();
    setIsOpen(true);
  };

  const openEdit = (item: Collection, e: React.MouseEvent) => {
    e.stopPropagation();
    resetForm();
    setEditingId(item._id);
    setForm({ title: item.title, subtitle: item.subtitle });
    setPreviewUrl(item.imageUrl);
    setIsOpen(true);
  };

  const onFile = (f: File | null) => {
    revokeBlob();
    setFile(f);
    if (f) {
      blobRef.current = URL.createObjectURL(f);
      setPreviewUrl(blobRef.current);
    } else setPreviewUrl("");
  };

  const upload = async (): Promise<string> => {
    if (!file) return "";
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      return data.url;
    } catch {
      toast.error("Failed to upload image. Please try again.");
      return "";
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      let imageUrl = "";
      if (file) {
        imageUrl = await upload();
        if (!imageUrl) return;
      } else if (editingId && previewUrl && !previewUrl.startsWith("blob:")) {
        imageUrl = previewUrl;
      }

      const res = await fetch(editingId ? `/api/catalogue/${editingId}` : "/api/catalogue", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, imageUrl }),
      });

      if (res.ok) {
        toast.success(editingId ? "Collection updated" : "Collection added");
        closeModal();
        fetchItems();
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Could not save collection");
      }
    } catch {
      toast.error("Failed to save collection");
    } finally {
      setBusy(false);
    }
  };

  const remove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    confirmDelete({
      title: "Delete collection",
      message: "This collection will be permanently removed from your catalogue.",
      confirmLabel: "Delete",
      onConfirm: () => {
        toast.promise(
          fetch(`/api/catalogue/${id}`, { method: "DELETE" }).then((r) => {
            if (!r.ok) throw new Error();
            fetchItems();
          }),
          { loading: "Deleting…", success: "Collection deleted", error: "Could not delete collection" },
        );
      },
    });
  };

  return (
    <>
      <AdminToaster />
      <AdminHeader />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-8">
        {/* Hero strip */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-12 overflow-hidden rounded-[2rem] border border-gold/20 bg-gradient-to-br from-ink-3 to-ink-2 p-8 sm:p-12"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/30 blur-[90px]" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4">Dashboard</p>
              <h1 className="font-display text-5xl font-light leading-none sm:text-6xl">Your <span className="italic text-gold-gradient">collections</span></h1>
              <p className="mt-4 max-w-lg text-sm text-ivory/55">Create and organise the collections shown on your website. Open one to manage its designs.</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="rounded-2xl border border-ivory/10 bg-ink/50 px-6 py-4 text-center">
                <p className="font-display text-4xl text-gold-light">{fetching ? "–" : items.length}</p>
                <p className="eyebrow !text-[0.58rem] !text-muted">Collections</p>
              </div>
              <button onClick={openNew} className="btn btn-gold"><FiPlus className="text-lg" /> New collection</button>
            </div>
          </div>
        </motion.section>

        {fetching ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[0, 1, 2, 3].map((n) => <div key={n} className="h-80 animate-pulse rounded-3xl bg-ink-3" />)}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-[2rem] border-2 border-dashed border-ivory/15 py-24 text-center">
            <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gold/10 text-3xl text-gold"><FiLayers /></span>
            <h3 className="font-display text-4xl">No collections yet</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted">Start by creating your first jewellery collection.</p>
            <button onClick={openNew} className="btn btn-gold mt-8">Create first collection</button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, i) => (
              <CollectionCard
                key={item._id}
                item={item}
                index={i}
                onOpen={() => router.push(`/dashboard/catalogue/${item._id}?title=${encodeURIComponent(item.title)}`)}
                onEdit={(e) => openEdit(item, e)}
                onDelete={(e) => remove(item._id, e)}
              />
            ))}
          </motion.div>
        )}
      </main>

      <AnimatePresence>
        {isOpen && (
          <CollectionFormModal
            isEdit={!!editingId}
            form={form}
            previewUrl={previewUrl}
            selectedFile={file}
            busy={busy}
            uploading={uploading}
            onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
            onFile={onFile}
            onSubmit={submit}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}
