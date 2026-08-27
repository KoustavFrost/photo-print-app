export type PhotoSize = {
  id: string;
  label: string;
  group: "Standard Print" | "Document";
  widthMm: number;
  heightMm: number;
  note: string;
};

// 1 inch = 25.4 mm
const inch = (v: number) => Math.round(v * 25.4 * 100) / 100;

export const PHOTO_SIZES: PhotoSize[] = [
  {
    id: "2r",
    label: "2R — Wallet size (2.5 x 3.5 in)",
    group: "Standard Print",
    widthMm: inch(2.5),
    heightMm: inch(3.5),
    note: "Small wallet keepsakes",
  },
  {
    id: "3r",
    label: "3R — Mini size (3.5 x 5.0 in)",
    group: "Standard Print",
    widthMm: inch(3.5),
    heightMm: inch(5.0),
    note: "Compact choice for mini albums",
  },
  {
    id: "4r",
    label: "4R — Standard / 4x6 (4.0 x 6.0 in)",
    group: "Standard Print",
    widthMm: inch(4.0),
    heightMm: inch(6.0),
    note: "Most popular everyday size",
  },
  {
    id: "5r",
    label: "5R — 5x7 (5.0 x 7.0 in)",
    group: "Standard Print",
    widthMm: inch(5.0),
    heightMm: inch(7.0),
    note: "Tabletop portraits and gifting",
  },
  {
    id: "6r",
    label: "6R — 6x8 (6.0 x 8.0 in)",
    group: "Standard Print",
    widthMm: inch(6.0),
    heightMm: inch(8.0),
    note: "Middle-ground desk display size",
  },
  {
    id: "8r",
    label: "8R — 8x10 (8.0 x 10.0 in)",
    group: "Standard Print",
    widthMm: inch(8.0),
    heightMm: inch(10.0),
    note: "Classic size for framing portraits",
  },
  {
    id: "12x18",
    label: "12x18 — Large statement size",
    group: "Standard Print",
    widthMm: inch(12.0),
    heightMm: inch(18.0),
    note: "Large format wall posters (does not tile on A4)",
  },
  {
    id: "passport-in",
    label: "Indian Passport / Visa Photo (35 x 45 mm)",
    group: "Document",
    widthMm: 35,
    heightMm: 45,
    note: "White background required for official use",
  },
];

export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
