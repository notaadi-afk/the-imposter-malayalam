import { useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, countCompatibleEntries } from "../content/loader";
import { getCategoryMeta } from "../content/categoryMeta";
import { MODE_LABELS } from "../content/modeMeta";
import type { GameMode } from "../state/types";

const MAX_CATEGORIES = 7;


type CategorySelectProps = {
  mode: GameMode;
  onConfirm: (categoryIds: string[]) => void;
};

export default function CategorySelect({ mode, onConfirm }: CategorySelectProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const atCap = selectedIds.length >= MAX_CATEGORIES;
  const allSelected =
    selectedIds.length === Math.min(CATEGORIES.length, MAX_CATEGORIES);

  const compatibleCount = countCompatibleEntries(selectedIds, mode);
  const canContinue = selectedIds.length > 0 && compatibleCount > 0;

  function toggleCategory(id: string) {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      if (prev.length >= MAX_CATEGORIES) return prev; // hard cap, no-op
      return [...prev, id];
    });
  }

  function toggleSelectAll() {
    setSelectedIds(
      allSelected ? [] : CATEGORIES.slice(0, MAX_CATEGORIES).map((c) => c.id)
    );
  }

  return (
    <div className="flex h-full flex-col px-5 py-7">
      <div>
        <h2 className="font-display text-3xl font-bold text-ink">
          Pick your categories
        </h2>
        <p className="mt-1 font-body text-sm text-muted">
          Up to {MAX_CATEGORIES} — the word can come from any of them.
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="font-body text-sm font-semibold text-goldDeep">
          {selectedIds.length === 0
            ? "No categories selected"
            : `${selectedIds.length}/${MAX_CATEGORIES} selected`}
        </div>
        <button
          onClick={toggleSelectAll}
          className="rounded-full border border-ink/15 px-3 py-1.5 font-body text-xs font-semibold text-ink/70 transition active:scale-95"
        >
          {allSelected ? "Clear all" : "Select all"}
        </button>
      </div>

      <div className="mt-4 grid flex-1 grid-cols-2 gap-3 overflow-y-auto pb-1">
        {CATEGORIES.map((category) => {
          const isSelected = selectedIds.includes(category.id);
          const isDisabled = !isSelected && atCap;
          const meta = getCategoryMeta(category.id);
          return (
            <motion.button
              key={category.id}
              onClick={() => toggleCategory(category.id)}
              whileTap={isDisabled ? undefined : { scale: 0.94 }}
              disabled={isDisabled}
              className={`relative rounded-2xl border px-4 py-4 text-left transition ${
                isSelected
                  ? "border-gold bg-gold/15 shadow-gold"
                  : isDisabled
                    ? "border-ink/5 bg-paper/50 opacity-40"
                    : "border-ink/10 bg-paper shadow-soft"
              }`}
            >
              {/* overflow-hidden lives on this inner wrapper, not on the
                  button itself. The button is a CSS Grid item; per spec,
                  a grid item with overflow:hidden gets its automatic
                  minimum size treated as 0 during row sizing, which was
                  capping every card's height to roughly the emoji's
                  height alone and clipping the name/subtitle beneath it
                  — they were rendering correctly the whole time, just
                  cut off outside the card's visible bounds. Keeping the
                  glow's clipping isolated to this absolutely-positioned
                  wrapper (inset:0, matching the card's own radius) keeps
                  the decorative effect contained without constraining
                  the button's own content-based height. */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                <div
                  aria-hidden
                  className={`absolute -right-3 -top-3 h-16 w-16 rounded-full blur-xl transition-opacity ${
                    isSelected ? "bg-gold/40 opacity-100" : "opacity-0"
                  }`}
                />
              </div>

              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-gold"
                >
                  ✓
                </motion.div>
              )}
              <div className="relative text-3xl">{meta.emoji}</div>
              <div
                className="relative mt-2 font-display text-sm font-bold leading-tight"
                style={{ color: "#1A1714" }}
              >
                {category.name || category.id}
              </div>
              <div
                className="relative mt-0.5 font-body text-[11px]"
                style={{ color: "#8A8175" }}
              >
                {meta.subtitle}
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedIds.length > 0 && compatibleCount === 0 && (
        <div className="mt-3 rounded-xl border border-coral/40 bg-coral/10 px-3 py-2 text-center font-body text-xs font-semibold text-coralDeep">
          None of these categories have {MODE_LABELS[mode]} content yet — try
          Classic or a different category.
        </div>
      )}

      <button
        onClick={() => canContinue && onConfirm(selectedIds)}
        disabled={!canContinue}
        className="mt-4 w-full rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold transition active:scale-95 disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-muted disabled:shadow-none"
      >
        Start Round
      </button>
    </div>
  );
}
