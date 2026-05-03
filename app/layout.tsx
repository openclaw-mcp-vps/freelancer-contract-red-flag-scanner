import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Red Flag Scanner – Protect Your Freelance Business",
  description: "AI-powered contract analysis that highlights dangerous clauses, unclear scope, bad payment terms, and IP ownership issues before you sign."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7dde15c7-a26e-458b-b5d8-a45a4d3e12d2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
