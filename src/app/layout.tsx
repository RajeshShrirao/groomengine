import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextReach Studio — Premium Booking Experience for Elite Pet Care",
  description:
    "Frictionless 24/7 client intake engineered for luxury grooming salons.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
