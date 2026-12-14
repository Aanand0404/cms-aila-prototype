import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center p-6">
      <div className="card max-w-[460px] p-8 text-center">
        <SearchX size={36} className="mx-auto mb-3 text-primary" aria-hidden />
        <h1 className="font-display text-h2 text-heading">Page not found</h1>
        <p className="mt-2 text-copy text-muted">The link may be out of date, or the page was removed.</p>
        <Link href="/" className="mt-6 inline-flex h-10 items-center rounded-ctl bg-primary px-4 text-copy font-semibold text-on-primary hover:bg-primary-hover">
          Compare the three directions
        </Link>
      </div>
    </main>
  );
}
