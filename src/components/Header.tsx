"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useBusinessName } from "./BusinessNameProvider";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const businessName = useBusinessName();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "How it works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-3 z-40 flex justify-center px-3 sm:px-4 -mb-[72px]">
      <div
        className={`w-full max-w-5xl rounded-full border px-5 sm:px-7 py-2.5 flex items-center justify-between transition-colors duration-200 shadow-lg ${
          isScrolled
            ? "bg-aura-dark/90 backdrop-blur-md border-white/25"
            : "bg-black/45 backdrop-blur-sm border-white/20"
        }`}
      >
        <a
          href="#hero"
          data-biz
          className="text-base sm:text-lg font-semibold tracking-wide text-white truncate max-w-[200px] sm:max-w-xs min-h-[48px] inline-flex items-center"
        >
          {businessName}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-wider font-medium text-white/90 hover:text-aura-brass transition-colors min-h-[48px] inline-flex items-center px-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="md:hidden text-white min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-50 bg-aura-dark/95 border border-white/20 rounded-2xl shadow-2xl p-4">
          <nav aria-label="Mobile navigation" className="flex flex-col items-stretch space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-wider font-medium text-white hover:text-aura-brass min-h-[48px] flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
