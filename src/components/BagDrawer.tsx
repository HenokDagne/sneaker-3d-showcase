"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { SneakerItem } from "@/data/sneakers";

export interface BagLineItem {
  key: string;
  sneaker: SneakerItem;
  size: number;
  qty: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: BagDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.sneaker.price * item.qty,
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
      setCheckedOut(false);
      onClose();
    }, 1800);
  };

  return (
    <div data-modal-open="true" className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-[var(--text-primary)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E11D2E]" />
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Your Archive Bag
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={onClose}
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {checkedOut ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-[#D4FF2A]/40 bg-[#D4FF2A]/15 p-6 text-center">
              <CheckCircle2 className="h-10 w-10 text-[#84ab00] dark:text-[#D4FF2A]" />
              <p className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                Vault Reservation Confirmed
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                Your numbered pairs are queued for dispatch.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-subtle)] p-6 text-center">
              <p className="font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Step into any rack in the 3D Archive or pick a colorway to add a
                pair.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3"
              >
                <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-xl bg-black/5 p-2 dark:bg-black/50">
                  <Image
                    src={item.sneaker.image}
                    alt={item.sneaker.name}
                    width={96}
                    height={64}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                    {item.sneaker.name}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    US {item.size} · ${item.sneaker.price}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="font-mono text-xs text-[var(--text-primary)]">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Remove item"
                  onClick={() => onRemove(item.key)}
                  className="text-[var(--text-muted)] transition hover:text-[#E11D2E]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center justify-between font-mono text-sm">
            <span className="text-[var(--text-secondary)]">TOTAL</span>
            <span className="text-xl font-bold text-[var(--text-primary)]">
              ${subtotal}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0 || checkedOut}
            onClick={handleCheckout}
            className="mt-4 w-full rounded-full bg-[#E11D2E] py-3.5 font-mono text-xs font-bold tracking-widest text-white uppercase transition hover:bg-[#ff2b3d] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Reserve &amp; Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
