import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Player } from "../state/types";

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 10;

function generatePlayerId(): string {
  return `player_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

type Field = { id: string; value: string };

function makeField(): Field {
  return { id: generatePlayerId(), value: "" };
}

type PlayerSetupProps = {
  onConfirm: (players: Player[]) => void;
};

export default function PlayerSetup({ onConfirm }: PlayerSetupProps) {
  // Fields carry their own stable id, generated once at creation — never
  // derived from array position. Using array index as a React key here
  // was a real bug: combined with AnimatePresence's height animation, it
  // could cause a newly-added field to render visually collapsed (state
  // updated correctly, but nothing appeared on screen), which is exactly
  // the "4th player button doesn't work" symptom.
  const [fields, setFields] = useState<Field[]>(() => [
    makeField(),
    makeField(),
    makeField(),
  ]);

  const canAddMore = fields.length < MAX_PLAYERS;
  const filledNames = fields.map((f) => f.value.trim()).filter(Boolean);
  const canContinue = filledNames.length >= MIN_PLAYERS;

  function updateName(id: string, value: string) {
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, value } : f)));
  }

  function addField() {
    if (fields.length >= MAX_PLAYERS) return;
    setFields((prev) => [...prev, makeField()]);
  }

  function removeField(id: string) {
    setFields((prev) => prev.filter((f) => f.id !== id));
  }

  function handleContinue() {
    if (!canContinue) return;
    const players: Player[] = filledNames.map((name) => ({
      id: generatePlayerId(),
      name,
    }));
    onConfirm(players);
  }

  return (
    <div className="flex h-full flex-col px-6 py-8">
      <h2 className="font-display text-3xl font-bold text-ink">Who's playing?</h2>
      <p className="mt-1 font-body text-sm text-muted">
        Add {MIN_PLAYERS} to {MAX_PLAYERS} players to get started.
      </p>

      <div className="mt-6 flex-1 space-y-2.5 overflow-y-auto">
        <AnimatePresence initial={false}>
          {fields.map((field, index) => (
            <motion.div
              key={field.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-2"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-gold">
                {index + 1}
              </div>
              <input
                value={field.value}
                onChange={(e) => updateName(field.id, e.target.value)}
                placeholder={`Player ${index + 1}`}
                maxLength={20}
                className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 font-body text-base text-ink shadow-soft placeholder:text-muted/60 focus:border-gold focus:outline-none"
              />
              {fields.length > MIN_PLAYERS && (
                <button
                  onClick={() => removeField(field.id)}
                  aria-label={`Remove player ${index + 1}`}
                  className="shrink-0 rounded-full p-2 text-muted transition active:scale-90"
                >
                  ✕
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {canAddMore && (
          <button
            onClick={addField}
            className="w-full rounded-2xl border border-dashed border-ink/15 py-3 font-body text-sm font-semibold text-muted transition active:scale-95"
          >
            + Add player
          </button>
        )}
      </div>

      <button
        onClick={handleContinue}
        disabled={!canContinue}
        className="mt-6 w-full rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold transition active:scale-95 disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-muted disabled:shadow-none"
      >
        Continue
      </button>
    </div>
  );
}
