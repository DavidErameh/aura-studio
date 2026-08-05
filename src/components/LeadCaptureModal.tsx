"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight, FileText } from "lucide-react";

declare global {
  interface Window {
    __aura_modal_shown?: boolean;
  }
}

export default function LeadCaptureModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Check in-memory single-session flag
    if (window.__aura_modal_shown) return;

    const triggerModal = () => {
      if (!window.__aura_modal_shown) {
        window.__aura_modal_shown = true;
        setIsOpen(true);
      }
    };

    // Desktop Exit-Intent: Cursor moves towards top of viewport
    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 10) {
        triggerModal();
        document.removeEventListener("mousemove", handleMouseMove);
      }
    };

    // Smooth Automatic Popup: Trigger 20 seconds after full site load
    const timer = setTimeout(() => {
      triggerModal();
    }, 20000);

    // Mobile Scroll Depth Fallback: Trigger at > 70% page scroll
    const handleScroll = () => {
      const scrollDepth =
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (scrollDepth > 0.7) {
        triggerModal();
        window.removeEventListener("scroll", handleScroll);
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@") || !email.includes(".")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    console.log("[LEAD CAPTURED - 20s POPUP PROPOSAL REQUEST]", {
      email,
      timestamp: new Date().toISOString(),
      source: "Timed 20s / Exit-Intent Modal",
    });

    setStatus("success");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md transition-all duration-700 animate-fade-in"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg bg-aura-cream border border-aura-brass/40 p-8 sm:p-10 shadow-2xl rounded-sm text-aura-charcoal transform transition-all duration-500 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dismiss Button */}
        <button
          onClick={handleClose}
          aria-label="Dismiss Modal"
          className="absolute top-4 right-4 p-2 text-aura-charcoal/60 hover:text-aura-dark transition-colors"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {status === "success" ? (
          /* Confirmation Success State */
          <div className="text-center py-6 animate-fade-in">
            <div className="w-14 h-14 bg-aura-brass/10 text-aura-brass rounded-full flex items-center justify-center mx-auto mb-4 border border-aura-brass/30">
              <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-aura-dark mb-3">
              Proposal Request Received
            </h3>
            <p className="font-sans text-xs sm:text-sm text-aura-charcoal/80 leading-relaxed max-w-sm mx-auto font-light mb-6">
              Thank you. Your design sample package has been generated. Our principal stylist will review your request and reach out within 24 hours.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-2.5 bg-aura-dark hover:bg-aura-brass text-white text-xs uppercase tracking-widest font-sans transition-colors"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          /* Lead Capture Form State */
          <div>
            <div className="flex items-center space-x-2 text-aura-brass mb-3">
              <FileText className="w-4 h-4 stroke-[1.5]" />
              <span className="text-[11px] uppercase tracking-widest font-sans font-semibold">
                Complimentary Consultation
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-aura-dark mb-3 leading-snug">
              See Design Samples & Get a Custom Proposal
            </h3>

            <p className="font-sans text-xs sm:text-sm text-aura-charcoal/80 leading-relaxed font-light mb-6">
              Request a tailored design sample portfolio and custom scope estimate for your property—plus a limited-time consultation credit for new clients.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Enter your work or personal email"
                  className="w-full bg-white border border-aura-brass/40 rounded-none px-4 py-3 text-xs tracking-wider text-aura-dark placeholder:text-aura-charcoal/40 focus:outline-none focus:border-aura-dark transition-colors"
                />
                {status === "error" && (
                  <p className="text-[11px] text-red-600 mt-1">{errorMessage}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-aura-dark hover:bg-aura-brass text-white py-3.5 px-6 text-xs uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-2 transition-colors group"
              >
                <span>Send Me the Proposal</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[10px] text-center text-aura-charcoal/50 tracking-wider uppercase font-light pt-1">
                Zero commitment • Strict privacy guaranteed
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
