import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EdgeWorks",
  description: "Innovating with clarity and purpose",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-white shadow-sm border-b">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-indigo-600">EdgeWorks</h1>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-indigo-600">Home</Link>
              <Link href="/about" className="hover:text-indigo-600">About</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
