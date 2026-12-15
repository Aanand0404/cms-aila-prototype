"use client";
import { Suspense } from "react";
import { Providers } from "../Providers";
import { AssistantProvider } from "../assistant/AssistantProvider";
import { AskAilaPanel } from "../assistant/AskAilaPanel";

/**
 * Wraps every direction: theme, role, toasts, the Ask AILA slide-over and a skip link.
 * Each direction draws its own header and navigation inside, but must render <main id="main">.
 */
export function DirectionShell({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <AssistantProvider>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:shadow-raised">
          Skip to content
        </a>
        <Suspense>{children}</Suspense>
        <AskAilaPanel />
      </AssistantProvider>
    </Providers>
  );
}
