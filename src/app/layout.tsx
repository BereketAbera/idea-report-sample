import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { site } from "@/site";
import { Install } from "@/components/install";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = { title: site.name, description: site.tagline, appleWebApp: { capable: true, title: site.name, statusBarStyle: "black-translucent" }, icons: { apple: "/icon-192.png" } };
export const viewport = { themeColor: "#0a0c10" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-preset={site.preset} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
            <Link href="/" className="font-semibold tracking-tight">{site.name}</Link>
            <nav className="flex gap-4 text-sm text-muted">
              {site.nav.map((n) => (
                <Link key={n.href} href={n.href} className="hover:text-text">{n.label}</Link>
              ))}
            </nav>
            <span className="ml-auto flex items-center gap-3"><Install /><span className="badge">Sample · fictional data</span></span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">{children}</main>
        <footer className="border-t border-line py-4 text-center text-xs text-muted">A working sample on fictional data. No real people, companies or records.</footer>
      </body>
    </html>
  );
}
