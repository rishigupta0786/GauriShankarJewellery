"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Collection } from "@/lib/types";

// Tiny shared cache so Navbar + Home don't fetch the same list twice.
let cache: Collection[] | null = null;
let inflight: Promise<Collection[]> | null = null;

async function load(force = false): Promise<Collection[]> {
  if (cache && !force) return cache;
  if (!inflight || force) {
    inflight = fetch("/api/catalogue")
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to fetch collections: ${r.status}`);
        return r.json();
      })
      .then((d) => (cache = d.items || []))
      .finally(() => (inflight = null)) as Promise<Collection[]>;
  }
  return inflight;
}

export function useCollections() {
  const [collections, setCollections] = useState<Collection[]>(cache ?? []);
  const [loading, setLoading] = useState(!cache);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(false);

  const refetch = useCallback(async (force = true) => {
    try {
      if (mounted.current) setLoading(true);
      const data = await load(force);
      if (mounted.current) {
        setCollections(data);
        setError(null);
      }
    } catch (e) {
      console.error(e);
      if (mounted.current) setError("Could not load collections. Please try again.");
    } finally {
      if (mounted.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    refetch(false);
    return () => {
      mounted.current = false;
    };
  }, [refetch]);

  return { collections, loading, error, refetch };
}
