import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ajay CV Maker",
  description: "Private English/German CV maker with PDF export"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
