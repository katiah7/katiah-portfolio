import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "katia — Applied AI, Machine Learning & Data",
  description:
    "Portfolio of katia: projects and experiments across applied AI, machine learning, data, and software engineering.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "katia — Applied AI, Machine Learning & Data",
    description:
      "Building practical technology for problems that matter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
