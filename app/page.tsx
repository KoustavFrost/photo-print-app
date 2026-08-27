"use client";

import { useMemo, useState } from "react";
import StepShell from "@/components/StepShell";
import UploadStep from "@/components/UploadStep";
import CropStep from "@/components/CropStep";
import SizeStep from "@/components/SizeStep";
import PreviewStep from "@/components/PreviewStep";
import { PhotoSize } from "@/lib/sizes";

export default function Home() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [size, setSize] = useState<PhotoSize | null>(null);

  const step = useMemo(() => {
    if (!originalImage) return 1;
    if (!croppedImage) return 2;
    if (!size) return 3;
    return 4;
  }, [originalImage, croppedImage, size]);

  const statusFor = (n: number) => (step === n ? "active" : step > n ? "done" : "locked");

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <header className="mb-10 text-center sm:mb-14">
        <span className="glass-soft inline-block rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-tealDark">
          A4 Photo Sheet Maker
        </span>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          SheetPress
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-inkSoft sm:text-base">
          Upload one photo, pick a print size, and get an A4 sheet tiled with copies —
          ready to print and cut. No uploads, no storage, done in your browser.
        </p>
      </header>

      <div className="glass-strong rounded-[28px] p-3 shadow-glassLg sm:p-5">
        <div className="space-y-4">
          <StepShell
            number={1}
            title="Upload your photo"
            description="Choose a headshot or any standard photo from your phone."
            status={statusFor(1)}
            editLabel="Replace photo"
            onEdit={() => {
              setOriginalImage(null);
              setCroppedImage(null);
              setSize(null);
            }}
          >
            {originalImage && step > 1 ? (
              <ThumbnailRow src={originalImage} label="Uploaded" />
            ) : (
              <UploadStep onUpload={(dataUrl) => setOriginalImage(dataUrl)} />
            )}
          </StepShell>

          <StepShell
            number={2}
            title="Crop it in"
            description="Frame the photo the way you want it printed. You can skip fine-tuning later too."
            status={statusFor(2)}
            editLabel="Re-crop"
            onEdit={() => {
              setCroppedImage(null);
              setSize(null);
            }}
          >
            {originalImage && step === 2 && (
              <CropStep imageSrc={originalImage} onConfirm={(dataUrl) => setCroppedImage(dataUrl)} />
            )}
            {croppedImage && step > 2 && <ThumbnailRow src={croppedImage} label="Cropped" />}
          </StepShell>

          <StepShell
            number={3}
            title="Choose the print size"
            description="Pick a standard size — the app fits as many copies as possible onto one A4 sheet."
            status={statusFor(3)}
            editLabel="Change size"
            onEdit={() => setSize(null)}
          >
            {croppedImage && step === 3 && (
              <SizeStep selectedId={size?.id ?? null} onSelect={(s) => setSize(s)} />
            )}
            {size && step > 3 && (
              <p className="text-sm font-medium text-ink">
                {size.label}{" "}
                <span className="font-mono text-inkSoft">
                  ({size.widthMm}×{size.heightMm}mm)
                </span>
              </p>
            )}
          </StepShell>

          <StepShell
            number={4}
            title="Preview & download"
            description="Review the filled A4 sheet, then download it as a JPEG or PDF for printing."
            status={statusFor(4)}
          >
            {croppedImage && size && step === 4 && (
              <PreviewStep imageSrc={croppedImage} size={size} />
            )}
          </StepShell>
        </div>
      </div>

      <footer className="mt-8 text-center text-xs text-inkFaint">
        Built for print shops — everything runs locally in your browser. Refreshing the page
        clears the photo.
      </footer>
    </main>
  );
}

function ThumbnailRow({ src, label }: { src: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        className="h-16 w-16 flex-none rounded-xl border border-white/70 object-cover shadow-glass"
      />
      <span className="text-sm text-inkSoft">{label}</span>
    </div>
  );
}
