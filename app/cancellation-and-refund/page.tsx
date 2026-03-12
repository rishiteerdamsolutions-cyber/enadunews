import { PLATFORM_NAME } from "@/lib/config";

export const metadata = {
  title: `Cancellation & Refund Policy | ${PLATFORM_NAME}`,
};

export default function RefundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Cancellation & Refund Policy
      </h1>
      <div className="prose prose-slate dark:prose-invert space-y-4 text-slate-600 dark:text-slate-300">
        <p>Reporter subscription fees are generally <strong>non-refundable</strong> after approval.</p>
        <p>If payment is made but your reporter application is rejected, we may issue a refund at our discretion. Refund requests must be submitted within <strong>7 days</strong> of payment.</p>
        <p>Refunds will be processed through the original payment method where applicable.</p>
      </div>
    </div>
  );
}
