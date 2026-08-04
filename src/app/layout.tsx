import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA STUDIO — Luxury Interior Styling Studio",
  description: "Aura Studio is a high-end interior styling studio specializing in bespoke residential, architectural, and commercial interior design.",
  keywords: ["Interior Design", "Luxury Interiors", "Aura Studio", "Interior Stylist", "Architecture", "High-End Homes"],
  openGraph: {
    title: "AURA STUDIO — Luxury Interior Styling Studio",
    description: "Bespoke residential & architectural interior styling studio.",
    url: "https://aurastudio.design",
    siteName: "Aura Studio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-aura-taupe text-aura-charcoal antialiased selection:bg-aura-brass selection:text-white">
        {children}
      </body>
    </html>
  );
}
