"use client";

import { MessageCircle } from "lucide-react";
import { getDesignerWhatsAppUrl } from "@/lib/siteConfig";
import { useBusinessName } from "./BusinessNameProvider";

export default function StickyWhatsApp() {
  const businessName = useBusinessName();
  const href = getDesignerWhatsAppUrl(
    `Hello ${businessName}, I'd like to discuss an interior design project.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2 min-w-[48px] min-h-[48px] px-4 py-3 rounded-full bg-[#1E6B47] hover:bg-[#175438] text-white shadow-lg border border-white/20 text-sm font-medium transition-colors"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
