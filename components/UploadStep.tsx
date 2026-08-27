"use client";

import { useCallback, useRef, useState } from "react";

export default function UploadStep({ onUpload }: { onUpload: (dataUrl: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File | undefined) => {
      setError(null);
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setError("Please choose an image file (JPEG, PNG, etc.).");
        return;
      }
      if (file.size > 25 * 1024 * 1024) {
        setError("That image is larger than 25 MB. Try a smaller file.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => onUpload(reader.result as string);
      reader.onerror = () => setError("Could not read that file. Please try again.");
      reader.readAsDataURL(file);
    },
    [onUpload]
  );

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`focus-ring reg-mark flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all duration-200 ${
          isDragging
            ? "border-teal bg-teal/10 shadow-glass scale-[1.01]"
            : "glass-soft border-white/70 hover:border-teal/60 hover:bg-white/50"
        }`}
      >
        <div className="glass-input flex h-14 w-14 items-center justify-center rounded-full">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-tealDark">
            <path
              d="M12 16V4m0 0L7 9m5-5l5 5M5 20h14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <p className="font-medium text-ink">Tap to choose a photo, or drag one in</p>
          <p className="mt-1 text-sm text-inkSoft">JPEG or PNG · any standard phone photo works</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
      {error && <p className="mt-3 text-sm font-medium text-red-700">{error}</p>}
      <p className="mt-3 text-xs text-inkFaint">
        Your photo stays in this browser tab — it is never uploaded to a server or saved anywhere.
      </p>
    </div>
  );
}
