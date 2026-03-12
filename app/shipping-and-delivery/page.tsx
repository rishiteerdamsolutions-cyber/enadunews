import { PLATFORM_NAME } from "@/lib/config";

export const metadata = {
  title: `Shipping & Delivery | ${PLATFORM_NAME}`,
};

export default function ShippingPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Shipping & Delivery Policy
      </h1>
      <div className="prose prose-slate dark:prose-invert space-y-4 text-slate-600 dark:text-slate-300">
        <p><strong>{PLATFORM_NAME}</strong> is a <strong>digital services platform</strong>. No physical products are shipped.</p>
        <p>Reporter access to the dashboard and platform services is activated after application approval. Activation may take up to <strong>24 hours</strong> after approval.</p>
        <p>Reporter ID cards are provided as <strong>digital downloads</strong> (PDF) only.</p>
      </div>
    </div>
  );
}
