import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Audience Oracle | Discover Hidden Audience Insights",
  description: "Uncover the hidden interests of your Instagram audience and get personalized content recommendations powered by AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
