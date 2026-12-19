"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const DEFAULT_BUSINESS_NAME = "Your Business Name";

interface BusinessNameContextValue {
  businessName: string;
}

const BusinessNameContext = createContext<BusinessNameContextValue>({
  businessName: DEFAULT_BUSINESS_NAME,
});

export function formatBusinessNameFromHash(hash: string): string {
  const cleaned = hash.replace(/^#/, "").trim();
  if (!cleaned) return DEFAULT_BUSINESS_NAME;

  // Ignore in-page section anchors so scrolling to #projects, #services, etc.
  // does not overwrite the business name if no business hash is set.
  const sectionIds = new Set([
    "hero",
    "projects",
    "services",
    "how-it-works",
    "testimonials",
    "pricing",
    "faq",
    "contact",
    "footer",
  ]);
  if (sectionIds.has(cleaned.toLowerCase())) {
    return DEFAULT_BUSINESS_NAME;
  }

  const decoded = decodeURIComponent(cleaned);
  const words = decoded
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  if (words.length === 0) return DEFAULT_BUSINESS_NAME;

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function BusinessNameProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [businessName, setBusinessName] = useState<string>(DEFAULT_BUSINESS_NAME);

  useEffect(() => {
    let lastCustomName = DEFAULT_BUSINESS_NAME;

    const applyFromHash = () => {
      const rawHash = window.location.hash;
      const cleaned = rawHash.replace(/^#/, "").trim().toLowerCase();
      const sectionIds = new Set([
        "hero",
        "projects",
        "services",
        "how-it-works",
        "testimonials",
        "pricing",
        "faq",
        "contact",
        "footer",
      ]);

      // If user clicks an in-page nav anchor, preserve the personalised name
      // that was already active in this session.
      const nextName =
        cleaned && sectionIds.has(cleaned)
          ? lastCustomName
          : formatBusinessNameFromHash(rawHash);

      if (cleaned && !sectionIds.has(cleaned)) {
        lastCustomName = nextName;
      }

      setBusinessName(nextName);
      document.title = `${nextName} | Interior Design & Space Styling`;

      const elements = document.querySelectorAll<HTMLElement>("[data-biz]");
      elements.forEach((el) => {
        el.textContent = nextName;
      });
    };

    applyFromHash();
    window.addEventListener("hashchange", applyFromHash);
    return () => window.removeEventListener("hashchange", applyFromHash);
  }, []);

  return (
    <BusinessNameContext.Provider value={{ businessName }}>
      {children}
    </BusinessNameContext.Provider>
  );
}

export function useBusinessName(): string {
  return useContext(BusinessNameContext).businessName;
}
