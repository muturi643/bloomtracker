import type { Metadata } from "next";
import "./globals.css";
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "BloomTracker - AI Habit Garden",
  description: "Watch your daily habits bloom into a vibrant digital garden — powered by real-time AI insights that help you grow personally.",
  keywords: "habits, tracker, productivity, AI, garden, personal growth, daily tracker",
  authors: [{ name: "BloomTracker Team" }],
  creator: "BloomTracker",
  icons: {
    icon: "/favicon.ico",
    apple: "/icon-192.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "BloomTracker",
  },
  formatDetection: {
    telephone: false,
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bloomtracker.vercel.app",
    title: "BloomTracker - AI Habit Garden",
    description: "Watch your daily habits bloom into a vibrant digital garden",
    images: [
      {
        url: "/icon-512.svg",
        width: 512,
        height: 512,
        alt: "BloomTracker Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BloomTracker - AI Habit Garden",
    description: "Watch your daily habits bloom into a vibrant digital garden",
    images: ["/icon-512.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#166534" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#022c22" media="(prefers-color-scheme: dark)" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="BloomTracker" />
        <meta name="msapplication-TileColor" content="#166534" />
        <link rel="icon" type="image/svg+xml" href="/icon-192.svg" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}