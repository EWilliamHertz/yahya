import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050816",
};

export const metadata: Metadata = {
  title: "Yahya’s Journey — Vibe-Coding in English & Svenska",
  description:
    "A warm, interactive bilingual guide (English & Swedish) created for Yahya to learn how to vibe-code with Google Cloud Shell and Google AntiGravity (agy).",
  appleWebApp: {
    capable: true,
    title: "Yahya’s Journey",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-dvh flex flex-col selection:bg-indigo-500/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
