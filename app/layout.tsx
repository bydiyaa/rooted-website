import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rooted | Be the root generation",
  description: "A story game that gets Gen Z planting trees.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&family=Fredoka:wght@500;700&family=Pixelify+Sans:wght@700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
