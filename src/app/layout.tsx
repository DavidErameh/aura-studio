import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BusinessNameProvider } from "@/components/BusinessNameProvider";
import { SITE_URL } from "@/lib/siteConfig";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Your Business Name | Interior Design & Space Styling",
  description:
    "Practical interior design, decoration, space planning, and full furnishing for homes, apartments, offices, and shops. Chat with us on WhatsApp to get started.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Your Business Name | Interior Design & Space Styling",
    description:
      "Turning your ideas into comfortable, well-arranged homes and workspaces.",
    url: SITE_URL,
    siteName: "Your Business Name",
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="font-sans bg-aura-taupe text-aura-charcoal antialiased selection:bg-aura-brass selection:text-white">
        <BusinessNameProvider>{children}</BusinessNameProvider>
      </body>
    </html>
  );
}
