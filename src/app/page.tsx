import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Claims Management
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Manage and track all your claims in one place.
      </p>
      <Link
        href="/claims"
        className="mt-6 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        View Claims
      </Link>
    </div>
  );
}
