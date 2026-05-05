import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hearth — the home for your shop",
  description:
    "One warm dashboard for orders, social, profit, and bills. Built for creator-sellers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
