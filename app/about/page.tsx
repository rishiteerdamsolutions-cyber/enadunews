import { PLATFORM_NAME } from "@/lib/config";

export const metadata = {
  title: `About | ${PLATFORM_NAME}`,
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        About {PLATFORM_NAME}
      </h1>
      <p className="text-slate-600 dark:text-slate-300">
        {PLATFORM_NAME} is a crowdsourced Telugu news network. Paid reporters submit news from across regions; our team moderates before publishing. Readers get timely, mobile-first news in Telugu.
      </p>
    </div>
  );
}
