"use client";

import { PHOTO_SIZES, PhotoSize } from "@/lib/sizes";

const GROUPS: PhotoSize["group"][] = ["Standard Print", "Document"];

export default function SizeStep({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (size: PhotoSize) => void;
}) {
  return (
    <div>
      <label htmlFor="size-select" className="sr-only">
        Choose photo size
      </label>
      <div className="relative">
        <select
          id="size-select"
          value={selectedId ?? ""}
          onChange={(e) => {
            const size = PHOTO_SIZES.find((s) => s.id === e.target.value);
            if (size) onSelect(size);
          }}
          className="glass-input focus-ring w-full appearance-none rounded-xl px-4 py-3 pr-10 font-medium text-ink"
        >
          <option value="" disabled>
            Select a print size…
          </option>
          {GROUPS.map((group) => (
            <optgroup key={group} label={group}>
              {PHOTO_SIZES.filter((s) => s.group === group).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-tealDark"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {PHOTO_SIZES.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s)}
            className={`focus-ring rounded-xl px-3 py-2.5 text-left text-xs transition-all ${
              selectedId === s.id
                ? "pill-glass-active"
                : "pill-glass text-inkSoft hover:text-ink"
            }`}
          >
            <span className={`block font-mono font-semibold ${selectedId === s.id ? "text-white" : "text-ink"}`}>
              {s.widthMm}×{s.heightMm}mm
            </span>
            <span className={`mt-0.5 block ${selectedId === s.id ? "text-white/85" : "text-inkSoft"}`}>
              {s.note}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
