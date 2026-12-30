"use client";

import React, { createContext, useContext, useState } from "react";
import Image from "next/image";
import { SNEAKER_CATALOG, SneakerItem } from "@/data/sneakers";
import { BagDrawer, BagLineItem } from "@/components/BagDrawer";

interface StoreContextValue {
  bagItems: BagLineItem[];
  totalBagCount: number;
  addToBag: (sneaker: SneakerItem, size: number) => void;
  openBag: () => void;
  openSearch: () => void;
}

const StoreContext = createContext<StoreContextValue>({
  bagItems: [],
  totalBagCount: 0,
  addToBag: () => {},
  openBag: () => {},
  openSearch: () => {},
});

export function useStore() {
  return useContext(StoreContext);
}

const INITIAL_BAG: BagLineItem[] = [
  {
    key: `${SNEAKER_CATALOG[0].id}-9.5`,
    sneaker: SNEAKER_CATALOG[0],
    size: 9.5,
    qty: 1,
  },
  {
    key: `${SNEAKER_CATALOG[1].id}-9`,
    sneaker: SNEAKER_CATALOG[1],
    size: 9,
    qty: 1,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bagItems, setBagItems] = useState<BagLineItem[]>(INITIAL_BAG);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const addToBag = (sneaker: SneakerItem, size: number) => {
    const key = `${sneaker.id}-${size}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, sneaker, size, qty: 1 }];
    });
    setToast(`${sneaker.name} (US ${size}) added to bag`);
    setTimeout(() => setToast(null), 2600);
  };

  const updateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const totalBagCount = bagItems.reduce((sum, i) => sum + i.qty, 0);

  const filteredSearch = SNEAKER_CATALOG.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.colorway.toLowerCase().includes(q) ||
      item.line.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <StoreContext.Provider
      value={{
        bagItems,
        totalBagCount,
        addToBag,
        openBag: () => setBagOpen(true),
        openSearch: () => setSearchOpen(true),
      }}
    >
      {children}

      {/* Global Toast */}
      {toast && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-full border border-[#FF1E2D]/50 bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-xs text-[var(--text-primary)] shadow-2xl backdrop-blur-xl">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FF1E2D]" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setBagOpen(true);
            }}
            className="rounded-full bg-[#FF1E2D] px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-[#ff3745]"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Global Search Overlay */}
      {searchOpen && (
        <div
          data-modal-open="true"
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24"
        >
          <div
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SOLEX sneakers, colorways, Men, Female..."
                className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg border border-[var(--border-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ESC
              </button>
            </div>
            <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
              {filteredSearch.map((shoe) => (
                <div
                  key={shoe.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 transition hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={shoe.image}
                      alt={shoe.name}
                      width={64}
                      height={48}
                      className="h-12 w-16 object-contain"
                    />
                    <div>
                      <p className="font-semibold text-[var(--text-primary)]">
                        {shoe.name}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                        {shoe.category} · {shoe.colorway}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      ${shoe.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        addToBag(shoe, shoe.sizes[2] ?? 9);
                        setSearchOpen(false);
                      }}
                      className="rounded-full bg-[#FF1E2D] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-[#ff3745]"
                    >
                      + Bag
                    </button>
                  </div>
                </div>
              ))}
              {filteredSearch.length === 0 && (
                <p className="py-8 text-center font-mono text-xs text-[var(--text-muted)]">
                  No sneakers matched &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={() => setBagItems([])}
      />
    </StoreContext.Provider>
  );
}
