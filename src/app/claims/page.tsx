import { claims } from "@/data/claims";
import ClaimTable from "@/components/ClaimTable";

export const metadata = {
  title: "Claims",
  description: "View and manage all claims",
};

export default function ClaimsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Claims</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          View and manage all submitted claims.
        </p>
      </div>
      <ClaimTable claims={claims} />
    </div>
  );
}
