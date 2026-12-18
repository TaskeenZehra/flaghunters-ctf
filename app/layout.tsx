import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLAGHUNTERS | KIET Centre of Excellence",
  description:
    "Capture The Flag competition — Think Ethically. Hack Responsibly. Organized by KIET Centre of Excellence.",
  keywords: ["CTF", "cybersecurity", "FLAGHUNTERS", "KIET", "hacking"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="circuit-bg min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
