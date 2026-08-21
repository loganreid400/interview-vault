import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Vault | Find the right words",
  description:
    "A practical interview-prep system for turning your real experience into clear, flexible answers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
