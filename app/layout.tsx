import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArtCraft — AI 3D Studio",
  description: "Create, preview and organize 3D ideas with ArtCraft.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}