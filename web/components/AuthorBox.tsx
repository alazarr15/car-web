import Link from "next/link";
import { getSite } from "@/lib/content";

export function AuthorBox({ label = "Written by" }: { label?: string }) {
  const site = getSite();

  if (site.expert.name) {
    return (
      <div className="text-sm text-gray-600 dark:text-gray-400">
        {label}{" "}
        <Link href="/about/moges/" className="text-secondary dark:text-primary font-semibold hover:underline">
          {site.expert.name}
        </Link>
        {site.expert.role ? ` (${site.expert.role})` : ""}
      </div>
    );
  }

  return (
    <div className="text-sm text-gray-600 dark:text-gray-400">
      {label} <span className="font-semibold text-black dark:text-white">Moges Motors team</span>
    </div>
  );
}
