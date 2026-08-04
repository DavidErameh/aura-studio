"use client";

import { useState } from "react";
import { Facebook, Twitter, Instagram, PinIcon as Pinterest, ArrowRight, Check } from "lucide-react";

export default function NewsletterFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@") || !email.includes(".")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("success");
    setEmail("");
    setErrorMessage("");
    setTimeout(() => {
      setStatus("idle");
    }, 4000);
  };

  return (
    <footer id="footer" className="bg-aura-dark text-white py-12 lg:py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Prompt Title */}
          <div className="text-center lg:text-left">
            <h3 className="font-serif text-xl md:text-2xl font-light tracking-wide text-white/95">
              Stay Inspired – Join Our Newsletter
            </h3>
          </div>

          {/* Email Form */}
          <div className="w-full lg:w-auto max-w-md">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/20 rounded-none px-4 py-3 text-xs tracking-wider text-white placeholder:text-white/40 focus:outline-none focus:border-aura-brass transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-0 top-0 bottom-0 px-4 bg-aura-brass hover:bg-aura-brass/80 text-white flex items-center justify-center transition-colors"
              >
                {status === "success" ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
            {status === "error" && (
              <p className="text-[11px] text-red-400 mt-1">{errorMessage}</p>
            )}
            {status === "success" && (
              <p className="text-[11px] text-emerald-400 mt-1">Thank you for subscribing!</p>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-white/60 hover:text-aura-brass transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-white/60 hover:text-aura-brass transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-white/60 hover:text-aura-brass transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
              className="text-white/60 hover:text-aura-brass transition-colors"
            >
              <Pinterest className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/40 tracking-wider font-light">
          <p>© {new Date().getFullYear()} AURA STUDIO. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white/70 transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white/70 transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
