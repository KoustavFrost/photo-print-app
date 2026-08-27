"use client";

import { useEffect, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import { PhotoSize, A4_WIDTH_MM, A4_HEIGHT_MM } from "@/lib/sizes";
import { generateA4Sheet, canvasToJpegBlob, downloadBlob, SheetResult } from "@/lib/canvasUtils";

export default function PreviewStep({
  imageSrc,
  size,
}: {
  imageSrc: string;
  size: PhotoSize;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showCutLines, setShowCutLines] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [addBlackBorder, setAddBlackBorder] = useState(false);
  const [result, setResult] = useState<SheetResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<"jpeg" | "pdf" | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    generateA4Sheet(imageSrc, size, {
      showCutLines,
      autoRotateForFit: autoRotate,
      addBlackBorder,
    }).then((res) => {
      if (cancelled) return;
      setResult(res);
      const container = containerRef.current;
      if (container) {
        container.innerHTML = "";
        res.canvas.style.width = "100%";
        res.canvas.style.height = "auto";
        res.canvas.style.display = "block";
        res.canvas.style.borderRadius = "10px";
        container.appendChild(res.canvas);
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [imageSrc, size, showCutLines, autoRotate, addBlackBorder]);

  const handleDownloadJpeg = async () => {
    if (!result) return;
    setDownloading("jpeg");
    try {
      const blob = await canvasToJpegBlob(result.canvas, 0.95);
      downloadBlob(blob, `photo-sheet-${size.id}.jpg`);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadPdf = async () => {
    if (!result) return;
    setDownloading("pdf");
    try {
      const dataUrl = result.canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      pdf.addImage(dataUrl, "JPEG", 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM);
      pdf.save(`photo-sheet-${size.id}.pdf`);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="lg:w-2/3">
          <div className="reg-mark glass-strong mx-auto max-w-sm rounded-2xl p-2 shadow-glassLg lg:max-w-none">
            <div
              ref={containerRef}
              className="w-full overflow-hidden rounded-xl"
              style={{ aspectRatio: `${A4_WIDTH_MM} / ${A4_HEIGHT_MM}` }}
              aria-label="A4 sheet preview"
            />
          </div>
          <p className="mt-2 text-center text-xs text-inkFaint lg:text-left">
            Preview — A4 (210 × 297 mm), rendered at 300 DPI for print quality
          </p>
        </div>

        <div className="lg:w-1/3">
          <div className="glass rounded-2xl p-4 shadow-glass">
            {loading || !result ? (
              <p className="text-sm text-inkSoft">Arranging your sheet…</p>
            ) : result.fitsOnA4 ? (
              <>
                <p className="font-mono text-xs uppercase tracking-wide text-tealDark">Layout</p>
                <p className="mt-1 font-display text-2xl font-semibold text-ink">
                  {result.count} copies
                </p>
                <p className="mt-1 text-sm text-inkSoft">
                  {result.columns} columns × {result.rows} rows
                  {result.rotatedForFit ? " · rotated for best fit" : ""}
                </p>
              </>
            ) : (
              <p className="text-sm text-amber">
                This size is larger than an A4 sheet, so only one scaled-down copy is shown for
                preview. Use a larger paper size to print it at full scale.
              </p>
            )}

            <div className="glass-well mt-4 space-y-1 rounded-xl px-3 py-2">
              <label className="flex items-center justify-between py-1.5 text-sm">
                <span className="text-inkSoft">Show cut guides</span>
                <input
                  type="checkbox"
                  checked={showCutLines}
                  onChange={(e) => setShowCutLines(e.target.checked)}
                  className="h-4 w-4 accent-teal"
                />
              </label>
              <label className="flex items-center justify-between py-1.5 text-sm">
                <span className="text-inkSoft">Auto-rotate to fit more</span>
                <input
                  type="checkbox"
                  checked={autoRotate}
                  onChange={(e) => setAutoRotate(e.target.checked)}
                  className="h-4 w-4 accent-teal"
                />
              </label>
              <label className="flex items-center justify-between py-1.5 text-sm">
                <span className="text-inkSoft">Add black border</span>
                <input
                  type="checkbox"
                  checked={addBlackBorder}
                  onChange={(e) => setAddBlackBorder(e.target.checked)}
                  className="h-4 w-4 accent-teal"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                onClick={handleDownloadJpeg}
                disabled={loading || downloading !== null}
                className="btn-glass-primary focus-ring rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {downloading === "jpeg" ? "Preparing…" : "Download JPEG"}
              </button>
              <button
                onClick={handleDownloadPdf}
                disabled={loading || downloading !== null}
                className="btn-glass-secondary focus-ring rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {downloading === "pdf" ? "Preparing…" : "Download PDF"}
              </button>
            </div>
            <p className="mt-3 text-xs text-inkFaint">
              Nothing is uploaded — the sheet is generated and downloaded directly in your browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
