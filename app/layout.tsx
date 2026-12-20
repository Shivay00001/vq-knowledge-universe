import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import { TabBar } from "@/components/TabBar";
import { Pwa } from "@/components/Pwa";

// The app ships as a static site, so the policy travels in a meta tag. Next needs
// inline scripts and styles for hydration; everything else is same-origin only.
export const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const metadata: Metadata = {
  title: "Knowledge Universe — Impossible Research Book",
  description: "The working cockpit for a 40-volume, 105-book knowledge project.",
};

export const viewport: Viewport = {
  themeColor: "#0a1020",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/icons/favicon-32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
      </head>
      <body className="font-sans bg-ink text-parchment antialiased">
        <Pwa />
        <ProgressProvider>
          <div
            className="mx-auto w-full max-w-page min-h-screen"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "calc(6rem + env(safe-area-inset-bottom))",
            }}
          >
            {children}
          </div>
          <TabBar />
        </ProgressProvider>
      </body>
    </html>
  );
}
