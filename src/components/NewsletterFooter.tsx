"use client";

import { useState } from "react";
import { Facebook, Twitter, Instagram, PinIcon as Pinterest, ArrowRight, Check } from "lucide-react";

export default function ProposalFooter() {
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

    console.log("[LEAD CAPTURED - FOOTER TALK TO AN AGENT]", {
      email,
      timestamp: new Date().toISOString(),
      source: "Footer Agent Contact Bar",
    });

    setStatus("success");
    setEmail("");
    setErrorMessage("");
    setTimeout(() => {
      setStatus("idle");
    }, 5000);
  };

  return (
    <footer id="footer" className="bg-aura-dark text-white py-14 lg:py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* Proposal Callout */}
          <div className="text-center lg:text-left max-w-lg">
            <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-aura-brass block mb-2">
              Bespoke Interior Consultation
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light tracking-wide text-white/95 mb-2">
              Ready to Transform Your Residence?
            </h3>
            <p className="font-sans text-xs text-white/70 font-light leading-relaxed">
              Connect with a principal interior agent for a preliminary spatial scope, material consultation, and cost estimate.
            </p>
          </div>

          {/* Email Lead Input Form */}
          <div className="w-full lg:w-auto max-w-md">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Enter your work or personal email"
                className="w-full bg-white/5 border border-white/20 rounded-2xl px-4 py-3.5 text-xs tracking-wider text-white placeholder:text-white/40 focus:outline-none focus:border-aura-brass transition-colors"
              />
              <button
                type="submit"
                aria-label="Talk to an Agent"
                className="w-full sm:w-auto rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md hover:bg-aura-brass text-white text-xs uppercase tracking-widest font-sans font-medium px-6 py-3.5 flex items-center justify-center space-x-2 transition-all duration-300 whitespace-nowrap shadow-xl group"
              >
                {status === "success" ? (
                  <span className="flex items-center space-x-1">
                    <Check className="w-4 h-4" />
                    <span>Sent</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-2">
                    <span>Talk to an agent</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </button>
            </form>
            {status === "error" && (
              <p className="text-[11px] text-red-400 mt-1">{errorMessage}</p>
            )}
            {status === "success" && (
              <p className="text-[11px] text-emerald-400 mt-1.5">
                Thank you! Your request has been logged. Our interior agent will reach out within 24 hours.
              </p>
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
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/40 tracking-wider font-light">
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
