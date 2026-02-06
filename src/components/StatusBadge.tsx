import { ClaimStatus } from "@/types/claim";

const statusConfig: Record<ClaimStatus, { label: string; className: string }> = {
  open: {
    label: "Open",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  },
  in_review: {
    label: "In Review",
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  },
  approved: {
    label: "Approved",
    className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  },
  denied: {
    label: "Denied",
    className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  },
  closed: {
    label: "Closed",
    className: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
  },
};

export default function StatusBadge({ status }: { status: ClaimStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}
