"use client";

import Link from "next/link";
import { MessageCircle, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import {
  AREA_PLACEHOLDER,
  WORKING_HOURS_PLACEHOLDER,
  SOCIAL_LINKS,
  getDesignerWhatsAppUrl,
} from "@/lib/siteConfig";
import { useBusinessName } from "./BusinessNameProvider";

export default function ProposalFooter() {
  const businessName = useBusinessName();
  const whatsappUrl = getDesignerWhatsAppUrl(
    `Hello ${businessName}, I'd like to book a consultation or ask about your interior design services.`
  );

  const hasSocialLinks = Boolean(
    SOCIAL_LINKS.instagram || SOCIAL_LINKS.facebook
  );

  return (
    <footer
      id="contact"
      className="bg-aura-dark text-white py-14 sm:py-16 px-4 sm:px-6 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-white/10">
          <div className="max-w-lg">
            <p
              data-biz
              className="text-xs uppercase tracking-widest font-semibold text-aura-brass mb-2"
            >
              {businessName}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              Ready to plan your space?
            </h2>
            <p className="text-sm text-white/80 leading-relaxed mb-5">
              Send us a message on WhatsApp with photos of your rooms or your floor plan, and we will guide you on next steps.
            </p>

            <div className="space-y-2 text-xs sm:text-sm text-white/75">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-aura-brass shrink-0" />
                <span>Service area: {AREA_PLACEHOLDER}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-aura-brass shrink-0" />
                <span>Working hours: {WORKING_HOURS_PLACEHOLDER}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#1E6B47] hover:bg-[#175438] text-white text-sm font-semibold transition-colors w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>

            {hasSocialLinks && (
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.instagram && (
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center text-white/75 hover:text-aura-brass"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {SOCIAL_LINKS.facebook && (
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center text-white/75 hover:text-aura-brass"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span data-biz>{businessName}</span>. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="min-h-[48px] inline-flex items-center hover:text-white transition-colors"
          >
            Privacy Notice (NDPA)
          </Link>
        </div>
      </div>
    </footer>
  );
}
