"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Philosophy", href: "#philosophy" },
    { name: "Interiors", href: "#projects" },
    { name: "Careers", href: "#process" },
    { name: "Contact", href: "#footer" },
  ];

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4">
      {/* Floating Detached Liquid Glass Navbar */}
      <div
        className={`w-full max-w-5xl rounded-full border border-white/25 px-6 sm:px-8 py-3.5 flex items-center justify-between transition-all duration-500 shadow-2xl ${
          isScrolled
            ? "bg-black/40 backdrop-blur-xl border-white/30 py-3"
            : "bg-white/10 backdrop-blur-md border-white/20"
        }`}
      >
        {/* Wordmark Logo - White Text */}
        <a
          href="#hero"
          className="font-serif text-lg sm:text-xl tracking-[0.2em] font-normal uppercase text-white hover:text-aura-brass transition-colors"
        >
          AURA STUDIO
        </a>

        {/* Desktop Navigation - White Text */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-sans font-medium text-white/90 hover:text-white transition-colors relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-aura-brass transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button - White Text */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="md:hidden text-white p-1 hover:text-aura-brass transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Liquid Glass Drawer */}
      <div
        className={`md:hidden fixed inset-x-6 top-20 bg-black/60 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-80 opacity-100 py-6" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="flex flex-col items-center space-y-5 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs uppercase tracking-widest font-sans font-medium text-white hover:text-aura-brass transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
