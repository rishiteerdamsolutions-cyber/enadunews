import { PLATFORM_NAME } from "@/lib/config";

export const metadata = {
  title: `Privacy Policy | ${PLATFORM_NAME}`,
  description: "Privacy Policy for E Nadu News platform",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Privacy Policy
      </h1>
      <div className="prose prose-slate dark:prose-invert space-y-4 text-slate-600 dark:text-slate-300">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <h2>1. Data We Collect</h2>
        <p>When you use {PLATFORM_NAME}, we collect:</p>
        <ul className="list-disc pl-6">
          <li><strong>Google login:</strong> Name, email, profile image</li>
          <li><strong>Reporter applications:</strong> Phone, district, state, address, experience</li>
          <li><strong>Reporter photos:</strong> Used only for generating Reporter ID cards. We do NOT store photos permanently. They are processed for PDF generation and then deleted immediately.</li>
        </ul>
        <h2>2. Payment Information</h2>
        <p>Payment information is handled securely by Cashfree payment gateway. We do not store your card or payment details.</p>
        <h2>3. Push Notifications</h2>
        <p>We use Firebase Cloud Messaging for push notifications. You may opt in or out of notifications in your profile settings.</p>
        <h2>4. Third Parties</h2>
        <p>We do not sell or share your personal data with third parties for marketing purposes.</p>
        <h2>5. Cookies</h2>
        <p>We use cookies for session management, analytics, and performance. You can disable cookies in your browser settings.</p>
      </div>
    </div>
  );
}
