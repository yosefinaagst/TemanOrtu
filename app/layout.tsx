import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TemanOrtu — Pendamping Lansia",
  description: "Pantau obat, jadwal kontrol, dan kabar orang tua bersama seluruh keluarga.",
};

export const viewport: Viewport = {
  themeColor: "#157347",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
