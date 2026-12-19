"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useBusinessName } from "./BusinessNameProvider";
import { getSellerWhatsAppUrl } from "@/lib/siteConfig";

export default function SampleRibbon() {
  const [dismissed, setDismissed] = useState(false);
  const businessName = useBusinessName();

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Sample website offer"
      className="relative z-50 bg-aura-dark text-white border-b border-white/15 px-3 py-2 sm:px-6"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <p className="text-xs sm:text-sm leading-snug text-white/95">
          Sample website prepared for{" "}
          <span data-biz className="font-semibold text-aura-brass">
            {businessName}
          </span>
          . Like it? Get yours for <span className="font-semibold">₦59,000</span>, ready in 5 days.
        </p>

        <div className="flex items-center shrink-0 gap-1.5">
          <a
            href={getSellerWhatsAppUrl(businessName)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-3.5 sm:px-4 rounded-lg bg-aura-brass text-aura-dark font-semibold text-xs sm:text-sm whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            Get this website
          </a>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss sample banner"
            className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] text-white/75 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
