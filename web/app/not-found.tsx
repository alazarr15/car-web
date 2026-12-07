import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page Not Found",
  description: "The requested page could not be found on Moges Motors.",
  path: "/404/",
  noindex: true,
});

export default function NotFound() {
  return (
    <main className="container py-24 text-center space-y-6">
      <p className="text-primary text-sm font-bold tracking-widest uppercase">404</p>
      <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
        Page Not Found
      </h1>
      <p className="text-gray-400 max-w-md mx-auto">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex justify-center gap-4 pt-2">
        <Link
          href="/cars/"
          className="bg-primary text-black font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
        >
          Browse Cars
        </Link>
        <Link
          href="/contact/"
          className="border border-dark-border text-white font-semibold px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
