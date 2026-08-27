import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SheetPress — Photo Sheet Maker",
  description:
    "Upload a photo, pick a print size, and fill an A4 sheet with copies — ready to print, in seconds. Nothing is uploaded or stored.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body min-h-screen">
        <div className="atmosphere" aria-hidden="true">
          <div
            className="blob animate-drift1 bg-blobViolet"
            style={{ width: 460, height: 460, top: "-8%", left: "-8%" }}
          />
          <div
            className="blob animate-drift2 bg-blobAqua"
            style={{ width: 520, height: 520, top: "10%", right: "-12%" }}
          />
          <div
            className="blob animate-drift3 bg-blobCoral"
            style={{ width: 380, height: 380, bottom: "-10%", left: "18%", opacity: 0.4 }}
          />
        </div>
        {children}
      </body>
    </html>
  );
}
