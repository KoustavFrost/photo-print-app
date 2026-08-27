import { A4_HEIGHT_MM, A4_WIDTH_MM, PhotoSize } from "./sizes";

export type CropPixels = { x: number; y: number; width: number; height: number };

/** Load an image element from a data URL / object URL. */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Crop an image to the given pixel area and return a new data URL (JPEG). */
export async function getCroppedImage(
  imageSrc: string,
  cropPixels: CropPixels
): Promise<string> {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(cropPixels.width);
  canvas.height = Math.round(cropPixels.height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas context");

  ctx.drawImage(
    image,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return canvas.toDataURL("image/jpeg", 0.95);
}

/** Draw `img` into the destination box using "cover" behaviour (fill + center-crop, no distortion). */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const srcRatio = img.width / img.height;
  const dstRatio = dw / dh;
  let sx = 0,
    sy = 0,
    sw = img.width,
    sh = img.height;

  if (srcRatio > dstRatio) {
    // source is wider than target -> crop left/right
    sh = img.height;
    sw = sh * dstRatio;
    sx = (img.width - sw) / 2;
  } else {
    // source is taller than target -> crop top/bottom
    sw = img.width;
    sh = sw / dstRatio;
    sy = (img.height - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

export type SheetResult = {
  canvas: HTMLCanvasElement;
  columns: number;
  rows: number;
  count: number;
  fitsOnA4: boolean;
  rotatedForFit: boolean;
};

export type SheetOptions = {
  marginMm?: number;
  gapMm?: number;
  dpi?: number;
  showCutLines?: boolean;
  autoRotateForFit?: boolean;
  addBlackBorder?: boolean;
};

/**
 * Build an A4-sized canvas tiled with as many copies of `imageSrc` (at `size`)
 * as will fit, centered, with optional dashed cut-guide lines.
 */
export async function generateA4Sheet(
  imageSrc: string,
  size: PhotoSize,
  options: SheetOptions = {}
): Promise<SheetResult> {
  const {
    marginMm = 5,
    gapMm = 3,
    dpi = 300,
    showCutLines = true,
    autoRotateForFit = true,
    addBlackBorder = false,
  } = options;

  const img = await loadImage(imageSrc);
  const pxPerMm = dpi / 25.4;

  const pageW = Math.round(A4_WIDTH_MM * pxPerMm);
  const pageH = Math.round(A4_HEIGHT_MM * pxPerMm);
  const margin = marginMm * pxPerMm;
  const gap = gapMm * pxPerMm;
  const usableW = pageW - 2 * margin;
  const usableH = pageH - 2 * margin;

  const computeFit = (wMm: number, hMm: number) => {
    const w = wMm * pxPerMm;
    const h = hMm * pxPerMm;
    const cols = Math.floor((usableW + gap) / (w + gap));
    const rows = Math.floor((usableH + gap) / (h + gap));
    return { cols: Math.max(cols, 0), rows: Math.max(rows, 0), w, h };
  };

  const normal = computeFit(size.widthMm, size.heightMm);
  const rotated = autoRotateForFit ? computeFit(size.heightMm, size.widthMm) : { cols: 0, rows: 0, w: 0, h: 0 };

  const useRotated = rotated.cols * rotated.rows > normal.cols * normal.rows;
  const chosen = useRotated ? rotated : normal;

  const canvas = document.createElement("canvas");
  canvas.width = pageW;
  canvas.height = pageH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas context");

  // White page background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, pageW, pageH);

  if (chosen.cols < 1 || chosen.rows < 1) {
    // Doesn't fit even once at full size — scale a single copy to fit the page (contain).
    const scale = Math.min(usableW / (size.widthMm * pxPerMm), usableH / (size.heightMm * pxPerMm));
    const w = size.widthMm * pxPerMm * scale;
    const h = size.heightMm * pxPerMm * scale;
    const dx = (pageW - w) / 2;
    const dy = (pageH - h) / 2;
    drawCover(ctx, img, dx, dy, w, h);
    if (showCutLines) drawCutGuide(ctx, dx, dy, w, h);
    if (addBlackBorder) drawBlackBorder(ctx, dx, dy, w, h);
    return { canvas, columns: 0, rows: 0, count: 0, fitsOnA4: false, rotatedForFit: false };
  }

  const gridW = chosen.cols * chosen.w + (chosen.cols - 1) * gap;
  const gridH = chosen.rows * chosen.h + (chosen.rows - 1) * gap;
  const offsetX = margin + (usableW - gridW) / 2;
  const offsetY = margin + (usableH - gridH) / 2;

  let count = 0;
  for (let r = 0; r < chosen.rows; r++) {
    for (let c = 0; c < chosen.cols; c++) {
      const dx = offsetX + c * (chosen.w + gap);
      const dy = offsetY + r * (chosen.h + gap);
      drawCover(ctx, img, dx, dy, chosen.w, chosen.h);
      if (showCutLines) drawCutGuide(ctx, dx, dy, chosen.w, chosen.h);
      if (addBlackBorder) drawBlackBorder(ctx, dx, dy, chosen.w, chosen.h);
      count++;
    }
  }

  return {
    canvas,
    columns: chosen.cols,
    rows: chosen.rows,
    count,
    fitsOnA4: true,
    rotatedForFit: useRotated,
  };
}

function drawCutGuide(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  ctx.strokeStyle = "rgba(30, 36, 51, 0.35)";
  ctx.lineWidth = Math.max(1, w * 0.0015);
  ctx.setLineDash([w * 0.02, w * 0.015]);
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

function drawBlackBorder(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  ctx.strokeStyle = "#000000";
  const lineWidth = Math.max(1, w * 0.004);
  ctx.lineWidth = lineWidth;
  // Inset by half the line width so the stroke stays within the photo bounds.
  ctx.strokeRect(
    x + lineWidth / 2,
    y + lineWidth / 2,
    w - lineWidth,
    h - lineWidth
  );
  ctx.restore();
}

export function canvasToJpegBlob(canvas: HTMLCanvasElement, quality = 0.95): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Failed to create image"))),
      "image/jpeg",
      quality
    );
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
