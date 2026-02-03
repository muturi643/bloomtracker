import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BloomTracker",
  description: "AI-powered personal growth tracker with a blooming digital garden",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}