import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: [
    { path: "./fonts/space-grotesk-500.ttf", weight: "500" },
    { path: "./fonts/space-grotesk-600.ttf", weight: "600" },
    { path: "./fonts/space-grotesk-700.ttf", weight: "700" },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-400.ttf", weight: "400" },
    { path: "./fonts/inter-500.ttf", weight: "500" },
    { path: "./fonts/inter-600.ttf", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.ttf", weight: "400" },
    { path: "./fonts/ibm-plex-mono-500.ttf", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Onyebuchi Festus (Timi) — White-Label Development Partner for Agencies",
  description:
    "White-label web development for agencies by Onyebuchi Festus (Timi). Outsource web apps, CRM integrations, and AI automation without hiring a full-time developer. See RevaCore, NYRE Deals, and So Collab-able.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
