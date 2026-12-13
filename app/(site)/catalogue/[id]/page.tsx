"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import ProductCollectionPage from "@/components/shop/ProductCollectionPage";
import { imageOrPlaceholder, isRealImage } from "@/lib/images";
import type { Collection, ItemDetail, Product } from "@/lib/types";

function toProduct(item: ItemDetail): Product {
  const main = item.gallery?.image || item.imageUrl || "";
  return {
    id: item._id,
    articleCode: item.articleCode || item._id,
    grossWeight: item.grossWeight || "0.00",
    netWeight: item.netWeight || "0.00",
    designName: item.designName || item.name || "Untitled design",
    purity: item.purity || "",
    gallery: {
      image: imageOrPlaceholder(main),
      side1: isRealImage(item.gallery?.side1) ? item.gallery.side1 : "",
      side2: isRealImage(item.gallery?.side2) ? item.gallery.side2 : "",
      side3: isRealImage(item.gallery?.side3) ? item.gallery.side3 : "",
    },
  };
}

export default function CatalogueItemPage() {
  const { id } = useParams<{ id: string }>();
  const titleParam = useSearchParams().get("title") || "";
  const [collection, setCollection] = useState<Collection | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const alive = useRef(true);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setFailed(false);
      const [cRes, pRes] = await Promise.all([
        fetch(`/api/catalogue/${id}`),
        fetch(`/api/items?categoryId=${id}`),
      ]);
      if (!cRes.ok) throw new Error(`collection ${cRes.status}`);
      if (!pRes.ok) throw new Error(`items ${pRes.status}`);
      const c = await cRes.json();
      const p = await pRes.json();
      if (!alive.current) return;
      setCollection(c.item || c);
      setProducts((p.items || []).map(toProduct));
    } catch (e) {
      console.error(e);
      if (alive.current) setFailed(true);
    } finally {
      if (alive.current) setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    alive.current = true;
    load();
    return () => {
      alive.current = false;
    };
  }, [load]);

  if (loading) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-ink">
        <p className="font-script text-6xl text-gold-shimmer animate-pulse">Loading…</p>
      </div>
    );
  }

  if (failed || !collection) {
    return (
      <div className="flex min-h-[100svh] flex-col items-center justify-center gap-6 bg-ink px-6 text-center">
        <p className="font-display text-5xl italic text-ivory/80">Collection not found</p>
        <div className="flex gap-3">
          <button onClick={load} className="btn btn-gold">Try again</button>
          <Link href="/#collections" className="btn btn-ghost">All collections</Link>
        </div>
      </div>
    );
  }

  return <ProductCollectionPage title={titleParam || collection.title} subtitle={collection.subtitle || ""} products={products} />;
}
