import Link from "next/link";
import { PLATFORM_NAME } from "@/lib/config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-700/50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-4 justify-center text-sm text-slate-400">
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
            Terms & Conditions
          </Link>
          <Link href="/cancellation-and-refund" className="hover:text-white transition-colors">
            Cancellation & Refund
          </Link>
          <Link href="/shipping-and-delivery" className="hover:text-white transition-colors">
            Shipping & Delivery
          </Link>
        </div>
        <p className="text-center text-slate-500 text-xs mt-6">
          © {currentYear} {PLATFORM_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
