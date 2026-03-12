import { PLATFORM_NAME } from "@/lib/config";

export const metadata = {
  title: `Terms & Conditions | ${PLATFORM_NAME}`,
};

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Terms and Conditions
      </h1>
      <div className="prose prose-slate dark:prose-invert space-y-4 text-slate-600 dark:text-slate-300">
        <h2>1. Platform Purpose</h2>
        <p>{PLATFORM_NAME} is a crowdsourced Telugu news platform. Reporters submit news; we moderate before publishing.</p>
        <h2>2. Reporter Responsibilities</h2>
        <p>Reporters must provide accurate, original content. Prohibited content includes defamation, hate speech, fake news, and illegal material.</p>
        <h2>3. Moderation Rights</h2>
        <p>We reserve the right to approve, edit, or reject any submission. We may suspend or terminate reporter accounts for misuse.</p>
        <h2>4. Accuracy Disclaimer</h2>
        <p>User-submitted news may not be verified. Readers should exercise judgment. We are not liable for the accuracy of third-party content.</p>
      </div>
    </div>
  );
}
