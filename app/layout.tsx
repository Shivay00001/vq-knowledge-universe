import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import { TabBar } from "@/components/TabBar";

export const metadata: Metadata = {
  title: "Knowledge Universe — Impossible Research Book",
  description: "The working cockpit for a 40-volume, 105-book knowledge project.",
};

export const viewport: Viewport = {
  themeColor: "#0a1020",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-ink text-parchment antialiased">
        <ProgressProvider>
          <div className="mx-auto w-full max-w-page min-h-screen pb-24">{children}</div>
          <TabBar />
        </ProgressProvider>
      </body>
    </html>
  );
}
