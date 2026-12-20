import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jenkins CI/CD — A practical guide",
  description:
    "A friendly, practical introduction to building a CI/CD pipeline with Jenkins, from your first build to deployment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
