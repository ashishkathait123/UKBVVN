import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "UKBVVN Portal — Prototype (Bilingual hi/en)",
  description:
    "Frontend prototype of the UKBVVN Integrated Loan, Scheme, Training & Beneficiary Management Portal.",
  icons: {
    icon: "/images/uttarakhand-govt-logo.png",
    shortcut: "/images/uttarakhand-govt-logo.png",
    apple: "/images/uttarakhand-govt-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <head>
        {/* Resilient font fallback: loads Noto Sans Devanagari + Inter when online; falls back cleanly offline */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
