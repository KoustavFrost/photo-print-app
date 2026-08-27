"use client";

import { useCallback, useState } from "react";
import Cropper, { Area, Point } from "react-easy-crop";
import { getCroppedImage } from "@/lib/canvasUtils";

const ASPECTS: { label: string; value: number }[] = [
  { label: "Free", value: 0 },
  { label: "Square", value: 1 },
  { label: "Portrait", value: 3 / 4 },
  { label: "Passport", value: 35 / 45 },
];

export default function CropStep({
  imageSrc,
  onConfirm,
}: {
  imageSrc: string;
  onConfirm: (croppedDataUrl: string) => void;
}) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspectIndex, setAspectIndex] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);

  const onCropComplete = useCallback((_: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleConfirm = async () => {
    if (!croppedAreaPixels) return;
    setBusy(true);
    try {
      const cropped = await getCroppedImage(imageSrc, croppedAreaPixels);
      onConfirm(cropped);
    } finally {
      setBusy(false);
    }
  };

  const aspect = ASPECTS[aspectIndex].value;

  return (
    <div>
      <div className="glass-strong relative h-80 w-full overflow-hidden rounded-2xl p-1 sm:h-96">
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspect === 0 ? 4 / 3 : aspect}
            cropShape="rect"
            showGrid
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-inkSoft">Guide:</span>
        {ASPECTS.map((a, i) => (
          <button
            key={a.label}
            onClick={() => setAspectIndex(i)}
            className={`focus-ring rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
              aspectIndex === i ? "pill-glass-active" : "pill-glass text-inkSoft"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="glass-soft mt-4 flex items-center gap-3 rounded-full px-4 py-2.5">
        <label htmlFor="zoom" className="font-mono text-xs uppercase tracking-wide text-inkSoft">
          Zoom
        </label>
        <input
          id="zoom"
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="focus-ring h-1.5 flex-1"
        />
      </div>

      <p className="mt-3 text-xs text-inkFaint">
        Drag to reposition, pinch or use the slider to zoom. The exact final crop area will still
        be fitted to the print size you choose next.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          onClick={handleConfirm}
          disabled={busy}
          className="btn-glass-primary focus-ring rounded-xl px-5 py-2.5 text-sm font-semibold"
        >
          {busy ? "Cropping…" : "Use this crop"}
        </button>
      </div>
    </div>
  );
}
