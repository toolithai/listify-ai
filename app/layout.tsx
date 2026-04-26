import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Listify AI — Shopify Listing Agent",
  description: "Upload a product photo. Get a complete Shopify listing in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
