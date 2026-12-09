import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-[460px] text-center rounded-[12px] border border-line bg-surface p-8">
        <SearchX size={36} className="mx-auto text-primary mb-3" aria-hidden />
        <h1 className="text-[24px] font-bold">Page not found</h1>
        <p className="text-[14px] text-muted mt-2">The link may be out of date, or the page was removed. Use the menu to find what you need.</p>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/option-a" className="inline-flex items-center h-[42px] px-4 rounded-[6px] bg-primary text-on-primary font-semibold text-[14px]">Go to the Dashboard</Link>
          <Link href="/" className="inline-flex items-center h-[42px] px-4 rounded-[6px] border border-line font-semibold text-[14px]">All prototypes</Link>
        </div>
      </div>
    </main>
  );
}
