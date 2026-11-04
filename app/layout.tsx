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
  title: "Timi Festus — Full-Stack Developer | AI Automation & CRM Integration Specialist",
  description:
    "Full-stack development, AI automation, and CRM integrations by Timi Festus. Custom CRMs, GoHighLevel, n8n workflows, SaaS applications, and customer portals. Explore RevaCore, my flagship AI-powered CRM.",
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
