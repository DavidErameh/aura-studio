import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice | Interior Design Studio",
  description:
    "Plain-English privacy notice explaining how contact details are handled in line with the Nigeria Data Protection Act (NDPA).",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-aura-cream text-aura-charcoal py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[48px] text-sm font-medium text-aura-dark hover:text-aura-brass mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>

        <h1 className="text-3xl font-semibold text-aura-dark mb-6">
          Privacy Notice
        </h1>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-aura-charcoal/90">
          <p>
            This website is committed to protecting your personal information in
            line with the <strong>Nigeria Data Protection Act (NDPA)</strong>.
          </p>

          <section>
            <h2 className="text-lg font-semibold text-aura-dark mb-2">
              1. What information we collect
            </h2>
            <p>
              When you message us on WhatsApp or call us, we only receive the
              contact details you choose to share — such as your name, phone
              number, project location, room photos, and budget range. This
              website does not use tracking cookies or hidden forms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-aura-dark mb-2">
              2. How we use your details
            </h2>
            <p>
              We use your contact details solely to reply to your enquiry,
              prepare your design quote, schedule site visits, and deliver your
              interior design project. We never sell, rent, or share your
              number or address with third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-aura-dark mb-2">
              3. Your rights
            </h2>
            <p>
              Under the NDPA, you may ask us at any time to show you what
              details we hold, correct any mistakes, or delete your messages and
              contact record. Simply reach out via WhatsApp or phone to make
              that request.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
