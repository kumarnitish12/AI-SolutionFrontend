import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CompareProvider } from "@/context/compare-context";
import { SavedProvider } from "@/context/saved-context";

export const metadata: Metadata = {
  title: "College Discovery Platform",
  description: "Discover, compare and predict your best-fit colleges"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CompareProvider>
          <SavedProvider>
            <header className="border-b bg-white">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <Link href="/" className="text-lg font-semibold text-slate-900">
                  College Decision Platform
                </Link>
                <nav className="flex gap-4 text-sm text-slate-700">
                  <Link href="/">Colleges</Link>
                  <Link href="/saved">Saved</Link>
                  <Link href="/compare">Compare</Link>
                  <Link href="/predict">Predictor</Link>
                </nav>
              </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
          </SavedProvider>
        </CompareProvider>
      </body>
    </html>
  );
}
