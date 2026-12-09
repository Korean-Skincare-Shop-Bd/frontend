import React from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/company-info";

export const metadata: Metadata = {
  title: "Return & Refund Policy | Korean Skincare Shop BD",
  description:
    "Return and refund policy of Korean Skincare Shop BD: eligibility, how to request a return, and refund timeline of 7 to 10 working days.",
  openGraph: {
    title: "Return & Refund Policy",
    description: "Learn how returns and refunds work at Korean Skincare Shop BD.",
    url: "https://www.koreanskincareshopbd.com/refund-policy",
    type: "website",
    images: [{ url: "/logo2.png", width: 1200, height: 630, alt: "Return & Refund Policy" }],
  },
};

const RefundPolicyPage: React.FC = () => {
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto px-4 py-8 max-w-4xl container">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-4 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <RotateCcw className="w-8 h-8 text-primary" />
            <h1 className="font-bold text-foreground text-3xl">Return &amp; Refund Policy</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Last updated: {new Date().getFullYear()}
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="mb-3 font-semibold text-foreground text-xl">1. Return Eligibility</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>You may request a return within 7 days of receiving your order.</li>
              <li>Items must be unused, sealed, and in their original packaging.</li>
              <li>
                If you received a damaged, defective, or incorrect product, contact us within 48 hours of
                delivery with photos of the item and packaging.
              </li>
            </ul>
          </section>

          <section className="bg-amber-50 dark:bg-amber-950/20 p-4 border border-amber-200 dark:border-amber-800 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="flex-shrink-0 mt-0.5 w-5 h-5 text-amber-600" />
              <div>
                <h2 className="mb-1 font-medium text-amber-800 dark:text-amber-200">Non-Returnable Items</h2>
                <ul className="space-y-1 text-amber-700 dark:text-amber-300 text-sm">
                  <li>• Opened, used, or tested skincare, makeup, and personal care products (hygiene reasons)</li>
                  <li>• Items without original packaging or seals</li>
                  <li>• Products damaged by the customer after delivery</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-3 font-semibold text-foreground text-xl">2. How to Request a Return</h2>
            <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
              <li>
                Contact us at{" "}
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary hover:underline">
                  {COMPANY_INFO.email}
                </a>{" "}
                or WhatsApp{" "}
                <a href="https://wa.me/8801534554311" className="text-primary hover:underline">
                  {COMPANY_INFO.phone}
                </a>{" "}
                with your order number and reason for return.
              </li>
              <li>Our team will review your request and confirm approval.</li>
              <li>Send the item back as instructed by our team.</li>
              <li>We inspect the returned item and confirm the refund.</li>
            </ol>
          </section>

          <section className="p-6 border border-border rounded-lg">
            <h2 className="mb-3 font-semibold text-foreground text-xl">3. Refund Timeline</h2>
            <p className="mb-3 text-muted-foreground">
              Once your return is received and approved, your refund will be processed within{" "}
              <strong className="text-foreground">7 to 10 working days</strong>.
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside text-sm">
              <li>Online payments (bKash, card, mobile banking, net banking) are refunded to the original payment method.</li>
              <li>Cash on delivery orders are refunded via bKash or bank transfer to an account you provide.</li>
              <li>The time it takes to appear in your account may vary depending on your bank or payment provider.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-semibold text-foreground text-xl">4. Order Cancellation</h2>
            <p className="text-muted-foreground">
              You may cancel an order before it is shipped by contacting us. If you already paid online, the
              amount will be refunded within 7 to 10 working days.
            </p>
          </section>

          <section className="bg-muted/50 p-6 rounded-lg">
            <h2 className="mb-3 font-semibold text-foreground text-xl">5. Contact Us</h2>
            <p className="mb-2 text-muted-foreground">
              {COMPANY_INFO.name}, {COMPANY_INFO.registeredAddress}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary hover:underline">
                {COMPANY_INFO.email}
              </a>
              <span className="text-muted-foreground">•</span>
              <a href="https://wa.me/8801534554311" className="text-primary hover:underline">
                {COMPANY_INFO.phone}
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyPage;
