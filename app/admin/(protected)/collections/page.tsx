'use client';

import * as React from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { AdminProduct } from '@/lib/types';
import { Select, Spinner, StatusBadge, useToast } from '@/components/admin/ui';

const COLLECTIONS = [
  { id: 'all', label: 'Shop All' },
  { id: 'her', label: 'For Her' },
  { id: 'him', label: 'For Him' },
] as const;

type Category = 'her' | 'him' | 'unisex';

export default function CollectionsPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch('/api/admin/products?limit=50', {
        cache: 'no-store',
      });
      const data = await res.json();
      setItems(data.items ?? []);
    } catch {
      toast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function moveTo(p: AdminProduct, category: Category) {
    setBusyId(p.id);
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category }),
      });
      if (!res.ok) throw new Error('Failed');
      toast(`${p.name} moved to ${category}`);
      setItems((list) =>
        list.map((x) => (x.id === p.id ? { ...x, category } : x)),
      );
    } catch {
      toast('Failed to move product', 'error');
    } finally {
      setBusyId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner className="text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {COLLECTIONS.map((col) => {
        const group = items.filter((p) =>
          col.id === 'all' ? true : p.category === col.id,
        );
        return (
          <section
            key={col.id}
            className="rounded-2xl border border-outline-variant/60 bg-surface-container-low p-5"
          >
            <header className="mb-4 flex items-center justify-between">
              <h2 className="font-headline-md text-lg font-semibold">
                {col.label}
                <span className="ml-2 text-sm font-normal text-on-surface-variant">
                  {group.length}
                </span>
              </h2>
              <Link
                href={`/#collection-${col.id === 'all' ? 'all' : col.id}`}
                className="text-sm text-primary hover:underline"
              >
                View on store
              </Link>
            </header>
            {group.length === 0 ? (
              <p className="py-6 text-center text-sm text-on-surface-variant">
                No products here yet.
              </p>
            ) : (
              <ul className="divide-y divide-outline-variant/40">
                {group.map((p) => (
                  <li
                    key={p.id}
                    className="flex flex-wrap items-center gap-3 py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      {p.images[0]?.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.images[0].url}
                          alt=""
                          className="size-10 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="size-10 rounded-lg bg-surface-container-high" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-on-surface">
                          {p.name}
                        </p>
                        <p className="text-xs text-on-surface-variant capitalize">
                          {p.category}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={p.stockStatus} />
                    <Select
                      value={p.category}
                      disabled={busyId === p.id}
                      onChange={(e) =>
                        moveTo(p, e.target.value as Category)
                      }
                      className="w-36 py-1.5 text-xs"
                    >
                      <option value="her">For Her</option>
                      <option value="him">For Him</option>
                      <option value="unisex">Unisex</option>
                    </Select>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}